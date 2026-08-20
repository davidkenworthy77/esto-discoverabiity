import { useEffect, useRef, useState } from 'react'

/**
 * Shared motion language.
 *
 * Blocks animate on mount with `initial` + `animate`. In present mode each
 * slide mounts fresh, so entrances fire exactly when the slide appears; in
 * scroll mode the `Reveal` wrapper defers the mount-entrance until the slide
 * is on screen. Either way a block never has to know which mode it is in.
 *
 * Use EASE for every transition and stagger with the transition `delay`.
 */
export const EASE = [0.22, 1, 0.36, 1] as const

/** Fade + rise — the default entrance. */
export const riseIn = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
} as const

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
} as const

/** The arc and the dotted rule both draw rather than fade — they are travel. */
export const drawIn = {
  initial: { opacity: 0, scale: 0.94 },
  animate: { opacity: 1, scale: 1 },
} as const

/**
 * Count-up — animates 0 → target once, on mount. Returns a ref to attach to the
 * number element plus the formatted display string.
 */
export function useCountUp<T extends Element = HTMLSpanElement>(
  target: number,
  { duration = 1400, decimals = 0, delay = 0 }: { duration?: number; decimals?: number; delay?: number } = {},
) {
  const ref = useRef<T>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    let raf = 0
    let start = 0
    const tick = (now: number) => {
      if (!start) start = now
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(target * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    const timer = setTimeout(() => {
      raf = requestAnimationFrame(tick)
    }, delay * 1000)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [target, duration, delay])

  return { ref, value, display: value.toFixed(decimals) }
}
