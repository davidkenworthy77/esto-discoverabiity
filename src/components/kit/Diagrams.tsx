import { motion } from 'framer-motion'
import { useId, type ReactNode } from 'react'
import { EASE, useCountUp } from './motion'
import { tone, useSurface, type Surface } from './theme'
import { useBuildIn, useShown } from './build'
import { splitHighlight } from './Panels'

/* ══════════════════════════════════════════════════════════════════════════
   DIAGRAMS — arguments made spatially.

   Every diagram here exists because a sentence could not do the job. They are
   drawn as SVG connectors under absolutely-positioned HTML labels: the lines
   get to be crisp geometry, the labels get to be real brand typography, and
   both are laid out from the same numbers.

   All of them are sized in canvas pixels rather than percentages. The slide is
   a fixed 1600 × 900, so a diagram that says `width={880}` occupies exactly
   that much of it — no measuring, no resize observers, no reflow.
   ══════════════════════════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────────────────────────────────── */
/*  RADIAL — a centre and the surfaces around it                              */
/* ────────────────────────────────────────────────────────────────────────── */

export interface RadialNode {
  label: string
  sub?: string
  /** The one that grows while the others shrink. See `pulse`. */
  emphasis?: boolean
}

interface RadialProps {
  center: { label: ReactNode; sub?: string }
  nodes: RadialNode[]
  /**
   * `out` draws arrows from the centre to each node — one source feeding many
   * surfaces. `in` draws them inward — many surfaces converging on one person.
   * The direction *is* the argument on both slides that use this.
   */
  arrows?: 'out' | 'in'
  /** Override the centre circle's diameter — a long centre label needs room. */
  coreSize?: number
  /**
   * Loops the emphasised node up in size while every other steps down, one
   * tick at a time. The scattered-discovery slide asks for this: the shape of
   * the next five years, shown rather than claimed.
   */
  pulse?: boolean
  surface?: Surface
  width?: number
  height?: number
  at?: number
  className?: string
}

export function Radial({
  center,
  nodes,
  arrows = 'out',
  pulse = false,
  surface,
  coreSize,
  width = 880,
  height = 520,
  at = 0,
  className = '',
}: RadialProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const uid = useId().replace(/:/g, '')
  const shown = useShown(at)

  const cx = width / 2
  const cy = height / 2
  // The vertical radius has to clear the core plus half a label, or the node at
  // six o'clock ends up underneath the centre circle.
  // Keep the core small relative to the ring. The connector has to be long
  // enough to read as a connector: on a wide, short diagram the vertical
  // spokes are the tight ones, and an over-large centre eats them entirely.
  const CORE = coreSize ?? Math.min(186, height * 0.40)
  const rx = width * 0.37
  const ry = Math.max(height * 0.42, CORE / 2 + 74)

  // Nodes sit on an ellipse starting at twelve o'clock, so an even count reads
  // as a symmetrical ring rather than an accident.
  const placed = nodes.map((n, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / nodes.length
    return { ...n, x: cx + rx * Math.cos(angle), y: cy + ry * Math.sin(angle) }
  })

  // Stop the line short of both boxes so it reads as connecting them rather
  // than piercing them.
  // A node box is much wider than it is tall, so one radial gap cannot serve
  // every direction — a spoke that clears the sides ends up buried in the top
  // and bottom labels. Stop each line at where the ray actually leaves the box.
  const NODE_W = 168
  const NODE_H = 56
  const CORE_GAP = CORE / 2 + 12
  const edgeGap = (ux: number, uy: number) => {
    const tx = Math.abs(ux) > 1e-6 ? NODE_W / 2 / Math.abs(ux) : Infinity
    const ty = Math.abs(uy) > 1e-6 ? NODE_H / 2 / Math.abs(uy) : Infinity
    return Math.min(tx, ty) + 12
  }

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <svg width={width} height={height} className="absolute inset-0" aria-hidden="true">
        <defs>
          <marker id={`ah-${uid}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={t.accentRgb} />
          </marker>
        </defs>
        {placed.map((n, i) => {
          const dx = n.x - cx
          const dy = n.y - cy
          const len = Math.hypot(dx, dy) || 1
          const ux = dx / len
          const uy = dy / len
          const gap = edgeGap(ux, uy)
          const from = { x: cx + ux * CORE_GAP, y: cy + uy * CORE_GAP }
          const to = { x: n.x - ux * gap, y: n.y - uy * gap }
          const [a, b] = arrows === 'in' ? [to, from] : [from, to]
          return (
            <motion.line
              key={n.label}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={t.accentRgb}
              strokeWidth={2}
              strokeDasharray="5 6"
              markerEnd={`url(#ah-${uid})`}
              initial={{ opacity: 0 }}
              animate={shown ? { opacity: 0.85 } : { opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.35 + i * 0.09 }}
            />
          )
        })}
      </svg>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`absolute flex flex-col items-center justify-center rounded-full text-center ${t.accentBg}`}
        // Centred with left/top arithmetic rather than translate(-50%,-50%):
        // framer owns `transform` while it animates `scale`, and would drop the
        // translate on the floor. Same reason the ring geometry below is
        // written as margins.
        style={{ left: cx - CORE / 2, top: cy - CORE / 2, width: CORE, height: CORE }}
      >
        <span
          className={`font-citrus uppercase leading-[0.95] ${t.accentText}`}
          style={{ fontSize: CORE > 175 ? 23 : CORE > 150 ? 20 : 17, maxWidth: CORE * 0.82 }}
        >
          {center.label}
        </span>
        {center.sub && (
          <span
            className={`font-gotham mt-2 text-[10px] leading-tight opacity-75 ${t.accentText}`}
            style={{ maxWidth: CORE * 0.8 }}
          >
            {center.sub}
          </span>
        )}
      </motion.div>

      {placed.map((n, i) => (
        <RadialLabel key={n.label} node={n} surface={s} index={i} shown={shown} pulse={pulse} />
      ))}
    </div>
  )
}

