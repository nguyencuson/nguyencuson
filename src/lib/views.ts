import { useEffect, useState } from 'react'

/**
 * Global view-counter client backed by Abacus (https://abacus.jasoncameron.dev),
 * a free, CORS-enabled public counter API suited for static GitHub Pages sites.
 *
 * Key architecture features:
 * - Daily counter resets at 00:00 Vietnam time (Asia/Ho_Chi_Minh, UTC+7).
 * - Session deduplication prevents accidental F5/pause-resume spam while still
 *   syncing live global counts from other visitors.
 * - Priority token-bucket scheduler keeps background lazy GETs safely under
 *   Abacus's 30 req / 10s rate limit while keeping user-triggered HITs instant.
 * - localStorage cache + offline fallback ensures zero UI flicker and graceful
 *   degradation if offline or blocked by strict privacy extensions.
 */

const API_BASE = 'https://abacus.jasoncameron.dev'
const NAMESPACE = 'nguyencuson-portfolio-v1'
const CACHE_STORAGE_KEY = 'ncs-views-cache-v1'
const CACHE_TTL_MS = 5 * 60 * 1000 // 5 minutes for lazy media GETs
const SITE_CACHE_TTL_MS = 60 * 1000 // 1 minute for site-wide stats

type CacheEntry = {
  value: number
  ts: number
}

type CacheMap = Record<string, CacheEntry>
type Listener = (key: string, value: number) => void

const listeners = new Set<Listener>()
const inFlight = new Map<string, Promise<number>>()
let cache: CacheMap = loadCache()

function loadCache(): CacheMap {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    return parsed && typeof parsed === 'object' ? (parsed as CacheMap) : {}
  } catch {
    return {}
  }
}

let saveTimer = 0
function scheduleSaveCache() {
  if (typeof window === 'undefined' || saveTimer) return
  saveTimer = window.setTimeout(() => {
    saveTimer = 0
    try {
      window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(cache))
    } catch {
      // ignore quota / private-mode errors
    }
  }, 400)
}

function setCachedValue(key: string, value: number) {
  cache[key] = { value, ts: Date.now() }
  scheduleSaveCache()
  listeners.forEach((fn) => fn(key, value))
}

export function getCachedCount(key: string): number | null {
  const entry = cache[key]
  return entry ? entry.value : null
}

function isFresh(key: string, ttl: number): boolean {
  const entry = cache[key]
  return !!entry && Date.now() - entry.ts < ttl
}

export function subscribeViewCount(fn: Listener): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** Returns YYYY-MM-DD in Vietnam timezone (UTC+7). */
export function getVietnamDateKey(date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date)
  } catch {
    const utc7 = new Date(date.getTime() + 7 * 3600 * 1000)
    return utc7.toISOString().slice(0, 10)
  }
}

