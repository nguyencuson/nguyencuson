import { ArrowUpRight } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import { PROJECTS, type ProjectItem } from '@/data/portfolio'

type ProjectsSectionProps = {
  theme: 'dark' | 'light'
}

function ProjectCard({ project, delay, theme }: { project: ProjectItem; delay: number; theme: 'dark' | 'light' }) {
  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  const cardBody = (
    <GlassCard
      tint={theme === 'dark' ? 0.56 : 0.78}
      blur={5}
      onPointerMove={handleMove}
      className="proj-glow flex h-full flex-col justify-between rounded-[22px] p-6 transition-transform duration-300 hover:-translate-y-1"
    >
      <div>
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="text-xl font-medium tracking-[-0.01em]">{project.title}</h3>
          {project.live && (
            <span className="font-mono-code inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-medium text-sky-600 dark:text-sky-300">
              Live
              <ArrowUpRight className="size-3" />
            </span>
          )}
        </div>
        <p className="text-[15px] leading-relaxed text-[var(--mut)]">{project.description}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-[var(--line)] bg-black/[0.03] px-3 py-1 text-xs text-[var(--mut)] dark:bg-white/[0.04]"
          >
            {chip}
          </span>
        ))}
      </div>
    </GlassCard>
  )

  return (
    <div className="rv h-full" style={{ '--d': `${delay}s` } as React.CSSProperties}>
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full text-inherit no-underline"
        >
          {cardBody}
        </a>
      ) : (
        cardBody
      )}
    </div>
  )
}

export function ProjectsSection({ theme }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-6">
        <p className="font-mono-code rv mb-3 text-xs tracking-[0.2em] text-[var(--acc)]">
          ● PORTFOLIO
        </p>
        <h2 className="rv mb-3 text-[clamp(30px,4.4vw,52px)] leading-[1.1] font-medium tracking-[-0.03em]">
          Selected work
        </h2>
        <p className="rv mb-12 max-w-[560px] text-[var(--mut)]">
          Web projects built during and after my studies.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              delay={(idx % 3) * 0.08}
              theme={theme}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