function RadialLabel({
  node,
  surface,
  index,
  shown,
  pulse,
}: {
  node: RadialNode & { x: number; y: number }
  surface: Surface
  index: number
  shown: boolean
  pulse: boolean
}) {
  const t = tone(surface)

  // Stepped, not glided: each keyframe is held before the next, so the room
  // sees discrete ticks rather than a smooth swell they might read as breathing.
  const pulseScale = node.emphasis
    ? [1, 1, 1.14, 1.14, 1.28, 1.28, 1.42, 1.42, 1]
    : [1, 1, 0.94, 0.94, 0.88, 0.88, 0.82, 0.82, 1]

  // Two elements, not one. The entrance and the pulse need different
  // transitions, and a single motion.div would apply the seven-second looping
  // one to the fade-in as well — leaving every label ghosted for most of the
  // time the slide is on screen.
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={shown ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.55, ease: EASE, delay: 0.2 + index * 0.07 }}
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: node.x, top: node.y }}
    >
      <motion.div
        initial={{ scale: 0.92 }}
        animate={shown ? { scale: pulse ? pulseScale : 1 } : { scale: 0.92 }}
        transition={
          pulse && shown
            ? { duration: 7, ease: 'linear', delay: 1.6, repeat: Infinity, repeatDelay: 1.8 }
            : { duration: 0.55, ease: EASE, delay: 0.2 + index * 0.07 }
        }
        className={`flex flex-col items-center justify-center px-5 py-3 text-center ${
          node.emphasis ? `${t.accentBg} ${t.accentText}` : `${t.cardStrong} ${t.text}`
        }`}
        style={{ minWidth: 148 }}
      >
        <span className="font-gotham font-black text-[13px] uppercase tracking-[0.1em] leading-tight">
          {node.label}
        </span>
        {node.sub && (
          <span
            className={`font-gotham mt-1 text-[11px] leading-tight ${
              node.emphasis ? `opacity-75 ${t.accentText}` : t.faint
            }`}
          >
            {node.sub}
          </span>
        )}
      </motion.div>
    </motion.div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  PIPELINE — a sequence of steps, left to right                            */
/* ────────────────────────────────────────────────────────────────────────── */

export interface PipelineStep {
  label: string
  sub?: string
}

interface PipelineProps {
  steps: PipelineStep[]
  surface?: Surface
  at?: number
  /** Number each step. Off for the plumbing flow, on for the section map. */
  numbered?: boolean
  /** Run the steps down a column instead of across. A vertical pipeline is
   *  what a narrow half-slide wants — the route reads as a descent, and the
   *  step labels get their own line instead of being squeezed to two words. */
  direction?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md'
  className?: string
}

