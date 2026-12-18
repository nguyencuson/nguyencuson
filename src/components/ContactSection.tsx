import { Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useRef, useState } from 'react'
import { GlassActionButton, GlassButton, GlassCard } from '@/components/liquid-glass'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { toast } from '@/components/liquid-glass/glass-toast'
import { CONTACT_INFO } from '@/data/portfolio'

type ContactSectionProps = {
  theme: 'dark' | 'light'
  onDownloadCV: () => Promise<void>
}

export function ContactSection({ theme, onDownloadCV }: ContactSectionProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<{ text: string; ok?: boolean; mailto?: string }>({
    text: 'No spam, no mailing list.',
  })
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopiedEmail(true)
      toast.success('Email copied', { description: CONTACT_INFO.email })
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      toast('Email', { description: CONTACT_INFO.email })
    }
  }

  const handleSendMessage = async () => {
    if (honeypot) return

    const form = formRef.current
    if (form && !form.reportValidity()) {
      throw new Error('Please fill in all required fields.')
    }

    setStatus({ text: 'Sending…' })
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _subject: `Portfolio message: ${subject}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const json = await response.json()
      if (!response.ok || String(json.success) !== 'true') {
        throw new Error('FormSubmit failed')
      }
      setStatus({ text: 'Thanks! Your message has been sent.', ok: true })
      toast.success('Message sent!', { description: 'Thanks for reaching out — I read everything.' })
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    } catch {
      const mailto = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`
      setStatus({ text: 'Opening your email app…', mailto })
      toast('Opening your email app', { description: 'Fallback to mailto link ready.' })
      const a = document.createElement('a')
      a.href = mailto
      document.body.appendChild(a)
      a.click()
      a.remove()
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        {/* Left info column */}
        <div>
          <p className="font-mono-code rv mb-3 text-xs tracking-[0.2em] text-[var(--acc)]">
            ● CONTACT
          </p>
          <h2 className="rv mb-4 text-[clamp(30px,4.4vw,52px)] leading-[1.08] font-medium tracking-[-0.03em]">
            Let’s Build
            <br />
            Something Together
          </h2>
          <p className="rv max-w-[500px] text-[var(--mut)]">
            Have an idea, project or opportunity? Feel free to reach out — I read everything.
          </p>

          <div className="my-7 flex flex-col gap-2.5">
            {/* Email card with one-click copy */}
            <div className="rv">
              <GlassCard
                tint={theme === 'dark' ? 0.56 : 0.78}
                blur={5}
                className="flex items-center justify-between gap-3 rounded-[16px] px-4 py-3.5 transition-transform duration-300 hover:translate-x-1"
              >
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5 text-inherit no-underline"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-[var(--line)] bg-black/[0.04] text-[var(--acc)] dark:bg-white/[0.05]">
                    <Mail className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <small className="font-mono-code block text-[11px] tracking-[0.14em] text-[var(--mut)] uppercase">
                      Email
                    </small>
                    <span className="block truncate font-medium">{CONTACT_INFO.email}</span>
                  </div>
                </a>
                <GlassButton
                  size="sm"
                  aria-label="Copy email address"
                  onClick={handleCopyEmail}
                  className="!h-8 !w-8 !px-0"
                >
                  {copiedEmail ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
                </GlassButton>
              </GlassCard>
            </div>

            {/* Phone */}
            <div className="rv" style={{ '--d': '.05s' } as React.CSSProperties}>
              <a href={CONTACT_INFO.phoneHref} className="block text-inherit no-underline">
                <GlassCard
                  tint={theme === 'dark' ? 0.56 : 0.78}
                  blur={5}
                  className="flex items-center gap-3.5 rounded-[16px] px-4 py-3.5 transition-transform duration-300 hover:translate-x-1"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-[var(--line)] bg-black/[0.04] text-[var(--acc)] dark:bg-white/[0.05]">
                    <Phone className="size-4" />
                  </span>
                  <div>
                    <small className="font-mono-code block text-[11px] tracking-[0.14em] text-[var(--mut)] uppercase">
                      Phone
                    </small>
                    <span className="font-medium">{CONTACT_INFO.phoneDisplay}</span>
                  </div>
                </GlassCard>
              </a>
            </div>

            {/* GitHub */}
            <div className="rv" style={{ '--d': '.1s' } as React.CSSProperties}>
              <a
                href={CONTACT_INFO.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-inherit no-underline"
              >
                <GlassCard
                  tint={theme === 'dark' ? 0.56 : 0.78}
                  blur={5}
                  className="flex items-center gap-3.5 rounded-[16px] px-4 py-3.5 transition-transform duration-300 hover:translate-x-1"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-[var(--line)] bg-black/[0.04] text-[var(--acc)] dark:bg-white/[0.05]">
                    <svg className="size-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  </span>
                  <div>
                    <small className="font-mono-code block text-[11px] tracking-[0.14em] text-[var(--mut)] uppercase">
                      GitHub
                    </small>
                    <span className="font-medium">{CONTACT_INFO.githubHandle}</span>
                  </div>
                </GlassCard>
              </a>
            </div>

            {/* Facebook */}
            <div className="rv" style={{ '--d': '.15s' } as React.CSSProperties}>
              <a
                href={CONTACT_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-inherit no-underline"
              >
                <GlassCard
                  tint={theme === 'dark' ? 0.56 : 0.78}
                  blur={5}
                  className="flex items-center gap-3.5 rounded-[16px] px-4 py-3.5 transition-transform duration-300 hover:translate-x-1"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-[var(--line)] bg-black/[0.04] text-[var(--acc)] dark:bg-white/[0.05]">
                    <svg className="size-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </span>
                  <div>
                    <small className="font-mono-code block text-[11px] tracking-[0.14em] text-[var(--mut)] uppercase">
                      Facebook
                    </small>
                    <span className="font-medium">{CONTACT_INFO.facebookHandle}</span>
                  </div>
                </GlassCard>
              </a>
            </div>

            {/* Location */}
            <div className="rv" style={{ '--d': '.2s' } as React.CSSProperties}>
              <GlassCard
                tint={theme === 'dark' ? 0.56 : 0.78}
                blur={5}
                className="flex items-center gap-3.5 rounded-[16px] px-4 py-3.5"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-[var(--line)] bg-black/[0.04] text-[var(--acc)] dark:bg-white/[0.05]">
                  <MapPin className="size-4" />
                </span>
                <div>
                  <small className="font-mono-code block text-[11px] tracking-[0.14em] text-[var(--mut)] uppercase">
                    Location
                  </small>
                  <span className="font-medium">{CONTACT_INFO.location}</span>
                </div>
              </GlassCard>
            </div>
          </div>

          <p className="font-mono-code rv text-xs text-[var(--mut)]">
            Usually replying within a day or two. For anything urgent, email is the fastest route.
          </p>

          <div className="rv mt-5">
            <GlassButton
              size="md"
              icon={<Download className="size-4" />}
              onClick={onDownloadCV}
            >
              Download CV
            </GlassButton>
          </div>
        </div>

        {/* Right Liquid Glass form */}
        <div className="rv" style={{ '--d': '.1s' } as React.CSSProperties}>
          <GlassCard
            tint={theme === 'dark' ? 0.58 : 0.8}
            blur={6}
            className="rounded-[28px] p-6 sm:p-8"
          >
            <form
              ref={formRef}
              onSubmit={(e) => e.preventDefault()}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <label className="grid gap-2 text-sm font-medium">
                <span>Name</span>
                <GlassInput
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onValueChange={setName}
                  className="w-full"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium">
                <span>Email</span>
                <GlassInput
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onValueChange={setEmail}
                  className="w-full"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium sm:col-span-2">
                <span>Subject</span>
                <GlassInput
                  name="subject"
                  required
                  placeholder="What is this about?"
                  value={subject}
                  onValueChange={setSubject}
                  className="w-full"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium sm:col-span-2">
                <span>Message</span>
                <textarea
                  name="message"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, idea or opportunity…"
                  className="min-h-[140px] w-full resize-y rounded-[20px] border border-black/10 bg-white/55 px-4 py-3.5 text-[15px] text-neutral-900 placeholder:text-neutral-500 backdrop-blur-md transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-neutral-400"
                />
              </label>

              {/* Honeypot */}
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="pointer-events-none absolute -left-[9999px] size-px opacity-0"
              />

              <div className="mt-1 flex flex-wrap items-center gap-4 sm:col-span-2">
                <GlassActionButton
                  type="button"
                  material="tinted"
                  size="lg"
                  icon={<Send className="size-4" />}
                  pendingLabel="Sending…"
                  successLabel="Message Sent"
                  errorLabel="Check Fields"
                  resetAfter={4000}
                  onAction={handleSendMessage}
                  className="bg-sky-500 font-semibold text-slate-950"
                >
                  Send Message
                </GlassActionButton>

                <span
                  role="status"
                  aria-live="polite"
                  className={`font-mono-code text-xs ${
                    status.ok ? 'text-emerald-500 dark:text-emerald-400' : 'text-[var(--mut)]'
                  }`}
                >
                  {status.text}{' '}
                  {status.mailto && (
                    <a href={status.mailto} className="text-[var(--acc)] underline">
                      Click here if nothing opens
                    </a>
                  )}
                </span>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
