import { Terminal } from 'lucide-react'
import { useRef, useState } from 'react'
import {
  GlassPopover,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover'
import { CONTACT_INFO } from '@/data/portfolio'
import { formatViews, type SiteViewsState } from '@/lib/views'

type TerminalEntry = {
  id: number
  cmd: string
  out: string
}

type TerminalWidgetProps = {
  theme: 'dark' | 'light'
  onToggleTheme: (next: 'dark' | 'light') => void
  onDownloadCV: () => Promise<void>
  siteViews: SiteViewsState
}

export function TerminalWidget({ theme, onToggleTheme, onDownloadCV, siteViews }: TerminalWidgetProps) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [entries, setEntries] = useState<TerminalEntry[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const outRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(0)

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    if (cmd === 'clear') {
      setEntries([])
      return
    }

    let out = ''
    if (cmd === 'help') {
      out = 'commands: about, stack, projects, stats, contact, theme, cv, clear'
    } else if (cmd === 'about') {
      out = 'IT Staff at Mektec Vietnam. B.Sc. Software Engineering (UTEHY, GPA 3.3/4).'
    } else if (cmd === 'stack') {
      out = 'C# · ASP.NET Core / MVC · Angular · PHP / Laravel · SQL Server · MySQL'
    } else if (cmd === 'projects') {
      out = 'Bookstore (Laravel), Hono, Hung Yen Aptech, FreshFood, Hanoi Food, Cò Con Vượt Tre'
    } else if (cmd === 'stats' || cmd === 'views') {
      out = `Today (${siteViews.dateKey}): ${formatViews(siteViews.today)} views · Total: ${formatViews(siteViews.total)} views`
    } else if (cmd === 'contact') {
      out = `${CONTACT_INFO.email} · ${CONTACT_INFO.phoneDisplay}`
    } else if (cmd === 'theme') {
      const next = theme === 'dark' ? 'light' : 'dark'
      onToggleTheme(next)
      out = `Switched theme to ${next} mode.`
    } else if (cmd === 'cv') {
      void onDownloadCV()
      out = 'Downloading NguyenCuSon_CV.pdf…'
    } else {
      out = `command not found: "${cmd}". Try "help".`
    }

    idRef.current += 1
    setEntries((prev) => [...prev, { id: idRef.current, cmd, out }])
    requestAnimationFrame(() => {
      if (outRef.current) {
        outRef.current.scrollTop = outRef.current.scrollHeight
      }
    })
  }

  return (
    <div
      className="fixed left-5 z-30 sm:left-6"
      style={{ bottom: 'calc(22px + env(safe-area-inset-bottom, 0px))' }}
    >
      <GlassPopover
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          if (next) {
            window.setTimeout(() => inputRef.current?.focus(), 120)
          }
        }}
        from="bottom"
      >
        <GlassPopoverTrigger className="font-mono-code !h-10 !px-4 !text-xs">
          <Terminal className="size-3.5 text-[var(--acc)]" />
          Terminal
        </GlassPopoverTrigger>

        <GlassPopoverContent
          over="edge"
          side="top"
          align="start"
          className="font-mono-code w-[min(360px,calc(100vw-40px))] p-4 text-xs leading-relaxed"
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-black/10 pb-2 dark:border-white/15">
            <GlassPopoverTitle className="flex items-center gap-2 !text-xs !font-semibold">
              <span className="flex gap-1.5">
                <span className="size-2 rounded-full bg-red-500" />
                <span className="size-2 rounded-full bg-amber-400" />
                <span className="size-2 rounded-full bg-emerald-500" />
              </span>
              ncs@portfolio:~
            </GlassPopoverTitle>
            <span className="text-[10.5px] opacity-60">type help</span>
          </div>

          <div ref={outRef} className="max-h-48 space-y-2 overflow-y-auto pr-1">
            <div className="opacity-65">Type help, then press Enter.</div>
            {entries.map((entry) => (
              <div key={entry.id}>
                <div className="font-medium">
                  <span className="text-sky-500 dark:text-sky-400">$</span> {entry.cmd}
                </div>
                <div className="opacity-75">{entry.out}</div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              runCommand(input)
              setInput('')
            }}
            className="mt-2.5 flex items-center gap-1.5 border-t border-black/10 pt-2 dark:border-white/15"
          >
            <span className="text-sky-500 dark:text-sky-400">$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Terminal input"
              placeholder="help | about | stack | theme | cv"
              autoComplete="off"
              className="w-full bg-transparent text-xs outline-none placeholder:opacity-50"
            />
          </form>
        </GlassPopoverContent>
      </GlassPopover>
    </div>
  )
}
