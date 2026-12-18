import { ChevronLeft, ChevronRight, Eye, Minus, Plus, RotateCcw, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
  GlassCounter,
} from '@/components/liquid-glass'
import type { GalleryPhoto } from '@/data/gallery'
import { mediaViewKey, recordMediaView, useMediaViewCount } from '@/lib/views'

type LightboxProps = {
  photos: GalleryPhoto[]
  index: number | null
  onClose: () => void
  onChangeIndex: (next: number) => void
}

export function Lightbox({ photos, index, onClose, onChangeIndex }: LightboxProps) {
  const isOpen = index !== null && photos.length > 0
  const currentPhoto = isOpen ? photos[index] : null
  const currentViewKey = useMemo(
    () => (currentPhoto ? mediaViewKey('img', currentPhoto.src) : null),
    [currentPhoto],
  )
  const photoViews = useMediaViewCount(currentViewKey)

  useEffect(() => {
    if (!isOpen || !currentViewKey) return
    void recordMediaView(currentViewKey)
  }, [isOpen, currentViewKey])

  const imgRef = useRef<HTMLImageElement>(null)
  const stateRef = useRef({
    sc: 1,
    tx: 0,
    ty: 0,
    pd: 0,
    sx: 0,
    multi: false,
    dr: null as [number, number, number, number] | null,
    ps: new Map<number, [number, number]>(),
  })

  const [zoomPct, setZoomPct] = useState(100)

  const applyTransform = useCallback((animate: boolean) => {
    const img = imgRef.current
    const s = stateRef.current
    if (!img) return
    img.style.transition = animate ? 'transform 0.25s ease' : 'none'
    img.style.transform = `translate(${s.tx}px, ${s.ty}px) scale(${s.sc})`
    setZoomPct(Math.round(s.sc * 100))
  }, [])

  const resetZoom = useCallback(
    (animate = true) => {
      const s = stateRef.current
      s.sc = 1
      s.tx = 0
      s.ty = 0
      applyTransform(animate)
    },
    [applyTransform],
  )

  const zoom = useCallback(
    (factor: number, cx = 0, cy = 0, animate = true) => {
      const s = stateRef.current
      const next = Math.min(6, Math.max(1, s.sc * factor))
      const k = next / s.sc
      s.tx = cx - (cx - s.tx) * k
      s.ty = cy - (cy - s.ty) * k
      s.sc = next
      if (s.sc === 1) {
        s.tx = 0
        s.ty = 0
      }
      applyTransform(animate)
    },
    [applyTransform],
  )

  const step = useCallback(
    (delta: number) => {
      if (index === null || !photos.length) return
      const next = (index + delta + photos.length) % photos.length
      onChangeIndex(next)
    },
    [index, photos.length, onChangeIndex],
  )

  // Reset zoom whenever photo changes or lightbox opens
  useEffect(() => {
    if (!isOpen) return
    resetZoom(false)
  }, [index, isOpen, resetZoom])

  // Lock body scroll while open
  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  // Keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === '+' || e.key === '=') zoom(1.4)
      else if (e.key === '-') zoom(1 / 1.4)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose, step, zoom])

  if (!isOpen || !currentPhoto || index === null) return null

  const centerOffset = (e: { clientX: number; clientY: number }): [number, number] => [
    e.clientX - window.innerWidth / 2,
    e.clientY - window.innerHeight / 2,
  ]

  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const [cx, cy] = centerOffset(e)
    zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, cx, cy)
  }

  const onDoubleClick = (e: React.MouseEvent) => {
    if (stateRef.current.sc > 1) {
      resetZoom(true)
    } else {
      const [cx, cy] = centerOffset(e)
      zoom(2.5, cx, cy)
    }
  }

  const onPointerDown = (e: React.PointerEvent<HTMLImageElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const s = stateRef.current
    s.ps.set(e.pointerId, [e.clientX, e.clientY])
    if (s.ps.size === 2) {
      s.multi = true
      const [a, b] = [...s.ps.values()]
      s.pd = Math.hypot(a[0] - b[0], a[1] - b[1])
    } else {
      s.sx = e.clientX
      s.dr = [e.clientX, e.clientY, s.tx, s.ty]
    }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLImageElement>) => {
    const s = stateRef.current
    if (!s.ps.has(e.pointerId)) return
    s.ps.set(e.pointerId, [e.clientX, e.clientY])
    if (s.ps.size === 2) {
      const [a, b] = [...s.ps.values()]
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (s.pd > 0) {
        zoom(d / s.pd, (a[0] + b[0]) / 2 - window.innerWidth / 2, (a[1] + b[1]) / 2 - window.innerHeight / 2, false)
      }
      s.pd = d
    } else if (s.sc > 1 && s.dr) {
      s.tx = s.dr[2] + e.clientX - s.dr[0]
      s.ty = s.dr[3] + e.clientY - s.dr[1]
      applyTransform(false)
    }
  }

  const onPointerUp = (e: React.PointerEvent<HTMLImageElement>) => {
    const s = stateRef.current
    s.ps.delete(e.pointerId)
    if (s.ps.size === 1) {
      const [p] = [...s.ps.values()]
      s.dr = [p[0], p[1], s.tx, s.ty]
    }
    if (s.ps.size === 0) {
      if (!s.multi && s.sc === 1 && Math.abs(e.clientX - s.sx) > 70) {
        step(e.clientX < s.sx ? 1 : -1)
      }
      s.multi = false
      s.dr = null
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onWheel={onWheel}
      className="fixed inset-0 z-50 touch-none bg-[#03060a]/92 text-[#e8edf3] backdrop-blur-xl select-none"
    >
      {/* Image stage */}
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <img
          ref={imgRef}
          src={currentPhoto.src}
          alt={currentPhoto.alt}
          draggable={false}
          onDoubleClick={onDoubleClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="max-h-[76vh] max-w-[92vw] cursor-grab rounded-xl shadow-[0_30px_90px_-15px_#000] active:cursor-grabbing"
        />
      </div>

      {/* Top counter + live view count + Close button */}
      <div
        className="pointer-events-none absolute right-5 left-5 flex items-center justify-between gap-2"
        style={{ top: 'calc(16px + env(safe-area-inset-top, 0px))' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-code rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 text-xs backdrop-blur-md">
            {index + 1} / {photos.length}
          </span>
          <span
            title="Lượt xem bức ảnh này"
            className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 text-xs backdrop-blur-md"
          >
            <Eye className="size-3.5 text-sky-400" />
            {photoViews === null ? (
              <span>…</span>
            ) : (
              <GlassCounter value={photoViews} className="leading-none" />
            )}
            <span className="text-slate-300/80">lượt xem</span>
          </span>
        </div>
        <div className="pointer-events-auto">
          <GlassButton
            size="md"
            aria-label="Close photo viewer"
            onClick={onClose}
            className="!w-10 !px-0"
          >
            <X className="size-4" />
          </GlassButton>
        </div>
      </div>

      {/* Prev / Next arrows */}
      <div className="absolute top-1/2 left-4 hidden -translate-y-1/2 sm:block">
        <GlassButton
          size="md"
          aria-label="Previous photo"
          onClick={() => step(-1)}
          className="!w-11 !px-0"
        >
          <ChevronLeft className="size-5" />
        </GlassButton>
      </div>
      <div className="absolute top-1/2 right-4 hidden -translate-y-1/2 sm:block">
        <GlassButton
          size="md"
          aria-label="Next photo"
          onClick={() => step(1)}
          className="!w-11 !px-0"
        >
          <ChevronRight className="size-5" />
        </GlassButton>
      </div>

      {/* Caption */}
      <p
        className="pointer-events-none absolute right-0 left-0 px-6 text-center text-sm text-slate-200/90"
        style={{ bottom: 'calc(76px + env(safe-area-inset-bottom, 0px))' }}
      >
        {currentPhoto.alt}
      </p>

      {/* Bottom Liquid Glass toolbar */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ bottom: 'calc(18px + env(safe-area-inset-bottom, 0px))' }}
      >
        <GlassButtonGroup aria-label="Zoom and navigation controls" material="clear" size="sm">
          <GlassButtonGroupItem aria-label="Previous photo" className="sm:hidden" onClick={() => step(-1)}>
            <ChevronLeft className="size-4" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem aria-label="Zoom out" onClick={() => zoom(1 / 1.4)}>
            <Minus className="size-4" />
          </GlassButtonGroupItem>
          <GlassButtonGroupText className="font-mono-code min-w-[54px] justify-center text-xs">
            {zoomPct}%
          </GlassButtonGroupText>
          <GlassButtonGroupItem aria-label="Zoom in" onClick={() => zoom(1.4)}>
            <Plus className="size-4" />
          </GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem aria-label="Reset zoom" reveal="Reset" onClick={() => resetZoom(true)}>
            <RotateCcw className="size-3.5" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem aria-label="Next photo" className="sm:hidden" onClick={() => step(1)}>
            <ChevronRight className="size-4" />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>
    </div>
  )
}
