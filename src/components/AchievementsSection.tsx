import { Award, Medal, Trophy } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import { ACHIEVEMENTS } from '@/data/portfolio'

type AchievementsSectionProps = {
  theme: 'dark' | 'light'
}

const ICONS = {
  scholarship: Award,
  contest: Trophy,
  military: Medal,
}

export function AchievementsSection({ theme }: AchievementsSectionProps) {
  return (
    <section id="achievements" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-6">
        <p className="font-mono-code rv mb-3 text-xs tracking-[0.2em] text-[var(--acc)]">
          ● RECOGNITION
        </p>
        <h2 className="rv mb-3 text-[clamp(30px,4.4vw,52px)] leading-[1.1] font-medium tracking-[-0.03em]">
          Achievements
        </h2>
        <p className="rv mb-12 max-w-[560px] text-[var(--mut)]">
          Recognition from my university years and military service.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICONS[item.kind]
            return (
              <div
                key={item.title}
                className="rv"
                style={{ '--d': `${idx * 0.08}s` } as React.CSSProperties}
              >
                <GlassCard
                  tint={theme === 'dark' ? 0.56 : 0.78}
                  blur={5}
                  className="flex h-full flex-col rounded-[22px] p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/12 text-[var(--acc)]">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono-code text-xs text-[var(--acc)]">{item.period}</span>
                  </div>
                  <h3 className="mb-1.5 text-xl font-medium">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[var(--mut)]">
                    {item.description}
                  </p>
                </GlassCard>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
