import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { CANVAS } from './Slide'
import { Reveal } from './kit/Reveal'
import { BuildContext } from './kit/build'

/**
 * THE STAGE — the only thing standing between the slides and the browser.
 *
 * Two modes over the same slide array:
 *
 *   present  one slide at a time, scaled to fit the window and letterboxed.
 *            ← → space Home End PageUp PageDown, or click anywhere to advance
 *            (the left eighth goes back). This is the mode you present in.
 *
 *   scroll   every slide stacked and scaled to the window width, revealing as
 *            it arrives. This is the mode you send someone.
 *
 * Both scale the fixed 1600 × 900 canvas with a CSS transform rather than
 * reflowing anything, so what you rehearse is exactly what the room sees.
 *
 * BUILDS. Several slides are built rather than shown — the fan-out cascade
 * deals one search per click, the visibility inputs stack in one by one. In
 * present mode `→` walks the current slide's builds first and only then moves
 * on, and `←` walks back the same way, landing on the *finished* state of the
 * previous slide rather than its opening one. Scroll mode has no clicks, so
 * every build is shown at once — a reader should never be handed a half-built
 * slide with no way to finish it.
 *
 * The slide number lives in the URL hash (#12), so a link opens where you meant
 * it to and a refresh does not lose your place mid-talk. The build step
 * deliberately does not: coming back to a slide should restate it from the top.
 */

export type StageMode = 'present' | 'scroll'

export interface StageSlide {
  node: ReactNode
  /** How many clicks this slide owns before the deck advances. */
  builds: number
}

interface StageProps {
  slides: StageSlide[]
  mode: StageMode
  onModeChange: (mode: StageMode) => void
  /** Land every slide and every build at once — printing and screenshots. */
  still?: boolean
}

export function Stage({ slides, mode, onModeChange, still = false }: StageProps) {
  const [index, setIndex] = useState(() => hashIndex(slides.length))
  const [step, setStep] = useState(0)
  const [scale, setScale] = useState(0.5)
  const wrapRef = useRef<HTMLDivElement>(null)
  /** Set before we write the hash ourselves, so the listener ignores the echo. */
  const ignoreHash = useRef(false)

  const builds = slides[index]?.builds ?? 0

  /* ── scale ───────────────────────────────────────────────── */
  useLayoutEffect(() => {
    const fit = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      // Present mode fits the whole slide; scroll mode fills the width and
      // lets the page be as tall as the slides need.
      setScale(mode === 'present' ? Math.min(w / CANVAS.w, h / CANVAS.h) : w / CANVAS.w)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [mode])

  /* ── present-mode body lock ──────────────────────────────── */
  useEffect(() => {
    document.body.dataset.present = String(mode === 'present')
    return () => {
      delete document.body.dataset.present
    }
  }, [mode])

  /* ── navigation ──────────────────────────────────────────── */
  const goTo = useCallback(
    (next: number, atStep = 0) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, next))
      setIndex(clamped)
      // -1 means "fully built" — used when stepping backwards into a slide.
      setStep(atStep === -1 ? (slides[clamped]?.builds ?? 0) : atStep)
      ignoreHash.current = true
      history.replaceState(null, '', `#${clamped + 1}`)
    },
    [slides],
  )

  /** Forward: finish the builds on this slide, then move to the next. */
  const advance = useCallback(() => {
    if (step < builds) setStep(step + 1)
    else goTo(index + 1)
  }, [step, builds, index, goTo])

  /** Back: unwind the builds, then land on the previous slide, fully built. */
  const retreat = useCallback(() => {
    if (step > 0) setStep(step - 1)
    else goTo(index - 1, -1)
  }, [step, index, goTo])

  useEffect(() => {
    if (mode !== 'present') return
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
          e.preventDefault()
          advance()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault()
          retreat()
          break
        // Home and End jump between slides and skip builds entirely — they are
        // for getting somewhere, not for presenting.
        case 'Home':
          e.preventDefault()
          goTo(0)
          break
        case 'End':
          e.preventDefault()
          goTo(slides.length - 1)
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, advance, retreat, goTo, slides.length])

  /* ── the hash is an input, not just an output ────────────── */
  //
  // The slide number was written to the hash but only ever read once, at mount.
  // Editing `#12` in the address bar, or following a link into the deck you
  // already have open, changed the URL and nothing else — which reads as the
  // deck being stuck. `ignoreHash` keeps our own writes from bouncing back.
  useEffect(() => {
    const onHash = () => {
      if (ignoreHash.current) {
        ignoreHash.current = false
        return
      }
      const next = hashIndex(slides.length)
      setIndex(next)
      setStep(0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [slides.length])

  /* ── scroll mode: keep the hash roughly honest ───────────── */
  useEffect(() => {
    if (mode !== 'scroll') return
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const n = Number((e.target as HTMLElement).dataset.slide)
            if (!Number.isNaN(n)) {
              setIndex(n)
              ignoreHash.current = true
              history.replaceState(null, '', `#${n + 1}`)
            }
          }
        }
      },
      { threshold: 0.55 },
    )
    el.querySelectorAll('[data-slide]').forEach(n => io.observe(n))
    return () => io.disconnect()
  }, [mode, slides.length])

  /* ── switching modes keeps your place ────────────────────── */
  const switchMode = (next: StageMode) => {
    onModeChange(next)
    if (next === 'scroll') {
      // Let the stacked layout paint before jumping to the slide.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          document.querySelector(`[data-slide="${index}"]`)?.scrollIntoView({ block: 'start' })
        }),
      )
    }
  }

  /**
   * Click anywhere to go forward; click the left eighth to go back.
   *
   * This used to only respond in the outer fifth on each side, which is how
   * every presenter discovers the deck is "broken": you click the middle of the
   * slide, nothing moves, and you conclude the builds do not work. Every tool
   * anyone has presented with — Keynote, PowerPoint, Slides — advances on any
   * click, so this does too. The back strip is kept narrow enough that you have
   * to mean it.
   *
   * One handler on the container rather than overlay strips: an overlay would
   * sit on top of the slide and swallow clicks meant for an accordion or a tab.
   * Interactive elements are checked for and left alone.
   */
  const onStageClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a, input, select, textarea, [role="button"]')) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width
    if (x < 0.125) retreat()
    else advance()
  }

  /* ── render ──────────────────────────────────────────────── */
  if (mode === 'present') {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-esto-navy" onClick={onStageClick}>
        <div
          style={{ width: CANVAS.w * scale, height: CANVAS.h * scale }}
          className="relative overflow-hidden"
        >
          <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}>
            {/* Only the current slide is mounted, so every entrance animation
                fires exactly when the slide appears. */}
            <BuildContext.Provider value={still ? Infinity : step}>
              <div key={index}>{slides[index]?.node}</div>
            </BuildContext.Provider>
          </div>
        </div>

        <StageBar
          index={index}
          total={slides.length}
          mode={mode}
          step={step}
          builds={builds}
          still={still}
          onPrev={retreat}
          onNext={advance}
          onMode={switchMode}
        />
      </div>
    )
  }

  return (
    <div ref={wrapRef} className="bg-esto-navy">
      <BuildContext.Provider value={Infinity}>
        {slides.map((slide, i) => (
          <div key={i} data-slide={i} style={{ height: CANVAS.h * scale }} className="relative overflow-hidden">
            <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}>
              {/* Reveal is a CSS transition rather than a framer animation, so
                  MotionConfig cannot switch it off — still mode skips it. */}
              {still ? slide.node : <Reveal amount={0.1}>{slide.node}</Reveal>}
            </div>
          </div>
        ))}
      </BuildContext.Provider>
      <StageBar
        index={index}
        total={slides.length}
        mode={mode}
        step={0}
        builds={0}
        still={still}
        onMode={switchMode}
      />
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

