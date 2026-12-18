import { useEffect, useRef } from 'react'

/**
 * Real-DOM atmospheric backdrop built specifically for Liquid Glass UI refraction.
 * Because Liquid Glass's dom-snapshot paints real DOM elements (not ::before/::after),
 * placing luminous gradients and the architectural grid on real divs gives every
 * GlassCard, GlassButton, GlassTabs, and GlassPopover vivid optical bending.
 */
export function AmbientBackdrop() {
  const spotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!spotRef.current) return
      spotRef.current.style.setProperty('--x', `${e.clientX}px`)
      spotRef.current.style.setProperty('--y', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle architectural grid (real DOM element so glass refracts the lines) */}
      <div
        className="absolute inset-0 opacity-45 dark:opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 85% 65% at 50% 18%, #000 35%, transparent 92%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 65% at 50% 18%, #000 35%, transparent 92%)',
        }}
      />

      {/* Luminous aurora spheres for crystal-rim refraction */}
      <div
        className="aurora-a absolute -top-36 -left-24 h-[540px] w-[540px] rounded-full opacity-55 dark:opacity-40"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, rgba(56, 189, 248, 0.42), rgba(99, 102, 241, 0.16) 52%, transparent 72%)',
        }}
      />
      <div
        className="aurora-b absolute top-[22%] -right-32 h-[600px] w-[600px] rounded-full opacity-50 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(129, 140, 248, 0.36), rgba(56, 189, 248, 0.14) 50%, transparent 72%)',
        }}
      />
      <div
        className="aurora-a absolute bottom-[-160px] left-[28%] h-[520px] w-[620px] rounded-full opacity-40 dark:opacity-28"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.24), rgba(56, 189, 248, 0.14) 48%, transparent 72%)',
        }}
      />

      {/* Pointer-following radial spotlight */}
      <div
        ref={spotRef}
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(520px circle at var(--x, 50%) var(--y, 28%), var(--glow), transparent 70%)',
        }}
      />
    </div>
  )
}
