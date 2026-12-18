import { GlassCard } from '@/components/liquid-glass'
import { STACK_GROUPS, TECH_MARQUEE } from '@/data/portfolio'

type StackSectionProps = {
  theme: 'dark' | 'light'
}

export function StackSection({ theme }: StackSectionProps) {
  return (
    <section id="stack" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-6">
        <p className="font-mono-code rv mb-3 text-xs tracking-[0.2em] text-[var(--acc)]">
          ● TOOLKIT
        </p>
        <h2 className="rv mb-3 text-[clamp(30px,4.4vw,52px)] leading-[1.1] font-medium tracking-[-0.03em]">
          Tech stack
        </h2>
        <p className="rv mb-10 max-w-[560px] text-[var(--mut)]">
          Tools I reach for every day.
        </p>

        {/* Infinite marquee */}
        <div
          className="marquee-wrap rv mb-10 overflow-hidden border-y border-[var(--line)] py-5"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
          }}
        >
          <div className="marquee-track text-2xl whitespace-nowrap text-[var(--mut)]">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="cursor-default transition-colors hover:text-[var(--acc)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 4 Liquid Glass skill cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_GROUPS.map((group, idx) => (
            <div
              key={group.title}
              className="rv"
              style={{ '--d': `${idx * 0.08}s` } as React.CSSProperties}
            >
              <GlassCard
                tint={theme === 'dark' ? 0.56 : 0.78}
                blur={5}
                className="flex h-full flex-col rounded-[22px] p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <h3 className="mb-1.5 text-xl font-medium">{group.title}</h3>
                <p className="text-sm text-[var(--mut)]">{group.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-[var(--line)] bg-black/[0.03] px-3 py-1 text-xs text-[var(--mut)] dark:bg-white/[0.04]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
