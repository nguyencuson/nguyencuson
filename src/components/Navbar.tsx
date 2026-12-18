import { Menu, Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover'
import { NAV_ITEMS, type SectionId } from '@/data/portfolio'

type NavbarProps = {
  activeSection: SectionId
  onNavigate: (id: SectionId) => void
  theme: 'dark' | 'light'
  onToggleTheme: (next: 'dark' | 'light') => void
}

const TAB_OPTIONS = NAV_ITEMS.map((item) => ({
  value: item.id,
  label: item.label,
}))

export function Navbar({ activeSection, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSelect = (id: SectionId) => {
    onNavigate(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed left-1/2 z-30 w-[min(1180px,calc(100%-24px))] -translate-x-1/2"
      style={{ top: 'calc(14px + env(safe-area-inset-top, 0px))' }}
    >
      <GlassCard
        tint={theme === 'dark' ? 0.56 : 0.72}
        blur={8}
        className="flex items-center justify-between gap-3 rounded-full px-3.5 py-2 sm:pl-5"
      >
        {/* Brand mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleSelect('home')
          }}
          className="inline-flex shrink-0 items-center text-base font-bold tracking-tight text-[var(--tx)] no-underline"
        >
          NCS
          <span
            aria-hidden="true"
            className="animate-pulse-dot ml-1.5 inline-block size-1.5 rounded-full bg-[var(--acc)]"
          />
        </a>

        {/* Desktop travelling Liquid Glass Lens Tabs */}
        <div className="hidden lg:block">
          <GlassTabs<SectionId>
            aria-label="Page sections"
            size="sm"
            value={activeSection}
            onValueChange={handleSelect}
            options={TAB_OPTIONS}
            className="bg-black/[0.05] dark:bg-white/[0.06]"
            highlightClassName="bg-white dark:bg-slate-700"
          />
        </div>

        {/* Right tools: Liquid Glass Theme Switch + CTA + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Sun
              aria-hidden="true"
              className={`size-3.5 transition-opacity ${
                theme === 'light' ? 'text-amber-500 opacity-100' : 'text-[var(--mut)] opacity-50'
              }`}
            />
            <Switch
              size="sm"
              label=""
              theme={theme}
              color="#0284c7"
              checked={theme === 'dark'}
              onChange={(checked) => onToggleTheme(checked ? 'dark' : 'light')}
            />
            <Moon
              aria-hidden="true"
              className={`size-3.5 transition-opacity ${
                theme === 'dark' ? 'text-sky-400 opacity-100' : 'text-[var(--mut)] opacity-50'
              }`}
            />
          </div>

          <GlassButton
            asChild
            material="tinted"
            size="sm"
            className="hidden bg-sky-500 font-semibold text-slate-950 sm:inline-flex"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                handleSelect('contact')
              }}
            >
              Let’s Talk
            </a>
          </GlassButton>

          {/* Mobile navigation popover */}
          <div className="lg:hidden">
            <GlassPopover open={mobileOpen} onOpenChange={setMobileOpen} from="top">
              <GlassPopoverTrigger
                aria-label="Open navigation menu"
                className="!h-9 !w-9 !px-0"
              >
                <Menu className="size-4" />
              </GlassPopoverTrigger>
              <GlassPopoverContent
                over="edge"
                side="bottom"
                align="end"
                className="w-52 p-2"
              >
                <div className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => (
                    <GlassPopoverClose
                      key={item.id}
                      variant={activeSection === item.id ? 'solid' : 'quiet'}
                      className="w-full justify-start"
                      onClick={() => handleSelect(item.id)}
                    >
                      {item.label}
                    </GlassPopoverClose>
                  ))}
                </div>
              </GlassPopoverContent>
            </GlassPopover>
          </div>
        </div>
      </GlassCard>
    </nav>
  )
}
