import { motion } from 'framer-motion'
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { EASE } from './motion'
import { tone, SurfaceContext, type Surface } from './theme'
import { Headline, Subline } from './Type'

/* ══════════════════════════════════════════════════════════════════════════
   IMAGERY

   Three brand rules drive everything in this file:

   1. THE ARC. The client's own PowerPoint master builds every image slide the
      same way — a duotoned photograph with an enormous circle cut out of it,
      and the words sitting inside the circle. It is the single most
      recognisable move in the system, so it gets a first-class component
      rather than being rebuilt slide by slide.

   2. OVERLAYS ARE REQUIRED when text sits on a light image (p.9). `Overlay`
      does full and partial/split, and the Capitol Blue overlay multiplies, as
      the guide specifies.

   3. IMAGE SELECTION (p.12). Energetic, diverse, forward-looking; local flavour
      without leaning on the Philadelphia skyline; no stale stock, no old ESTO
      logos, no dead white space. `PhotoPlaceholder` exists so a missing photo
      reads as missing rather than being papered over with the wrong picture.
   ══════════════════════════════════════════════════════════════════════════ */

/** The duotone inks. `none` leaves the photograph alone. */
export type Duotone = 'capitol' | 'navy' | 'sky' | 'coral' | 'none'

const DUOTONE_INK: Record<Exclude<Duotone, 'none'>, string> = {
  capitol: 'bg-esto-capitol',
  navy: 'bg-esto-navy',
  sky: 'bg-esto-sky',
  coral: 'bg-esto-coral',
}

interface PhotoProps {
  src?: string
  alt?: string
  /** Passed through to the placeholder when `src` is missing or fails. */
  placeholderLabel?: string
  duotone?: Duotone
  /** 0–100. How hard the ink sits on the photograph. */
  strength?: number
  className?: string
  style?: CSSProperties
}

/**
 * A photograph, optionally duotoned.
 *
 * Duotone is grayscale + a multiplied brand ink, which is what the guide asks
 * for and what the client's own assets look like. Pass `duotone="none"` for a
 * speaker portrait or anywhere the real colour is the point.
 */