/**
 * Steps joined by the brand's dotted travel line. Used for the four-step
 * question→answer pipeline that maps Part 1, and again for the physical route
 * a crawler takes through a site.
 */
export function Pipeline({
  steps,
  surface,
  at = 0,
  numbered = false,
  direction = 'horizontal',
  size = 'md',
  className = '',
}: PipelineProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const label = size === 'sm' ? 'text-[13px]' : 'text-[15px]'
  const vertical = direction === 'vertical'

  return (
    <div className={`flex ${vertical ? 'flex-col items-stretch' : 'items-stretch'} ${className}`}>
      {steps.map((step, i) => (
        <PipelineCell
          key={step.label}
          step={step}
          index={i}
          last={i === steps.length - 1}
          at={at}
          surface={s}
          numbered={numbered}
          vertical={vertical}
          labelSize={label}
          toneRef={t}
        />
      ))}
    </div>
  )
}

function PipelineCell({
  step,
  index,
  last,
  at,
  numbered,
  vertical,
  labelSize,
  toneRef: t,
}: {
  step: PipelineStep
  index: number
  last: boolean
  at: number
  surface: Surface
  numbered: boolean
  vertical: boolean
  labelSize: string
  toneRef: ReturnType<typeof tone>
}) {
  // Staggered by delay, not by build step. A pipeline is a map of the part,
  // not a reveal — the presenter should not have to click three times to
  // finish drawing a diagram they are only on screen with for fifteen seconds.
  const build = useBuildIn(at, { y: 0, duration: 0.45 })
  return (
    <motion.div
      {...build}
      transition={{ ...build.transition, delay: index * 0.1 }}
      className={vertical ? 'flex flex-col items-stretch' : 'flex flex-1 items-center'}
    >
      <div className={`${vertical ? '' : 'flex-1'} px-5 py-4 ${t.card}`}>
        {numbered && (
          <span className={`font-citrus block leading-none text-[26px] ${t.accent}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
        <span className={`font-gotham font-black block uppercase tracking-[0.08em] leading-tight ${labelSize} ${t.text} ${numbered ? 'mt-2' : ''}`}>
          {step.label}
        </span>
        {step.sub && <span className={`font-gotham mt-1.5 block text-[12px] leading-tight ${t.faint}`}>{step.sub}</span>}
      </div>
      {/* The dotted travel line, turned through ninety degrees. Note the axis
          swap has to happen in both the size and the repeat: a `repeat-x` rule
          on a 3px-wide strip draws exactly one dot. */}
      {!last && (
        <div
          className={`shrink-0 ${t.accent} ${vertical ? 'h-5 w-[3px] self-start ml-5' : 'h-[3px] w-8'}`}
          style={{
            backgroundImage: 'radial-gradient(circle, currentColor 1.5px, transparent 1.6px)',
            backgroundSize: vertical ? '3px 9px' : '9px 3px',
            backgroundRepeat: vertical ? 'repeat-y' : 'repeat-x',
          }}
        />
      )}
    </motion.div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  FAN-OUT — one prompt shattering into many searches                       */
/* ────────────────────────────────────────────────────────────────────────── */

export interface FanQuery {
  /** The search string, verbatim. */
  text: string
  /** What that search is reaching for — the caption under the rule. */
  hunts: string
  /** "Click 3" — the position in the real sequence, where order matters. */
  step?: string
}

interface FanOutProps {
  prompt: string
  promptCaption?: string
  /** Rows of query cards. Each row deals left to right, one build per card. */
  tiers: FanQuery[][]
  /** Fragments to pick out — `official site`, `site:` and the years. */
  highlight?: string[]
  surface?: Surface
  /** Build step the prompt appears on; cards follow one per click after it. */
  at?: number
  /** A trailing chip: "+11 more". Scale without clutter. */
  more?: string
  className?: string
}

/**
 * The signature diagram of the talk: one traveler sentence at the top, and the
 * spread of searches the model actually ran underneath it.
 *
 * Two things carry the argument and both are deliberate. The search strings are
 * monospace, because they are machine artefacts and setting them in the brand
 * face would quietly make them look like copy we wrote. And every card carries
 * a caption naming what it is *reaching for* — a ranking, a named publication, a
 * hard fact with a year on it, the official source — because the searches are
 * only interesting once you can see the intent behind each one.
 *
 * Cards deal one per click, in the order the model ran them.
 */
export function FanOut({
  prompt,
  promptCaption,
  tiers,
  highlight = [],
  surface,
  at = 0,
  more,
  className = '',
}: FanOutProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const promptBuild = useBuildIn(at)

  // Cards number continuously across tiers, so the deal order is the reading
  // order no matter how the rows are split.
  let n = at

  return (
    <div className={`flex flex-col gap-5 ${className}`}>
      <motion.div {...promptBuild} className="flex justify-center">
        <div className={`max-w-[860px] px-8 py-5 ${t.accentBg}`}>
          <p className={`font-gotham font-bold text-[21px] leading-[1.35] ${t.accentText}`}>“{prompt}”</p>
          {promptCaption && (
            <p
              className={`font-gotham mt-3 border-t pt-2.5 text-[11px] uppercase tracking-[0.14em] opacity-70 ${t.accentText}`}
              style={{ borderColor: 'currentColor' }}
            >
              {promptCaption}
            </p>
          )}
        </div>
      </motion.div>

      <FanArrows surface={s} at={at + 1} />

      {tiers.map((tier, ti) => (
        <div key={ti} className="flex gap-4">
          {tier.map(q => {
            n += 1
            return <FanCard key={q.text} query={q} highlight={highlight} surface={s} at={n} />
          })}
          {ti === tiers.length - 1 && more && <FanMore label={more} surface={s} at={n} />}
        </div>
      ))}
    </div>
  )
}

function FanArrows({ surface, at }: { surface: Surface; at: number }) {
  const t = tone(surface)
  const shown = useShown(at)
  return (
    <div className="flex justify-center gap-6" aria-hidden="true">
      {[0, 1, 2, 3, 4].map(i => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: -6 }}
          animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: EASE, delay: i * 0.06 }}
          className={`font-gotham text-[20px] leading-none ${t.accent}`}
        >
          ↓
        </motion.span>
      ))}
    </div>
  )
}

function FanCard({
  query,
  highlight,
  surface,
  at,
}: {
  query: FanQuery
  highlight: string[]
  surface: Surface
  at: number
}) {
  const t = tone(surface)
  const build = useBuildIn(at, { y: 18 })
  return (
    <motion.div {...build} className={`relative flex-1 px-4 pb-3.5 pt-5 ${t.card}`}>
      {query.step && (
        <span
          className={`absolute -top-2.5 left-3 px-2 py-0.5 font-gotham font-black text-[10px] uppercase tracking-[0.12em] ${t.accentBg} ${t.accentText}`}
        >
          {query.step}
        </span>
      )}
      <p className={`font-mono text-[12.5px] leading-[1.45] ${t.text}`}>
        {splitHighlight(query.text, highlight).map((part, i) =>
          part.hit ? (
            <span key={i} className={`font-medium ${t.accent}`}>
              {part.text}
            </span>
          ) : (
            <span key={i}>{part.text}</span>
          ),
        )}
      </p>
      <p className={`font-gotham mt-3 border-t pt-2 text-[10.5px] uppercase tracking-[0.1em] ${t.border} ${t.faint}`}>
        {query.hunts}
      </p>
    </motion.div>
  )
}

function FanMore({ label, surface, at }: { label: string; surface: Surface; at: number }) {
  const t = tone(surface)
  const build = useBuildIn(at, { y: 18 })
  return (
    <motion.div
      {...build}
      className={`flex w-[130px] shrink-0 items-center justify-center border-2 border-dashed px-3 text-center ${t.borderStrong}`}
    >
      <span className={`font-gotham font-black text-[13px] uppercase tracking-[0.1em] ${t.accent}`}>{label}</span>
    </motion.div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  RINGS — distance from your name                                          */
/* ────────────────────────────────────────────────────────────────────────── */

export interface RingBand {
  label: string
  /** A number or note that belongs to this band. */
  note?: string
}

interface RingsProps {
  core: { label: string; sub?: string }
  /** Inner band first. Each one is a step further from the destination's name. */
  bands: RingBand[]
  surface?: Surface
  size?: number
  at?: number
  className?: string
}

/**
 * Concentric bands around a destination's own name.
 *
 * The geometry is the claim: control is a radius. At the core the destination
 * is named and supplies a third of the evidence itself; three rings out it is
 * one of hundreds, blandly praised and barely present. Labels sit on the top of
 * each band so the ladder reads outward from the middle, and the bands draw
 * from the inside out so the audience watches the distance grow.
 */
export function Rings({ core, bands, surface, size = 520, at = 0, className = '' }: RingsProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const shown = useShown(at)
  // The core has to hold a destination name and a line of qualifying detail,
  // so it takes a third of the diameter rather than the quarter that would
  // look tidiest empty.
  const coreSize = size * 0.34

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {bands.map((band, i) => {
        // Inner band first, so index 0 is the smallest circle.
        const ratio = 0.52 + (i * 0.48) / Math.max(1, bands.length - 1)
        const d = size * ratio
        return (
          <motion.div
            key={band.label}
            initial={{ opacity: 0, scale: 0.86 }}
            animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.86 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.25 + i * 0.16 }}
            className={`absolute rounded-full border-2 ${i === bands.length - 1 ? 'border-dashed' : ''} ${t.borderStrong}`}
            style={{ width: d, height: d, left: (size - d) / 2, top: (size - d) / 2 }}
          />
        )
      })}

      {bands.map((band, i) => {
        const ratio = 0.52 + (i * 0.48) / Math.max(1, bands.length - 1)
        const d = size * ratio
        return (
          <motion.div
            key={`l-${band.label}`}
            initial={{ opacity: 0, y: 6 }}
            animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.45 + i * 0.16 }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 text-center ${t.card}`}
            style={{ left: size / 2, top: (size - d) / 2 }}
          >
            <span className={`font-gotham font-black text-[11px] uppercase tracking-[0.1em] ${t.text}`}>
              {band.label}
            </span>
            {band.note && <span className={`font-gotham ml-2 text-[11px] ${t.faint}`}>{band.note}</span>}
          </motion.div>
        )
      })}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`absolute flex flex-col items-center justify-center rounded-full text-center ${t.accentBg}`}
        style={{
          width: coreSize,
          height: coreSize,
          left: (size - coreSize) / 2,
          top: (size - coreSize) / 2,
        }}
      >
        <span
          className={`font-citrus uppercase leading-none ${t.accentText}`}
          style={{ fontSize: coreSize > 140 ? 22 : 17 }}
        >
          {core.label}
        </span>
        {core.sub && (
          <span
            className={`font-gotham mt-2 text-[10px] leading-[1.3] opacity-80 ${t.accentText}`}
            style={{ maxWidth: coreSize * 0.84 }}
          >
            {core.sub}
          </span>
        )}
      </motion.div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  BIG COMPARE — one number against another                                 */
