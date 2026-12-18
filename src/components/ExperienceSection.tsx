import { GlassCard } from '@/components/liquid-glass'
import { EXPERIENCES } from '@/data/portfolio'

type ExperienceSectionProps = {
  theme: 'dark' | 'light'
}

export function ExperienceSection({ theme }: ExperienceSectionProps) {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-6">
        <p className="font-mono-code rv mb-3 text-xs tracking-[0.2em] text-[var(--acc)]">
          ● JOURNEY
        </p>
        <h2 className="rv mb-3 text-[clamp(30px,4.4vw,52px)] leading-[1.1] font-medium tracking-[-0.03em]">
          Experience
        </h2>
        <p className="rv mb-12 max-w-[560px] text-[var(--mut)]">
          Where I’ve worked and what I’ve built along the way.
        </p>

        <div className="relative ml-2 border-l border-[var(--line)]">
          <div className="flex flex-col gap-6">
            {EXPERIENCES.map((exp, idx) => (
              <article
                key={exp.period + exp.role}
                className="rv relative pl-8 sm:pl-10"
                style={{ '--d': `${idx * 0.08}s` } as React.CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[6px] size-[11px] rounded-full ${
                    exp.active
                      ? 'animate-pulse-dot bg-[var(--acc)]'
                      : 'bg-[var(--acc)] shadow-[0_0_0_5px_color-mix(in_srgb,var(--acc)_20%,transparent)]'
                  }`}
                />
                <GlassCard
                  tint={theme === 'dark' ? 0.56 : 0.78}
                  blur={5}
                  className="rounded-[22px] p-6 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                    <time className="font-mono-code text-xs font-medium text-[var(--acc)]">
                      {exp.period}
                    </time>
                    {exp.active && (
                      <span className="font-mono-code rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-0.5 text-[10.5px] text-emerald-500 dark:text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-medium tracking-[-0.01em] sm:text-[22px]">
                    {exp.role}{' '}
                    <span className="font-normal text-[var(--mut)]">· {exp.org}</span>
                  </h3>
                  <p className="mt-2 max-w-[660px] text-[15px] leading-relaxed text-[var(--mut)]">
                    {exp.summary}
                  </p>
                </GlassCard>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
