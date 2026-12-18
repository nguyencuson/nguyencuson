import { useEffect, useRef, useState } from 'react'
import { GlassCard, GlassCounter } from '@/components/liquid-glass'
import { STATS } from '@/data/portfolio'

type AboutSectionProps = {
  theme: 'dark' | 'light'
}

export function AboutSection({ theme }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-mono-code rv mb-3 text-xs tracking-[0.2em] text-[var(--acc)]">
            ● ABOUT
          </p>
          <h2 className="rv mb-4 text-[clamp(30px,4.4vw,52px)] leading-[1.08] font-medium tracking-[-0.03em]">
            Software engineer at heart, IT problem solver at work.
          </h2>
          <p
            className="rv max-w-[560px] text-[16px] leading-relaxed text-[var(--mut)]"
            style={{ '--d': '.1s' } as React.CSSProperties}
          >
            I graduated in Software Engineering from Hung Yen University of Technology and
            Education with a 3.3/4 GPA. I have built web apps with ASP.NET, Angular and PHP, and I
            now work as IT Staff at Mektec Vietnam. My goal is to keep growing as a developer and
            one day lead a team.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="rv"
              style={{ '--d': `${idx * 0.08}s` } as React.CSSProperties}
            >
              <GlassCard
                tint={theme === 'dark' ? 0.56 : 0.78}
                blur={5}
                className="flex h-full flex-col justify-between rounded-[22px] p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="text-[40px] leading-none font-medium tracking-[-0.03em] text-[var(--acc)]">
                  <GlassCounter
                    value={visible ? stat.value : 0}
                    format={{
                      minimumFractionDigits: stat.decimals,
                      maximumFractionDigits: stat.decimals,
                    }}
                  />
                </div>
                <span className="mt-2.5 text-sm text-[var(--mut)]">{stat.label}</span>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
