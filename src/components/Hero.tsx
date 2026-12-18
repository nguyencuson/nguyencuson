import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { GlassActionButton, GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import { SiteViewsBar } from '@/components/SiteViewsBar'
import { CONTACT_INFO, TYPING_ROLES } from '@/data/portfolio'
import type { SiteViewsState } from '@/lib/views'

type HeroProps = {
  onDownloadCV: () => Promise<void>
  theme: 'dark' | 'light'
  siteViews: SiteViewsState
}

export function Hero({ onDownloadCV, theme, siteViews }: HeroProps) {
  const [typed, setTyped] = useState('')
  const photoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let wi = 0
    let ci = 0
    let del = false
    let timer = 0

    const tick = () => {
      const word = TYPING_ROLES[wi]
      setTyped(word.slice(0, ci))
      if (!del && ci++ === word.length) {
        del = true
        timer = window.setTimeout(tick, 1600)
        return
      }
      if (del && --ci < 0) {
        del = false
        ci = 0
        wi = (wi + 1) % TYPING_ROLES.length
      }
      timer = window.setTimeout(tick, del ? 42 : 90)
    }

    tick()
    return () => window.clearTimeout(timer)
  }, [])

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = photoRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`
  }

  const handleStageLeave = () => {
    if (photoRef.current) photoRef.current.style.transform = ''
  }

  return (
    <header
      id="home"
      className="relative flex min-h-screen items-center pt-32 pb-20 sm:pt-36"
    >
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left column */}
        <div>
          <div className="rv flex flex-wrap items-center gap-3">
            <GlassBadge
              speed={0.28}
              tint={0.86}
              dotColor="#34d399"
              className="!h-7 !w-52 bg-sky-600 text-white dark:bg-sky-500"
            >
              IT Staff · Mektec Vietnam
            </GlassBadge>
            <span className="font-mono-code inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-xs text-[var(--mut)] backdrop-blur-md">
              <span className="size-2 rounded-full bg-[var(--ok)] shadow-[0_0_10px_var(--ok)]" />
              Open to collaborate
            </span>
          </div>

          <p
            className="font-mono-code rv mt-7 mb-1 text-sm font-medium text-[var(--acc)]"
            style={{ '--d': '.08s' } as React.CSSProperties}
          >
            Hello, I’m
          </p>

          <h1
            className="rv text-[clamp(42px,6.4vw,78px)] leading-[1.04] font-medium tracking-[-0.035em]"
            style={{ '--d': '.16s' } as React.CSSProperties}
          >
            Nguyễn Cư <span className="hero-gradient-text">Sơn</span>
          </h1>

          <p
            className="font-mono-code typing-caret rv mt-6 mb-4 min-h-[1.6em] text-[clamp(18px,2.4vw,26px)] text-[var(--mut)]"
            style={{ '--d': '.28s' } as React.CSSProperties}
          >
            <span className="opacity-50">&gt;</span> {typed}
          </p>

          <p
            className="rv mb-8 max-w-[530px] text-[16.5px] leading-relaxed text-[var(--mut)]"
            style={{ '--d': '.38s' } as React.CSSProperties}
          >
            IT Staff at Mektec Vietnam with a Software Engineering background. I build reliable web
            applications with ASP.NET, Angular and SQL Server.
          </p>

          {/* Primary Liquid Glass action buttons */}
          <div
            className="rv flex flex-wrap items-center gap-3.5"
            style={{ '--d': '.48s' } as React.CSSProperties}
          >
            <GlassButton
              asChild
              material="tinted"
              size="lg"
              icon={<ArrowUpRight className="size-4" />}
              iconPosition="end"
              className="bg-sky-500 font-semibold text-slate-950"
            >
              <a href="#projects">View My Work</a>
            </GlassButton>

            <GlassActionButton
              material="clear"
              size="lg"
              icon={<Download className="size-4" />}
              pendingLabel="Preparing CV"
              successLabel="CV Downloaded"
              errorLabel="Retry Download"
              resetAfter={3200}
              onAction={onDownloadCV}
            >
              Download CV
            </GlassActionButton>
          </div>

          {/* Live Liquid Glass Visitor Stats (Today + Total) */}
          <SiteViewsBar views={siteViews} theme={theme} variant="hero" />

          {/* Social links */}
          <div
            className="font-mono-code rv mt-7 flex items-center gap-4 text-xs tracking-[0.14em] text-[var(--mut)]"
            style={{ '--d': '.6s' } as React.CSSProperties}
          >
            <span>ELSEWHERE</span>
            <span className="h-px w-10 bg-[var(--line)]" />
            <a
              href={CONTACT_INFO.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[var(--mut)] transition-all hover:-translate-y-0.5 hover:text-[var(--acc)]"
            >
              <svg className="size-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a
              href={CONTACT_INFO.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[var(--mut)] transition-all hover:-translate-y-0.5 hover:text-[var(--acc)]"
            >
              <svg className="size-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Email"
              className="text-[var(--mut)] transition-all hover:-translate-y-0.5 hover:text-[var(--acc)]"
            >
              <Mail className="size-5" />
            </a>
          </div>
        </div>

        {/* Right column: 3D tilt portrait with Liquid Glass overlays */}
        <div
          className="rv relative mx-auto aspect-[4/5] w-full max-w-[380px]"
          style={{ perspective: '1000px', '--d': '.32s' } as React.CSSProperties}
          onPointerMove={handleStageMove}
          onPointerLeave={handleStageLeave}
        >
          <div
            ref={photoRef}
            className="animate-float-slow relative h-full w-full overflow-hidden rounded-[32px] border border-sky-400/50 bg-gradient-to-br from-[#0b1a2a] via-[#070b12] to-[#050608] shadow-[0_0_90px_-14px_var(--glow),inset_0_0_60px_rgba(56,189,248,0.1)] transition-transform duration-150"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <img
              src="images/avatar-ncs.jpg"
              alt="Nguyễn Cư Sơn"
              className="block h-full w-full object-cover object-top"
            />
            {/* Bottom Liquid Glass identity card refracting the portrait directly beneath it */}
            <div className="absolute right-4 bottom-4 left-4">
              <GlassCard
                tint={theme === 'dark' ? 0.42 : 0.65}
                blur={5}
                className="flex items-center justify-between rounded-[20px] px-4 py-3"
              >
                <div>
                  <div className="text-sm font-semibold">IT Staff</div>
                  <div className="font-mono-code text-[11px] opacity-75">Hung Yen, Vietnam</div>
                </div>
                <span className="font-mono-code rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-medium text-emerald-400 dark:text-emerald-300">
                  ● Open
                </span>
              </GlassCard>
            </div>
          </div>

          {/* Floating Liquid Glass code card */}
          <div className="animate-float-delayed absolute bottom-20 -left-2 z-10 scale-90 origin-bottom-left sm:-left-12 sm:scale-100">
            <GlassCard
              tint={theme === 'dark' ? 0.62 : 0.8}
              blur={6}
              className="font-mono-code rounded-[18px] px-4 py-3 text-[11.5px] leading-[1.75]"
            >
              <div className="mb-1.5 flex gap-1.5">
                <span className="size-2.5 rounded-full bg-red-500" />
                <span className="size-2.5 rounded-full bg-amber-400" />
                <span className="size-2.5 rounded-full bg-emerald-500" />
              </div>
              <div>
                <span className="text-sky-500 dark:text-sky-400">const</span> developer = {'{'}
                <br />
                &nbsp;&nbsp;name: <span className="text-emerald-600 dark:text-emerald-400">"Cư Sơn"</span>,
                <br />
                &nbsp;&nbsp;role: <span className="text-emerald-600 dark:text-emerald-400">".NET Dev"</span>,
                <br />
                &nbsp;&nbsp;passion: <span className="text-emerald-600 dark:text-emerald-400">"solving"</span>
                <br />
                {'}'}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="font-mono-code scroll-drip absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-center text-[10px] tracking-[0.3em] text-[var(--mut)] sm:block">
        SCROLL
      </div>
    </header>
  )
}
