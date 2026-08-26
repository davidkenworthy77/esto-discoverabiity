import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { EASE } from '../components/kit/motion'
import { EstoLogo } from '../components/kit/Brand'
import { MmgyLogo } from '../components/kit/MmgyLogo'
import { Photo } from '../components/kit/Media'
import { tone, useSurface, type Surface } from '../components/kit/theme'

/* ══════════════════════════════════════════════════════════════════════════
   THE SITE — chrome and primitives for the written version of the talk.

   Two houses, one page. The research artefacts keep their ESTO palette,
   because that is what they looked like in the room and they are the client's
   brand. Everything around them — header, links, buttons, footer — is MMGY's,
   and MMGY orange appears only there.

   Keeping the two apart is not fussiness. #F8340D sits a few degrees from
   ESTO's coral (#E64A34) and Liberty Red (#C02A22); side by side they read as
   one colour printed badly rather than two brands. So the orange never touches
   a block, and no block ever borrows the orange.
   ══════════════════════════════════════════════════════════════════════════ */

export interface SiteSection {
  id: string
  label: string
}

export const SECTIONS: SiteSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'measuring', label: 'Measuring' },
  { id: 'how-we-win', label: 'How we win' },
  { id: 'sources', label: 'Sources' },
]

/** Where the raw research lives. One constant — it is linked from six places. */
export const DATA_FILE = '/beyond-search-data.md'
export const CONTACT_EMAIL = 'dkenworthy@mmgy.com'

/* ── Header ──────────────────────────────────────────────────────────────── */