/* ────────────────────────────────────────────────────────────────────────── */

interface BigCompareProps {
  before: { kicker: string; value: number; suffix?: string; decimals?: number; label: ReactNode }
  after: { kicker: string; value: number; suffix?: string; decimals?: number; label: ReactNode }
  /** The multiplier between them. It is the whole slide. */
  factor?: string
  surface?: Surface
  at?: number
  className?: string
}

/**
 * The headline of the session: 1.4% before they name you, 29.1% after.
 *
 * The before number is deliberately set in the faint tone and the after number
 * in the accent — the contrast is doing the work, and a matched pair of bright
 * numbers would flatten a 21× difference into a comparison of two facts.
 */
export function BigCompare({ before, after, factor, surface, at = 0, className = '' }: BigCompareProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const shownBefore = useShown(at)
  const shownAfter = useShown(at + 1)

  return (
    <div className={`flex items-center justify-center gap-10 ${className}`}>
      <CompareSide side={before} tone={t} shown={shownBefore} muted />
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={shownAfter ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
        className="flex shrink-0 flex-col items-center gap-4"
      >
        <span className={`font-citrus text-[54px] leading-none ${t.accent}`}>→</span>
        {factor && (
          <span
            className={`px-4 py-1.5 font-gotham font-black text-[16px] tracking-[0.1em] ${t.accentBg} ${t.accentText}`}
          >
            {factor}
          </span>
        )}
      </motion.div>
      <CompareSide side={after} tone={t} shown={shownAfter} />
    </div>
  )
}

function CompareSide({
  side,
  tone: t,
  shown,
  muted = false,
}: {
  side: BigCompareProps['before']
  tone: ReturnType<typeof tone>
  shown: boolean
  muted?: boolean
}) {
  const { display } = useCountUp(shown ? side.value : 0, { decimals: side.decimals ?? 1, duration: 1300, delay: 0.2 })
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="flex-1 text-center"
    >
      <p className={`font-gotham font-black text-[13px] uppercase tracking-[0.16em] ${t.faint}`}>{side.kicker}</p>
      <div className={`font-citrus leading-none text-[150px] mt-3 ${muted ? t.faint : t.accent}`}>
        {display}
        {side.suffix && <span className="text-[0.42em]">{side.suffix}</span>}
      </div>
      <p className={`font-gotham mx-auto mt-5 max-w-[380px] text-[17px] leading-[1.4] ${t.subtext}`}>{side.label}</p>
    </motion.div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  LOOP — a cycle that feeds itself                                         */
/* ────────────────────────────────────────────────────────────────────────── */

export interface LoopNode {
  label: string
  sub?: string
  /** The node the chain arrives at. Takes the accent fill. */
  emphasis?: boolean
}

interface LoopProps {
  nodes: LoopNode[]
  /** The sentence on the return arrow — why this is a loop and not a line. */
  feedback?: string
  surface?: Surface
  width?: number
  at?: number
  className?: string
}

/**
 * A left-to-right chain that curves back on itself.
 *
 * Used for the finding almost nobody has clocked: what the model already
 * believes decides which searches it runs, which decides who gets checked at
 * all, which decides the answer — and the answer becomes tomorrow's belief. A
 * straight chain would show causation; the return arc is what makes it a trap.
 */
export function Loop({ nodes, feedback, surface, width = 1360, at = 0, className = '' }: LoopProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const uid = useId().replace(/:/g, '')
  const shown = useShown(at)
  const ARC = 96

  return (
    <div className={`relative ${className}`} style={{ width }}>
      <div className="flex items-stretch">
        {nodes.map((node, i) => (
          <LoopCell key={node.label} node={node} index={i} last={i === nodes.length - 1} at={at} toneRef={t} />
        ))}
      </div>

      <svg width={width} height={ARC} className="mt-1 overflow-visible" aria-hidden="true">
        <defs>
          <marker id={`lh-${uid}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={t.accentRgb} />
          </marker>
        </defs>
        <motion.path
          d={`M ${width - 90} 0 C ${width - 90} ${ARC - 10}, 90 ${ARC - 10}, 90 4`}
          fill="none"
          stroke={t.accentRgb}
          strokeWidth={2}
          strokeDasharray="5 6"
          markerEnd={`url(#lh-${uid})`}
          initial={{ opacity: 0 }}
          animate={shown ? { opacity: 0.9 } : { opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
        />
      </svg>

      {feedback && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={shown ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 1.2 }}
          className="absolute -bottom-3 left-1/2 -translate-x-1/2"
        >
          <span
            className={`px-4 py-1.5 font-gotham font-black text-[12px] uppercase tracking-[0.14em] ${t.accentBg} ${t.accentText}`}
          >
            {feedback}
          </span>
        </motion.div>
      )}
    </div>
  )
}

function LoopCell({
  node,
  index,
  last,
  at,
  toneRef: t,
}: {
  node: LoopNode
  index: number
  last: boolean
  at: number
  toneRef: ReturnType<typeof tone>
}) {
  const build = useBuildIn(at, { y: 10 })
  return (
    <motion.div
      {...build}
      transition={{ ...build.transition, delay: index * 0.12 }}
      className="flex flex-1 items-center"
    >
      <div className={`flex-1 px-6 py-5 ${node.emphasis ? t.accentBg : t.card}`}>
        <span
          className={`font-gotham font-black block text-[14px] uppercase leading-tight tracking-[0.08em] ${
            node.emphasis ? t.accentText : t.text
          }`}
        >
          {node.label}
        </span>
        {node.sub && (
          <span
            className={`font-gotham mt-2 block text-[12.5px] leading-tight ${
              node.emphasis ? `opacity-75 ${t.accentText}` : t.faint
            }`}
          >
            {node.sub}
          </span>
        )}
      </div>
      {!last && <span className={`shrink-0 px-3 font-citrus text-[28px] leading-none ${t.accent}`}>→</span>}
    </motion.div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  STACK — inputs feeding one number                                        */
/* ────────────────────────────────────────────────────────────────────────── */

interface StackProps {
  /** The word the inputs add up to. */
  total: string
  kicker?: string
  note?: ReactNode
  /** Revealed one per click, in this order. */
  inputs: string[]
  surface?: Surface
  at?: number
  className?: string
}

/**
 * One word on the left, the things that make it up arriving one at a time on
 * the right. Each input slides in from the right and lands against a rail, so
 * the stack visibly accumulates rather than just appearing.
 */
export function Stack({ total, kicker, note, inputs, surface, at = 0, className = '' }: StackProps) {
  const s = useSurface(surface)
  const t = tone(s)
  return (
    <div className={`flex items-center gap-16 ${className}`}>
      <div className="flex-1">
        {kicker && (
          <p className={`font-gotham font-black text-[13px] uppercase tracking-[0.18em] ${t.accent}`}>{kicker}</p>
        )}
        <p className={`font-citrus uppercase leading-none text-[104px] mt-5 ${t.text}`}>{total}</p>
        {note && <p className={`font-gotham mt-7 max-w-[440px] text-[19px] leading-[1.4] ${t.subtext}`}>{note}</p>}
      </div>
      <div className={`flex flex-1 flex-col gap-3 border-l-2 pl-9 ${t.borderStrong}`}>
        {inputs.map((input, i) => (
          <StackItem key={input} label={input} at={at + i} toneRef={t} />
        ))}
      </div>
    </div>
  )
}

function StackItem({ label, at, toneRef: t }: { label: string; at: number; toneRef: ReturnType<typeof tone> }) {
  const shown = useShown(at)
  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      animate={shown ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`relative px-6 py-3.5 ${t.card}`}
    >
      <span className={`absolute -left-9 top-1/2 h-[2px] w-6 -translate-y-1/2 ${t.accentBg}`} />
      <span className={`font-gotham font-bold text-[16px] ${t.text}`}>{label}</span>
    </motion.div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  VERSUS — two modes of the same thing                                     */
/* ────────────────────────────────────────────────────────────────────────── */

export interface PersonaPanel {
  title: string
  /** The question that puts the model in this mode. */
  question: string
  points: ReactNode[]
}

interface VersusProps {
  left: PersonaPanel
  right: PersonaPanel
  surface?: Surface
  at?: number
  className?: string
}

/**
 * Two panels with an arrow between them — the same model in two modes.
 *
 * The right panel is the one that changes the audience's behaviour, so it takes
 * the accent border and the heavier weight: this is not a symmetrical
 * comparison, it is a transformation, and the design should say which way.
 */
export function Versus({ left, right, surface, at = 0, className = '' }: VersusProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const leftBuild = useBuildIn(at)
  const rightBuild = useBuildIn(at + 1)
  const arrowShown = useShown(at + 1)

  const panel = (p: PersonaPanel, emphasis: boolean) => (
    <>
      <h3 className={`font-citrus uppercase leading-none text-[36px] ${emphasis ? t.accent : t.text}`}>{p.title}</h3>
      <p className={`font-mono mt-3 text-[12.5px] leading-snug ${t.faint}`}>“{p.question}”</p>
      <ul className="mt-6 flex flex-col gap-3">
        {p.points.map((point, i) => (
          <li key={i} className={`relative border-t pt-3 pl-6 font-gotham text-[16px] leading-[1.4] ${t.border} ${t.subtext}`}>
            <span className={`absolute left-0 top-3 ${t.accent}`}>—</span>
            {point}
          </li>
        ))}
      </ul>
    </>
  )

  return (
    <div className={`flex items-stretch gap-8 ${className}`}>
      <motion.div {...leftBuild} className={`flex-1 px-8 py-7 ${t.card}`}>
        {panel(left, false)}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={arrowShown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="flex shrink-0 items-center"
      >
        <span className={`font-citrus text-[52px] leading-none ${t.accent}`}>→</span>
      </motion.div>
      <motion.div {...rightBuild} className={`flex-1 border-t-[5px] px-8 py-7 ${t.accentBorder} ${t.cardStrong}`}>
        {panel(right, true)}
      </motion.div>
    </div>
  )
}
