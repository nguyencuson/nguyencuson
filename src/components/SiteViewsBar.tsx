import { Eye, Globe } from 'lucide-react'
import { GlassCard, GlassCounter } from '@/components/liquid-glass'
import type { SiteViewsState } from '@/lib/views'

type SiteViewsBarProps = {
  views: SiteViewsState
  theme: 'dark' | 'light'
  variant?: 'hero' | 'footer'
}

export function SiteViewsBar({ views, theme, variant = 'hero' }: SiteViewsBarProps) {
  if (variant === 'footer') {
    return (
      <div className="mb-5 flex justify-center">
        <GlassCard
          tint={theme === 'dark' ? 0.54 : 0.78}
          blur={5}
          className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full px-5 py-2 text-xs"
        >
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span className="text-[var(--mut)]">Hôm nay:</span>
            <span className="font-mono-code font-semibold text-[var(--acc)]">
              <GlassCounter value={views.today} />
            </span>
          </span>
          <span aria-hidden="true" className="h-3.5 w-px bg-[var(--line)]" />
          <span className="inline-flex items-center gap-2">
            <Globe className="size-3.5 text-[var(--acc)]" />
            <span className="text-[var(--mut)]">Tổng lượt xem:</span>
            <span className="font-mono-code font-semibold text-[var(--tx)]">
              <GlassCounter value={views.total} />
            </span>
          </span>
        </GlassCard>
      </div>
    )
  }

  return (
    <div
      className="rv mt-7 inline-block max-w-full"
      style={{ '--d': '.54s' } as React.CSSProperties}
      title={`Thống kê theo ngày ${views.dateKey} (GMT+7)`}
    >
      <GlassCard
        tint={theme === 'dark' ? 0.56 : 0.8}
        blur={5}
        className="inline-flex flex-wrap items-center gap-4 rounded-[20px] px-4 py-2.5 sm:gap-5 sm:px-5"
      >
        {/* Daily views */}
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-500/12 text-emerald-500 dark:text-emerald-400">
            <Eye className="size-4" />
          </span>
          <div>
            <div className="flex items-center gap-1.5 text-[11px] leading-none text-[var(--mut)]">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Hôm nay
            </div>
            <div className="font-mono-code mt-1 text-base leading-none font-semibold text-[var(--tx)]">
              <GlassCounter value={views.today} />
            </div>
          </div>
        </div>

        <span aria-hidden="true" className="h-7 w-px bg-[var(--line)]" />

        {/* Total views */}
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-sky-400/30 bg-sky-500/12 text-[var(--acc)]">
            <Globe className="size-4" />
          </span>
          <div>
            <div className="text-[11px] leading-none text-[var(--mut)]">Tổng lượt xem</div>
            <div className="font-mono-code mt-1 text-base leading-none font-semibold text-[var(--acc)]">
              <GlassCounter value={views.total} />
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
