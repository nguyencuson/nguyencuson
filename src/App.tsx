import { ArrowUp } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { AboutSection } from '@/components/AboutSection'
import { AchievementsSection } from '@/components/AchievementsSection'
import { AmbientBackdrop } from '@/components/AmbientBackdrop'
import { ContactSection } from '@/components/ContactSection'
import { ExperienceSection } from '@/components/ExperienceSection'
import { GallerySection } from '@/components/GallerySection'
import { Hero } from '@/components/Hero'
import { Lightbox } from '@/components/Lightbox'
import { GlassButton, GlassStyles } from '@/components/liquid-glass'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Navbar } from '@/components/Navbar'
import { ProjectsSection } from '@/components/ProjectsSection'
import { SiteViewsBar } from '@/components/SiteViewsBar'
import { StackSection } from '@/components/StackSection'
import { TerminalWidget } from '@/components/TerminalWidget'
import type { GalleryPhoto } from '@/data/gallery'
import { NAV_ITEMS, type SectionId } from '@/data/portfolio'
import { useSiteViews } from '@/lib/views'

export default function App() {
  const siteViews = useSiteViews()
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.localStorage.getItem('ncs-theme') === 'light' ? 'light' : 'dark'
  })
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const [showUp, setShowUp] = useState(false)
  const [lightboxState, setLightboxState] = useState<{
    photos: GalleryPhoto[]
    index: number | null
  }>({ photos: [], index: null })

  // Sync theme to documentElement for Tailwind dark: and Liquid Glass surfaceColorOf()
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.classList.toggle('dark', theme === 'dark')
    try {
      window.localStorage.setItem('ncs-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  // Reveal-on-scroll observer
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.rv'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Section scrollspy
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId)
          }
        })
      },
      { rootMargin: '-42% 0px -52% 0px' },
    )
    sections.forEach((s) => spy.observe(s))
    return () => spy.disconnect()
  }, [])

  // Back-to-top button visibility
  useEffect(() => {
    const onScroll = () => setShowUp(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleDownloadCV = useCallback(async () => {
    const res = await fetch('NguyenCuSon_CV.pdf')
    if (!res.ok) throw new Error('Unable to download CV')
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'NguyenCuSon_CV.pdf'
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 4000)
    toast.success('CV downloaded', { description: 'NguyenCuSon_CV.pdf' })
  }, [])

  return (
    <div className="relative min-h-screen">
      <GlassStyles />
      <GlassToaster side="bottom" align="end" />

      {/* Real-DOM aurora & grid backdrop refracted by Liquid Glass WebGL2 surfaces */}
      <AmbientBackdrop />

      {/* Floating Liquid Glass Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={setActiveSection}
        theme={theme}
        onToggleTheme={setTheme}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero onDownloadCV={handleDownloadCV} theme={theme} siteViews={siteViews} />
        <AboutSection theme={theme} />
        <ExperienceSection theme={theme} />
        <StackSection theme={theme} />
        <ProjectsSection theme={theme} />
        <AchievementsSection theme={theme} />
        <GallerySection
          theme={theme}
          onOpenPhoto={(photos, index) => setLightboxState({ photos, index })}
        />
        <ContactSection theme={theme} onDownloadCV={handleDownloadCV} />
      </main>

      <footer className="relative z-10 py-10 text-center text-xs text-[var(--mut)]">
        <div className="mx-auto max-w-[1180px] px-6">
          <SiteViewsBar views={siteViews} theme={theme} variant="footer" />
          © 2026 Nguyễn Cư Sơn · Crafted with Liquid Glass UI
        </div>
      </footer>

      {/* Interactive Liquid Glass Lightbox */}
      <Lightbox
        photos={lightboxState.photos}
        index={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(next) => setLightboxState((prev) => ({ ...prev, index: next }))}
      />

      {/* Floating Liquid Glass Terminal Popover */}
      <TerminalWidget
        theme={theme}
        onToggleTheme={setTheme}
        onDownloadCV={handleDownloadCV}
        siteViews={siteViews}
      />

      {/* Back to top Liquid Glass button */}
      <div
        className={`fixed right-5 z-30 transition-all duration-300 sm:right-6 ${
          showUp ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        style={{ bottom: 'calc(22px + env(safe-area-inset-bottom, 0px))' }}
      >
        <GlassButton
          size="md"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="!w-10 !px-0"
        >
          <ArrowUp className="size-4" />
        </GlassButton>
      </div>
    </div>
  )
}
