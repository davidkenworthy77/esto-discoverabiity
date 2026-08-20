import { createContext, useContext } from 'react'

/**
 * BUILDS — click-through reveals inside a slide.
 *
 * Several slides in this talk are built rather than shown: the fan-out cascade
 * deals one search at a time, the 10.6 slide holds a beat before the model
 * comparison arrives, the visibility inputs stack in one by one. The speaker
 * notes call for those clicks explicitly, so the deck has to page *within* a
 * slide before it pages to the next one.
 *
 * How it works: the Stage owns a `step` counter, reset to 0 whenever the slide
 * changes. `→` advances the step until the slide's declared `builds` are
 * exhausted, and only then moves on; `←` walks back the same way. A slide says
 * how many builds it has in its own data (`builds: 5`), so the Stage never has
 * to inspect what it is rendering.
 *
 * Components ask `useShown(n)` — "has the presenter clicked at least n times?".
 * Anything at 0 is on screen when the slide appears.
 *
 * In scroll mode the step is Infinity: a reader scrolling a deck should never
 * be shown a half-built slide with no way to finish it.
 */
export const BuildContext = createContext<number>(Infinity)

/** The current build step. 0 is the slide's resting state. */
export function useBuild(): number {
  return useContext(BuildContext)
}

/** Whether build `at` has been reached. `at = 0` is always true. */
export function useShown(at: number): boolean {
  return useBuild() >= at
}

/**
 * Entrance props for an element that appears on build `at`.
 *
 * Returns framer `animate` values plus a matching transition, so a built
 * element uses the same rise-and-fade as everything else rather than snapping.
 * Elements that have not been reached are held at opacity 0 and left in the
 * layout, so nothing reflows as the build runs — the slide is composed once,
 * then revealed.
 */
export function useBuildIn(at: number, { y = 14, duration = 0.5 } = {}) {
  const shown = useShown(at)
  return {
    // A real `initial` rather than `false`: an element on build 0 should still
    // rise in when the slide mounts, and one further up the build should sit
    // invisible at the same offset so it travels the same distance when it
    // finally arrives.
    initial: { opacity: 0, y },
    animate: shown ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration, ease: [0.22, 1, 0.36, 1] as const },
  }
}