export function Photo({
  src,
  alt = '',
  placeholderLabel,
  duotone = 'capitol',
  strength = 85,
  className = '',
  style,
}: PhotoProps) {
  // A file that is not there yet should read as "photography to come", not as a
  // broken-image icon. Slots are wired up before the asset lands, so this is the
  // normal state for a while, not an error.
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])

  if (!src || failed)
    return <PhotoPlaceholder className={className} note={alt} label={placeholderLabel} style={style} />
  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${duotone === 'none' ? '' : 'grayscale contrast-[1.08]'}`}
      />
      {duotone !== 'none' && (
        <>
          <div
            className={`absolute inset-0 mix-blend-multiply ${DUOTONE_INK[duotone]}`}
            style={{ opacity: strength / 100 }}
          />
          {/* A touch of screen keeps the shadows from going to mud. */}
          <div className="absolute inset-0 bg-esto-sky/20 mix-blend-screen" />
        </>
      )}
    </div>
  )
}

interface PhotoPlaceholderProps {
  /** What belongs here, so the gap is briefable rather than mysterious. */
  note?: string
  /** What kind of asset is missing. Not every empty slot is a photograph. */
  label?: string
  className?: string
  style?: CSSProperties
}

/**
 * Stands in for photography we do not have yet.
 *
 * Deliberately loud. The brand guide is specific about what ESTO imagery must
 * be, and dropping in a generic stock photo to fill a hole is the exact failure
 * it warns against — better that an unfilled slide announces itself.
 */
export function PhotoPlaceholder({ note, label = 'Photography to come', className = '', style }: PhotoPlaceholderProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-esto-capitol ${className}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, rgba(255,255,255,0.10) 0 14px, rgba(255,255,255,0) 14px 28px)',
        ...style,
      }}
    >
      <div className="px-8 text-center">
        <p className="font-gotham font-black text-[13px] uppercase tracking-[0.18em] text-esto-white/70">
          {label}
        </p>
        {note && <p className="font-gotham mt-2 text-[15px] leading-snug text-esto-white/90">{note}</p>}
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

interface ArcFrameProps {
  children: ReactNode
  src?: string
  alt?: string
  duotone?: Duotone
  /** Where the circle sits. `right` is the client's title layout; `bottom`
   *  their section-divider layout; `left` mirrors `right`. */
  arc?: 'right' | 'left' | 'bottom'
  /** The circle's fill — this is the surface your children are written for. */
  surface?: Surface
  className?: string
}

/**
 * THE signature layout: a duotoned photograph with a giant circle punched out
 * of it, and the content inside the circle.
 *
 * Lifted from the client's PowerPoint master, where it carries the title slide
 * and every section divider. Keep the copy short — a circle is an unforgiving
 * measure, and the brand caps headlines at six words anyway.
 */
export function ArcFrame({
  children,
  src,
  alt = '',
  duotone = 'capitol',
  arc = 'right',
  surface = 'white',
  className = '',
}: ArcFrameProps) {
  const t = tone(surface)
  const g = ARC_GEOMETRY[arc]

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      {/* With no photograph the ground is flat brand colour, not the striped
          placeholder. A divider on flat colour is a finished design in this
          system — it is not a slide waiting for a picture, and dressing it as
          one would cry wolf on the placeholders that really do mean something. */}
      <div className="absolute inset-0">
        {src ? (
          <Photo src={src} alt={alt} duotone={duotone} className="h-full w-full" />
        ) : (
          <div className={`h-full w-full ${tone(surface).accentBg}`} />
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: EASE }}
        className={`absolute rounded-full ${t.bg}`}
        style={{ width: g.size, height: g.size, left: g.left, top: g.top }}
      />

      {/* Content sits against the circle, not inside it. The circle is far
          bigger than the canvas, so the padding below is what actually keeps
          the words clear of the curve — hence px, not percentages, which would
          resolve against the width and drift. */}
      <SurfaceContext.Provider value={surface}>
        <div className="relative flex h-full w-full flex-col justify-center" style={g.content}>
          {children}
        </div>
      </SurfaceContext.Provider>
    </div>
  )
}

/**
 * Circle and content geometry, in canvas pixels (1600 × 900).
 *
 * Each circle is a true circle far larger than the slide, positioned so only
 * one sweep of its edge crosses the frame — that curve, not the circle, is what
 * the audience sees. Proportions are matched to the client's own master.
 *
 * Framer owns the `transform` property while it animates the scale, so nothing
 * here may use `translate` — position comes from `left` / `top` alone.
 */
const ARC_GEOMETRY = {
  /** Title layout: the sweep runs top to bottom, opening the right-hand side. */
  right: {
    size: 2100,
    left: 520,
    top: -600,
    content: { paddingLeft: 790, paddingRight: 130, alignItems: 'flex-start' },
  },
  /** Mirrored, for when the picture belongs on the right. */
  left: {
    size: 2100,
    left: -1020,
    top: -600,
    content: { paddingLeft: 130, paddingRight: 790, alignItems: 'flex-start' },
  },
  /** Section-divider layout: the sweep rises from the bottom of the frame. */
  bottom: {
    size: 2600,
    left: -500,
    top: 360,
    content: { paddingTop: 430, paddingLeft: 220, paddingRight: 220, alignItems: 'center' },
  },
} as const

/* ────────────────────────────────────────────────────────────────────────── */

interface OverlayProps {
  children: ReactNode
  src?: string
  alt?: string
  /** `full` washes the whole frame; `split` grades from one edge (p.9). */
  kind?: 'full' | 'split'
  /** Which edge a split overlay is anchored to. */
  from?: 'left' | 'bottom' | 'right'
  ink?: Exclude<Duotone, 'none'>
  /** 0–100 at the strong end of the gradient. */
  strength?: number
  className?: string
}

const OVERLAY_INK: Record<Exclude<Duotone, 'none'>, string> = {
  capitol: '50 86 166',
  navy: '0 48 85',
  sky: '0 174 239',
  coral: '230 74 52',
}

/**
 * Text on a photograph. Required whenever the image behind is light (p.9).
 *
 * `split` is the partial gradient from the guide — it keeps one side of the
 * picture readable while the other stays open. Capitol Blue multiplies, per the
 * same page, which is why the ink is applied as a blended layer rather than a
 * flat scrim.
 */
export function Overlay({
  children,
  src,
  alt = '',
  kind = 'split',
  from = 'left',
  ink = 'navy',
  strength = 88,
  className = '',
}: OverlayProps) {
  const rgb = OVERLAY_INK[ink]
  const a = strength / 100
  const dir = from === 'left' ? 'to right' : from === 'right' ? 'to left' : 'to top'
  const gradient =
    kind === 'full'
      ? `linear-gradient(to right, rgb(${rgb} / ${a}), rgb(${rgb} / ${a}))`
      : `linear-gradient(${dir}, rgb(${rgb} / ${a}) 0%, rgb(${rgb} / ${a * 0.85}) 38%, rgb(${rgb} / 0) 78%)`

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        <Photo src={src} alt={alt} duotone="none" className="h-full w-full" />
      </div>
      <div
        className={ink === 'capitol' ? 'absolute inset-0 mix-blend-multiply' : 'absolute inset-0'}
        style={{ backgroundImage: gradient }}
      />
      <div className="relative h-full w-full">{children}</div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

interface FullBleedStatementProps {
  title: ReactNode
  subline?: ReactNode
  src?: string
  alt?: string
  ink?: Exclude<Duotone, 'none'>
  align?: 'left' | 'center'
  className?: string
}

/** One line, one picture, nothing else. The deck's punctuation mark. */
export function FullBleedStatement({
  title,
  subline,
  src,
  alt = '',
  ink = 'navy',
  align = 'left',
  className = '',
}: FullBleedStatementProps) {
  return (
    <Overlay
      src={src}
      alt={alt}
      kind={align === 'center' ? 'full' : 'split'}
      from="left"
      ink={ink}
      strength={align === 'center' ? 72 : 92}
      className={`h-full w-full ${className}`}
    >
      <div
        className={`flex h-full w-full flex-col justify-center px-[9%] ${
          align === 'center' ? 'items-center text-center' : 'items-start'
        }`}
      >
        <Headline surface="navy" size="lg" align={align} className="max-w-[900px]">
          {title}
        </Headline>
        {subline && (
          <Subline surface="navy" align={align} className="mt-8 max-w-[700px]">
            {subline}
          </Subline>
        )}
      </div>
    </Overlay>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

export interface GridPhoto {
  src?: string
  alt?: string
  /** Spans two columns. Use once per grid at most. */
  wide?: boolean
}

interface PhotoGridProps {
  photos: GridPhoto[]
  /** Defaults to the ink that sits best on the surface behind the grid. */
  duotone?: Duotone
  surface?: Surface
  columns?: 2 | 3 | 4
  /** Rounded corners for the friendly read, square for the formal one (p.10). */
  corners?: 'rounded' | 'square'
  /**
   * Fill the height the parent gives it, sharing it evenly between rows,
   * instead of letting each tile claim a 4:3 box. On a slide the height is
   * fixed and the grid has to fit it — a second row of 4:3 tiles runs straight
   * through the footer. Off by default so the grid still works in a document.
   */
  fill?: boolean
  className?: string
}

/** A wall of imagery — the crowd, the city, the room. */
export function PhotoGrid({
  photos,
  duotone,
  surface = 'white',
  columns = 3,
  corners = 'rounded',
  fill = false,
  className = '',
}: PhotoGridProps) {
  // On a dark slide the pictures need to lift off the ground, so they take the
  // brighter ink; on a light slide they take the deeper one.
  const ink: Duotone = duotone ?? (surface === 'navy' || surface === 'capitol' ? 'sky' : 'capitol')
  const cols = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' }[columns]
  const radius = corners === 'rounded' ? 'rounded-[28px]' : ''
  return (
    <div className={`grid gap-5 ${cols} ${fill ? 'h-full auto-rows-fr' : ''} ${className}`}>
      {photos.map((p, i) => (
        <motion.div
          key={p.src ?? i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.12 + i * 0.07 }}
          className={`${p.wide ? 'col-span-2' : ''} ${radius} overflow-hidden`}
        >
          <Photo
            src={p.src}
            alt={p.alt}
            duotone={ink}
            className={`h-full w-full ${fill ? '' : 'aspect-[4/3]'}`}
          />
        </motion.div>
      ))}
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

interface SplitMediaProps {
  children: ReactNode
  src?: string
  alt?: string
  duotone?: Duotone
  /** Which half the picture takes. */
  media?: 'left' | 'right'
  /** How much of the frame the picture takes. */
  ratio?: '1/2' | '2/5' | '3/5'
  surface?: Surface
  corners?: 'rounded' | 'square'
  className?: string
}

const RATIO: Record<NonNullable<SplitMediaProps['ratio']>, string> = {
  '1/2': 'w-1/2',
  '2/5': 'w-2/5',
  '3/5': 'w-3/5',
}

/** Picture on one side, words on the other. The everyday content slide. */
export function SplitMedia({
  children,
  src,
  alt = '',
  duotone = 'capitol',
  media = 'left',
  ratio = '1/2',
  surface = 'white',
  corners = 'square',
  className = '',
}: SplitMediaProps) {
  const t = tone(surface)
  const radius = corners === 'rounded' ? 'rounded-[36px]' : ''
  return (
    <div className={`flex h-full w-full ${media === 'right' ? 'flex-row-reverse' : ''} ${t.bg} ${className}`}>
      <div className={`${RATIO[ratio]} shrink-0 overflow-hidden ${radius}`}>
        <Photo src={src} alt={alt} duotone={duotone} className="h-full w-full" />
      </div>
      <SurfaceContext.Provider value={surface}>
        <div className="flex flex-1 flex-col justify-center px-[7%] py-[5%]">{children}</div>
      </SurfaceContext.Provider>
    </div>
  )
}