/** Converts a media path (e.g. `images/ha-giang-2026-01.jpg`) into a clean Abacus key. */
export function mediaViewKey(kind: 'img' | 'vid', src: string): string {
  const cleaned = src
    .replace(/^(\.\/|\/)?(images|videos)\//i, '')
    .replace(/\.[a-z0-9]+$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  const key = `${kind}-${cleaned}`
  return key.length <= 60 ? key : key.slice(0, 60).replace(/-+$/, '')
}

// ---------------------------------------------------------------------------
// Rate-limit-aware request scheduler (Abacus limit: 30 req / 10s per IP)
// Background lazy GETs run at <= 2 req/s, leaving generous headroom for instant HITs.
// ---------------------------------------------------------------------------
type QueueTask = {
  key: string
  run: () => Promise<number>
  resolve: (v: number) => void
}

const bgQueue: QueueTask[] = []
const queuedKeys = new Set<string>()
let draining = false
let backoffUntil = 0
const BG_INTERVAL_MS = 480 // ~2 req/s => <= 20 req / 10s

function enqueueBackground(key: string, run: () => Promise<number>): Promise<number> {
  const existing = inFlight.get(key)
  if (existing) return existing

  const promise = new Promise<number>((resolve) => {
    queuedKeys.add(key)
    bgQueue.push({ key, run, resolve })
    void drainQueue()
  })
  inFlight.set(key, promise)
  promise.finally(() => {
    inFlight.delete(key)
    queuedKeys.delete(key)
  })
  return promise
}

async function drainQueue() {
  if (draining) return
  draining = true
  try {
    while (bgQueue.length > 0) {
      const waitMs = Math.max(0, backoffUntil - Date.now())
      if (waitMs > 0) {
        await new Promise((r) => setTimeout(r, waitMs))
      }
      const task = bgQueue.shift()
      if (!task) break
      const val = await task.run()
      task.resolve(val)
      if (bgQueue.length > 0) {
        await new Promise((r) => setTimeout(r, BG_INTERVAL_MS))
      }
    }
  } finally {
    draining = false
  }
}

async function fetchCounter(action: 'get' | 'hit', key: string): Promise<number> {
  const fallback = getCachedCount(key) ?? 0
  try {
    const res = await fetch(`${API_BASE}/${action}/${NAMESPACE}/${encodeURIComponent(key)}`, {
      method: 'GET',
      cache: 'no-store',
    })

    if (res.status === 404 && action === 'get') {
      // Counter doesn't exist yet => 0 views
      setCachedValue(key, 0)
      return 0
    }

    if (res.status === 429) {
      const retryHeader = Number(res.headers.get('Retry-After'))
      const pauseMs = Number.isFinite(retryHeader) && retryHeader > 0 ? Math.min(retryHeader, 8000) : 4000
      backoffUntil = Date.now() + pauseMs
      return action === 'hit' ? fallback + 1 : fallback
    }

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }

    const data = (await res.json()) as { value?: unknown }
    if (typeof data.value === 'number' && Number.isFinite(data.value)) {
      setCachedValue(key, data.value)
      return data.value
    }
    return fallback
  } catch {
    if (action === 'hit') {
      const localNext = fallback + 1
      setCachedValue(key, localNext)
      return localNext
    }
    return fallback
  }
}

function sessionHas(flag: string): boolean {
  try {
    return window.sessionStorage.getItem(flag) === '1'
  } catch {
    return false
  }
}

function sessionMark(flag: string) {
  try {
    window.sessionStorage.setItem(flag, '1')
  } catch {
    // ignore
  }
}

/** Lazy-read a media counter (queued & cached for 5 minutes). */
export function prefetchMediaView(key: string): Promise<number> {
  if (isFresh(key, CACHE_TTL_MS)) {
    return Promise.resolve(getCachedCount(key) ?? 0)
  }
  if (queuedKeys.has(key) && inFlight.has(key)) {
    return inFlight.get(key)!
  }
  return enqueueBackground(key, () => fetchCounter('get', key))
}

/** Immediately record a photo/video view (deduped once per browser session per item). */
export function recordMediaView(key: string): Promise<number> {
  const flag = `ncs-seen-${key}`
  if (sessionHas(flag)) {
    return isFresh(key, CACHE_TTL_MS)
      ? Promise.resolve(getCachedCount(key) ?? 0)
      : fetchCounter('get', key)
  }
  sessionMark(flag)
  // Optimistic instant bump so UI responds immediately
  const prev = getCachedCount(key)
  if (prev !== null) {
    setCachedValue(key, prev + 1)
  }
  return fetchCounter('hit', key)
}

export type SiteViewsState = {
  today: number
  total: number
  dateKey: string
  loaded: boolean
}

let siteInitPromise: Promise<{ today: number; total: number }> | null = null

/** Records/fetches site-wide daily + total views (called once on app boot). */
export function syncSiteViews(): Promise<{ today: number; total: number }> {
  if (siteInitPromise) return siteInitPromise
  const dateKey = getVietnamDateKey()
  const todayKey = `day-${dateKey}`
  const totalKey = 'site-total'
  const sessionFlag = `ncs-visit-${dateKey}`
  const action: 'hit' | 'get' = sessionHas(sessionFlag) ? 'get' : 'hit'

  if (action === 'hit') {
    sessionMark(sessionFlag)
  } else if (isFresh(todayKey, SITE_CACHE_TTL_MS) && isFresh(totalKey, SITE_CACHE_TTL_MS)) {
    const cached = {
      today: getCachedCount(todayKey) ?? 1,
      total: getCachedCount(totalKey) ?? 1,
    }
    siteInitPromise = Promise.resolve(cached)
    return siteInitPromise
  }

  siteInitPromise = Promise.all([
    fetchCounter(action, todayKey),
    fetchCounter(action, totalKey),
  ]).then(([today, total]) => ({
    today: Math.max(today, 1),
    total: Math.max(total, today, 1),
  }))

  return siteInitPromise
}

/** React hook for global Today + Total website views. */
export function useSiteViews(): SiteViewsState {
  const dateKey = getVietnamDateKey()
  const todayKey = `day-${dateKey}`
  const totalKey = 'site-total'

  const [state, setState] = useState<SiteViewsState>(() => ({
    today: getCachedCount(todayKey) ?? 0,
    total: getCachedCount(totalKey) ?? 0,
    dateKey,
    loaded: getCachedCount(totalKey) !== null,
  }))

  useEffect(() => {
    let active = true
    void syncSiteViews().then(({ today, total }) => {
      if (active) {
        setState({ today, total, dateKey, loaded: true })
      }
    })
    const unsub = subscribeViewCount((key, value) => {
      if (!active) return
      if (key === todayKey) {
        setState((prev) => ({ ...prev, today: value, loaded: true }))
      } else if (key === totalKey) {
        setState((prev) => ({ ...prev, total: value, loaded: true }))
      }
    })
    return () => {
      active = false
      unsub()
    }
  }, [dateKey, todayKey, totalKey])

  return state
}

/** React hook to observe a single photo/video's view count (reactive across Gallery & Lightbox). */
export function useMediaViewCount(key: string | null): number | null {
  const [count, setCount] = useState<number | null>(() => (key ? getCachedCount(key) : null))

  useEffect(() => {
    if (!key) {
      setCount(null)
      return
    }
    setCount(getCachedCount(key))
    return subscribeViewCount((changedKey, value) => {
      if (changedKey === key) setCount(value)
    })
  }, [key])

  return count
}

/** Compact Vietnamese-friendly number formatter (e.g., 1,240). */
export function formatViews(n: number | null): string {
  if (n === null) return '—'
  return new Intl.NumberFormat('vi-VN').format(n)
}
