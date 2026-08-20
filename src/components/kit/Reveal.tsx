import { useEffect, useRef, useState, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  /** Fraction of the element that must be visible before revealing. */
  amount?: number
  /** Delay in ms after entering view. */
  delay?: number
  className?: string
}

/**
 * Scroll-reveal wrapper for scroll mode.
 *
 * Native IntersectionObserver plus a CSS transition rather than framer's
 * `whileInView` — it is one observer per slide instead of one per element, and
 * it never gets stuck half-revealed. Reveals once and stays revealed. Respects
 * `prefers-reduced-motion`, and reveals everything immediately when printing so
 * the PDF never captures a mid-fade slide.
 */
export function Reveal({ children, amount = 0.15, delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }

    // Already on screen at mount — reveal without waiting for a scroll.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const t = setTimeout(() => setShown(true), delay)
      return () => clearTimeout(t)
    }

    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTimeout(() => setShown(true), delay)
            io.disconnect()
          }
        }
      },
      { threshold: amount },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [amount, delay])

  return (
    <div
      ref={ref}
      data-reveal={shown ? '' : undefined}
      className={`transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  )
}