export function SiteHeader() {
  const atHome = useLocation().pathname === '/'
  const active = useActiveSection()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes, and the body locks while the panel is open so the page
  // underneath does not scroll away behind it on iOS.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        solid || open ? 'border-esto-navy/10 bg-esto-white/95 backdrop-blur' : 'border-transparent bg-esto-white'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1180px] items-center gap-6 px-5 sm:px-8">
        {/* `#top` only means anything on the article, which is the one page
            that has an element with that id — on /downloads it was a link to
            nowhere. Off the homepage it goes home; on it, it still just scrolls
            up rather than reloading the page you are already reading. */}
        <a
          href={atHome ? '#top' : '/'}
          className="flex shrink-0 items-center transition-opacity hover:opacity-80"
          aria-label="MMGY — Beyond Search, home"
        >
          <MmgyLogo variant="brand" width={34} title="" />
        </a>

        <nav className="ml-auto hidden items-center gap-6 xl:flex">
          {SECTIONS.map(s => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`font-gotham whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.12em] transition-colors ${
                active === s.id ? 'text-mmgy-ink' : 'text-esto-navy/75 hover:text-esto-navy'
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-3 sm:gap-5">
          <a
            href="/downloads"
            className="font-gotham hidden whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.12em] text-esto-navy/75 transition-colors hover:text-esto-navy xl:block"
          >
            Download
          </a>
          <a
            href="/deck"
            className="font-gotham hidden whitespace-nowrap rounded-esto bg-mmgy-ink px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.12em] text-esto-white transition-opacity hover:opacity-90 sm:block"
          >
            View the slides
          </a>

          {/* The way into the content on anything narrower than a laptop.
              The section nav is the only route to the middle of a 20,000px
              page, and hiding it below `xl` without putting it anywhere else
              left the article unreachable on a phone — which is most of the
              people following a link from a conference. */}
          <button
            type="button"
            onClick={() => setOpen(v => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex shrink-0 items-center gap-2.5 rounded-esto border border-esto-navy/20 px-4 py-2.5 text-esto-navy transition-colors hover:bg-esto-navy/5 xl:hidden"
          >
            <span className="font-gotham text-[12px] font-black uppercase tracking-[0.14em]">
              {open ? 'Close' : 'Menu'}
            </span>
            <span aria-hidden="true" className="flex h-3 w-4 flex-col justify-between">
              <span
                className={`block h-[2px] w-full bg-current transition-transform ${open ? 'translate-y-[5px] rotate-45' : ''}`}
              />
              <span className={`block h-[2px] w-full bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span
                className={`block h-[2px] w-full bg-current transition-transform ${open ? '-translate-y-[5px] -rotate-45' : ''}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="site-menu"
          className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-esto-navy/10 bg-esto-white px-5 pb-8 pt-2 sm:px-8 xl:hidden"
        >
          <nav className="mx-auto max-w-[1180px]">
            {SECTIONS.map(s => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className={`font-gotham block border-b border-esto-navy/10 py-4 text-[16px] font-bold uppercase tracking-[0.1em] transition-colors ${
                  active === s.id ? 'text-mmgy-ink' : 'text-esto-navy hover:text-mmgy'
                }`}
              >
                {s.label}
              </a>
            ))}
            <div className="mt-7 flex flex-col gap-3">
              <a
                href="/deck"
                className="font-gotham rounded-esto bg-mmgy-ink px-6 py-3.5 text-center text-[13px] font-bold uppercase tracking-[0.12em] text-esto-white"
              >
                View the slides
              </a>
              <a
                href="/downloads"
                className="font-gotham rounded-esto border border-esto-navy/25 px-6 py-3.5 text-center text-[13px] font-bold uppercase tracking-[0.12em] text-esto-navy"
              >
                Download the data
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Beyond%20Search%20%E2%80%94%20ESTO%202026`}
                className="font-gotham mt-1 text-center text-[14px] font-bold text-esto-navy/75"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

/**
 * Which section the reader is in.
 *
 * IntersectionObserver rather than a scroll handler that measures offsets: the
 * figures on this page are kit blocks that animate in on mount, so element
 * heights change after first paint and any cached offset is wrong by the time
 * it is read.
 */
function useActiveSection(): string {
  const [active, setActive] = useState(SECTIONS[0].id)
  useEffect(() => {
    const seen = new Map<string, number>()
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => seen.set(e.target.id, e.intersectionRatio))
        let best = ''
        let ratio = 0
        seen.forEach((r, id) => {
          if (r > ratio) {
            ratio = r
            best = id
          }
        })
        if (best) setActive(best)
      },
      { rootMargin: '-68px 0px -55% 0px', threshold: [0, 0.1, 0.5, 1] },
    )
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

/* ── Page furniture ──────────────────────────────────────────────────────── */

/** The reading column. Figures break out of it; prose never does. */
export function Prose({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[720px] ${className}`}>{children}</div>
}

/** The wider column, for figures that need the room. */
export function Wide({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1000px] ${className}`}>{children}</div>
}

export function Section({
  id,
  band = false,
  children,
}: {
  id?: string
  /** Mist ground, to separate one part of the argument from the next. */
  band?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className={`scroll-mt-[68px] px-5 py-20 sm:px-8 sm:py-28 ${band ? 'bg-esto-mist' : ''}`}>
      {children}
    </section>
  )
}

/** The number-and-name that opens each of the three parts. */
export function PartOpener({ kicker, title, lede }: { kicker: string; title: string; lede: ReactNode }) {
  return (
    <Prose className="mb-16">
      <Rise>
        <p className="font-gotham mb-5 text-[13px] font-black uppercase tracking-[0.18em] text-mmgy-ink">{kicker}</p>
        <h2 className="font-citrus text-[40px] uppercase leading-[1.05] text-esto-navy sm:text-[56px]">{title}</h2>
        <p className="font-gotham mt-6 text-[19px] leading-[1.6] text-esto-navy/75">{lede}</p>
      </Rise>
    </Prose>
  )
}

export function H3({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <Rise>
      <h3
        id={id}
        className="font-citrus mt-16 scroll-mt-[84px] text-[26px] uppercase leading-[1.15] text-esto-navy sm:text-[32px]"
      >
        {children}
      </h3>
    </Rise>
  )
}

export function P({ children }: { children: ReactNode }) {
  return (
    <Rise>
      <p className="font-gotham mt-5 text-[17px] leading-[1.7] text-esto-navy/85">{children}</p>
    </Rise>
  )
}

/**
 * A figure lifted straight from the deck.
 *
 * The caption is the point: on the page nobody is standing next to the chart
 * telling you what it means, so every figure has to say what it is and what it
 * shows. `scroll` wraps wide diagrams — the kit's are sized for a 1600px canvas
 * — so they scroll inside their own box instead of the page scrolling sideways.
 */
export function Figure({
  caption,
  source,
  scroll = false,
  children,
}: {
  caption?: ReactNode
  source?: string
  scroll?: boolean
  children: ReactNode
}) {
  return (
    <Rise>
      <figure className="mt-10">
        <div className={scroll ? '-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0' : ''}>{children}</div>
        {(caption || source) && (
          <figcaption className="font-gotham mt-4 text-[14px] leading-[1.5] text-esto-navy/75">
            {caption}
            {source && <span className="mt-1 block text-[12px] text-esto-navy/70">{source}</span>}
          </figcaption>
        )}
      </figure>
    </Rise>
  )
}

/** A number the argument turns on, pulled out of the prose. */
export function Pull({ value, label }: { value: string; label: ReactNode }) {
  return (
    <Rise>
      <div className="mt-10 border-l-[5px] border-mmgy-ink pl-6">
        <p className="font-citrus text-[52px] leading-none text-esto-navy sm:text-[64px]">{value}</p>
        <p className="font-gotham mt-3 text-[16px] leading-[1.5] text-esto-navy/70">{label}</p>
      </div>
    </Rise>
  )
}

/** Rise-in on scroll. One place, so the whole page shares a motion signature. */
export function Rise({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/* ── Footer ──────────────────────────────────────────────────────────────── */

export function SiteFooter() {
  return (
    <footer className="bg-esto-navy px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-[1000px]">
        <div className="flex flex-col gap-12 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[420px]">
            <MmgyLogo variant="brand" width={64} title="MMGY" />
            <p className="font-gotham mt-6 text-[16px] leading-[1.6] text-esto-white/80">
              This research was produced by MMGY and presented at U.S. Travel's ESTO 2026 in Philadelphia. The
              findings come from our own corpus of DMO prompts, searches and citations.
            </p>
            <a
              href="https://www.mmgy.com"
              className="font-gotham mt-6 inline-block text-[14px] font-black uppercase tracking-[0.14em] text-esto-sky transition-opacity hover:opacity-80"
            >
              mmgy.com →
            </a>
          </div>

          <div className="flex flex-col gap-8 sm:items-end">
            <div className="sm:text-right">
              <p className="font-gotham text-[12px] font-black uppercase tracking-[0.18em] text-esto-white/70">
                Presented at
              </p>
              <div className="mt-3 sm:flex sm:justify-end">
                <EstoLogo variant="white" width={128} bare />
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:items-end">
              <a
                href="/deck"
                className="font-gotham rounded-esto bg-mmgy-ink px-6 py-3 text-center text-[13px] font-bold uppercase tracking-[0.12em] text-esto-white transition-opacity hover:opacity-90"
              >
                View the slides
              </a>
              <a
                href={DATA_FILE}
                download
                className="font-gotham rounded-esto border border-esto-white/30 px-6 py-3 text-center text-[13px] font-bold uppercase tracking-[0.12em] text-esto-white transition-colors hover:bg-esto-white/10"
              >
                Download the .md file
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Beyond%20Search%20%E2%80%94%20ESTO%202026`}
                className="font-gotham mt-1 text-center text-[13px] font-bold text-esto-white/75 transition-colors hover:text-esto-white sm:text-right"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>

        <p className="font-gotham mt-16 border-t border-esto-white/15 pt-8 text-[13px] leading-[1.6] text-esto-white/70">
          Beyond Search — Rethinking Destination Discoverability. David Kenworthy, Vice President, Product &amp;
          Innovation, MMGY. U.S. Travel's ESTO 2026, Philadelphia.
        </p>
      </div>
    </footer>
  )
}

/* ── Two-column ──────────────────────────────────────────────────────────── */

/**
 * Evidence on one side, the reading of it on the other.
 *
 * The deck's default shape, and the page was poorer for not having it: a long
 * run of single-column prose with a figure dropped in every so often reads as a
 * transcript, and the argument stops being visible in the layout. Collapses to
 * one column under 900px, figure first — on a phone the chart is the thing
 * worth seeing and the commentary can follow it.
 */
export function Split({
  figure,
  children,
  flip = false,
  align = 'center',
}: {
  figure: ReactNode
  children: ReactNode
  /** Put the words on the left instead. Alternate down a long section. */
  flip?: boolean
  align?: 'center' | 'top'
}) {
  return (
    <Rise>
      <div
        className={`mx-auto mt-14 grid max-w-[1080px] gap-10 lg:grid-cols-2 lg:gap-16 ${
          align === 'top' ? 'lg:items-start' : 'lg:items-center'
        }`}
      >
        <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}>{figure}</div>
        <div className={`min-w-0 ${flip ? 'lg:order-1' : ''}`}>{children}</div>
      </div>
    </Rise>
  )
}

/** A heading and body sized for a Split column rather than the reading measure. */
export function ColHead({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-citrus text-[26px] uppercase leading-[1.15] text-esto-navy sm:text-[32px]">{children}</h3>
  )
}

export function ColP({ children }: { children: ReactNode }) {
  return <p className="font-gotham mt-5 text-[17px] leading-[1.7] text-esto-navy/85">{children}</p>
}

/**
 * The caption that belongs under a figure inside a Split.
 *
 * Takes a surface, and this is not optional politeness. The first version
 * hard-coded `text-esto-navy/75`, which is fine on white and unreadable the
 * moment the caption sits inside one of the navy or capitol diagram panels —
 * navy at 50% on navy is very nearly no contrast at all. Ask `tone()`; never
 * pick the ink by eye.
 */
export function ColCaption({ children, surface }: { children: ReactNode; surface?: Surface }) {
  const t = tone(useSurface(surface))
  return <p className={`font-gotham mt-4 text-[13px] leading-[1.5] ${t.faint}`}>{children}</p>
}

/* ── Arc ─────────────────────────────────────────────────────────────────── */

/**
 * The client's signature layout, rebuilt responsive.
 *
 * `ArcFrame` in the kit does this for the deck, but its geometry is fixed pixels
 * against a 1600×900 canvas — dropped on a page that can be 375px or 2560px
 * wide, the circle lands somewhere arbitrary. Here the circle is sized in `vw`
 * and pinned to an edge, so the curve stays the same shape at every width.
 *
 * The circle is a plain div rather than an SVG or a border-radius on the photo:
 * it has to be able to sit *over* the image and carry the content's ground
 * colour, and that is all a circle of background colour does.
 */
export function ArcHero({
  src,
  alt = '',
  children,
  duotone = 'capitol',
}: {
  src?: string
  alt?: string
  children: ReactNode
  duotone?: 'capitol' | 'navy' | 'sky' | 'coral'
}) {
  return (
    <div className="relative isolate overflow-hidden bg-esto-navy">
      <div className="absolute inset-0">
        <Photo src={src} alt={alt} duotone={duotone} className="h-full w-full" placeholderLabel="" />
      </div>

      {/* Navy wash under the copy on narrow screens, where the circle has moved
          off to the side and the words would otherwise sit on the photograph. */}
      <div className="absolute inset-0 bg-esto-navy/70 lg:hidden" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute hidden rounded-full bg-esto-navy lg:block"
        style={{ width: '150vw', height: '150vw', left: '-84vw', top: '50%', transform: 'translateY(-50%)' }}
      />

      <div className="relative px-5 py-24 sm:px-8 sm:py-28">{children}</div>
    </div>
  )
}

/* ── Calls to action ─────────────────────────────────────────────────────── */

/**
 * The "ask me something" beat.
 *
 * Placed at the end of each part rather than once at the bottom. A reader who
 * has a question has it while they are reading the thing that raised it, and by
 * the footer they have either scrolled past the moment or left.
 */
export function ContactCard({
  title = 'Got a question about your destination?',
  body,
}: {
  title?: string
  body?: ReactNode
}) {
  return (
    <Rise>
      <div className="mx-auto mt-20 max-w-[1000px] rounded-sm border border-esto-navy/12 bg-esto-mist px-8 py-10 sm:px-12 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-[540px]">
            <h3 className="font-citrus text-[24px] uppercase leading-[1.15] text-esto-navy sm:text-[28px]">
              {title}
            </h3>
            <p className="font-gotham mt-4 text-[16px] leading-[1.6] text-esto-navy/75">
              {body ?? (
                <>
                  This research raises more questions than it settles — which is rather the point. If something
                  here doesn't fit your destination, or you want to know what it would look like for you, I'd love
                  to hear from you.
                </>
              )}
            </p>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Beyond%20Search%20%E2%80%94%20ESTO%202026`}
            className="font-gotham shrink-0 self-start rounded-esto bg-mmgy-ink px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-esto-white transition-opacity hover:opacity-90 sm:self-auto"
          >
            Email David
          </a>
        </div>
      </div>
    </Rise>
  )
}

/** The nudge that says there is more below the fold. */
export function ScrollCue({ href = '#overview', label = 'Read the research' }: { href?: string; label?: string }) {
  return (
    <a
      href={href}
      className="group mt-16 inline-flex flex-col items-start gap-3 text-esto-white/75 transition-colors hover:text-esto-white"
    >
      <span className="font-gotham text-[11px] font-black uppercase tracking-[0.18em]">{label}</span>
      <motion.span
        aria-hidden="true"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        className="block text-[22px] leading-none"
      >
        ↓
      </motion.span>
    </a>
  )
}