interface StageBarProps {
  index: number
  total: number
  mode: StageMode
  step: number
  builds: number
  still: boolean
  onPrev?: () => void
  onNext?: () => void
  onMode: (mode: StageMode) => void
}

/** The only screen chrome: where you are, and how you are reading. */
function StageBar({ index, total, mode, step, builds, still, onPrev, onNext, onMode }: StageBarProps) {
  return (
    <div className="print-hide fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-esto bg-esto-navy/90 px-3 py-2 text-esto-white backdrop-blur">
      {/* The way out.
          The stage fills the viewport and swallows the browser chrome, so
          without this the deck is a room with no door — the only way back to
          the research was editing the URL. A plain <a> rather than a router
          link on purpose: it drops the `#12` the presenter left behind and
          tears the stage's key handlers down with the document, which is what
          "leave" should mean. Safe from click-to-advance because the stage's
          own handler already ignores anything inside an <a>. */}
      <a
        href="/"
        className="group flex items-center gap-2 rounded-esto px-3 py-1 font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-white/70 transition-colors hover:text-esto-sky"
        title="Back to the written research"
      >
        <span aria-hidden="true" className="text-[13px] leading-none">
          ←
        </span>
        <span className="hidden sm:inline">Research</span>
      </a>
      <span className="mx-2 h-4 w-px bg-esto-white/20" />

      {mode === 'present' && (
        <button
          type="button"
          onClick={onPrev}
          aria-label="Back"
          className="px-3 py-1 font-gotham text-[15px] text-esto-white/60 transition-colors hover:text-esto-sky"
        >
          ←
        </button>
      )}
      <span className="px-3 font-gotham font-black text-[12px] uppercase tracking-[0.16em] text-esto-white/70">
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
      {still && (
        <span
          title="Every build is shown at once. Remove ?still=1 from the URL to present."
          className="rounded-esto bg-esto-coral px-2.5 py-1 font-gotham font-black text-[10px] uppercase tracking-[0.14em] text-esto-white"
        >
          Still
        </span>
      )}

      {/* Build pips — how many clicks are left on this slide. Worth the pixels:
          it is the one thing you cannot tell by looking at the slide. */}
      {mode === 'present' && builds > 0 && (
        <span className="flex items-center gap-1.5 pr-1" aria-label={`Build ${step} of ${builds}`}>
          {Array.from({ length: builds + 1 }, (_, i) => (
            <span
              key={i}
              className={`block h-1.5 w-1.5 rounded-full transition-colors ${
                i <= step ? 'bg-esto-sky' : 'bg-esto-white/25'
              }`}
            />
          ))}
        </span>
      )}

      {mode === 'present' && (
        <button
          type="button"
          onClick={onNext}
          aria-label="Forward"
          className="px-3 py-1 font-gotham text-[15px] text-esto-white/60 transition-colors hover:text-esto-sky"
        >
          →
        </button>
      )}
      <span className="mx-2 h-4 w-px bg-esto-white/20" />
      <button
        type="button"
        onClick={() => onMode(mode === 'present' ? 'scroll' : 'present')}
        className="rounded-esto px-3 py-1 font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-white/70 transition-colors hover:text-esto-sky"
      >
        {mode === 'present' ? 'Scroll' : 'Present'}
      </button>
    </div>
  )
}

/** Read the slide number out of the URL hash, 1-based, clamped. */
function hashIndex(total: number): number {
  const n = Number(window.location.hash.replace('#', ''))
  if (!Number.isFinite(n) || n < 1) return 0
  return Math.min(total - 1, Math.round(n) - 1)
}
