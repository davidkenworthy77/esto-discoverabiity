import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE, useCountUp } from './motion'
import { tone, type Surface } from './theme'
import { WayfinderPin, DottedRule } from './Brand'

/* ══════════════════════════════════════════════════════════════════════════
   CONTENT BLOCKS

   Data in, brand out. Every block takes a `surface` and reads its colours from
   theme.ts, so none of them can put coral on white or sky on coral by accident.

   Rounded corners carry the friendly, forward register; square corners the
   formal one (brand guide, p.10). Blocks that offer the choice take a
   `corners` prop and default to whichever the guide implies for that content.
   ══════════════════════════════════════════════════════════════════════════ */

/* ── Stat band ───────────────────────────────────────────────────────────── */

export interface Stat {
  /** The number itself. Numeric values count up on mount. */
  value: number | string
  /** "%", "K", "x" — anything that trails the number. */
  suffix?: string
  prefix?: string
  label: string
  decimals?: number
}

interface StatBandProps {
  stats: Stat[]
  surface?: Surface
  className?: string
}

/** Three to five numbers across the slide, each counting up as it appears. */
export function StatBand({ stats, surface = 'white', className = '' }: StatBandProps) {
  return (
    <div className={`grid gap-10 ${stats.length >= 4 ? 'grid-cols-4' : 'grid-cols-3'} ${className}`}>
      {stats.map((s, i) => (
        <StatCell key={s.label} stat={s} surface={surface} delay={0.15 + i * 0.12} />
      ))}
    </div>
  )
}

function StatCell({ stat, surface, delay }: { stat: Stat; surface: Surface; delay: number }) {
  const t = tone(surface)
  const numeric = typeof stat.value === 'number'
  const { display } = useCountUp(numeric ? (stat.value as number) : 0, {
    decimals: stat.decimals ?? 0,
    delay,
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      <div className={`font-citrus uppercase leading-none text-[92px] ${t.accent}`}>
        {stat.prefix}
        {numeric ? display : stat.value}
        {stat.suffix}
      </div>
      <DottedRule surface={surface} className="my-5 max-w-[180px]" />
      <p className={`font-gotham text-[17px] leading-[1.35] ${t.subtext}`}>{stat.label}</p>
    </motion.div>
  )
}

/* ── Feature cards ───────────────────────────────────────────────────────── */

export interface FeatureCard {
  title: string
  body: string
  /** Optional short label above the title. */
  kicker?: string
}

interface FeatureCardsProps {
  cards: FeatureCard[]
  surface?: Surface
  columns?: 2 | 3 | 4
  corners?: 'rounded' | 'square'
  className?: string
}

/** The workhorse: two to four ideas, each a headline and a sentence. */
export function FeatureCards({
  cards,
  surface = 'white',
  columns = 3,
  corners = 'rounded',
  className = '',
}: FeatureCardsProps) {
  const t = tone(surface)
  const cols = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' }[columns]
  const radius = corners === 'rounded' ? 'rounded-[28px]' : ''
  return (
    <div className={`grid gap-6 ${cols} ${className}`}>
      {cards.map((c, i) => (
        <motion.div
          key={c.title}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.1 }}
          className={`flex flex-col p-9 ${t.card} ${radius}`}
        >
          {c.kicker && (
            <span className={`font-gotham font-black text-[12px] uppercase tracking-[0.18em] ${t.accent} mb-4`}>
              {c.kicker}
            </span>
          )}
          <h3 className={`font-citrus uppercase leading-none text-[34px] ${t.text}`}>{c.title}</h3>
          <p className={`font-gotham mt-4 text-[17px] leading-[1.45] ${t.subtext}`}>{c.body}</p>
        </motion.div>
      ))}
    </div>
  )
}

/* ── Process steps ───────────────────────────────────────────────────────── */

export interface ProcessStep {
  title: string
  body?: string
}

interface ProcessStepsProps {
  steps: ProcessStep[]
  surface?: Surface
  /** `pin` uses the wayfinder marker; `number` uses a big numeral. */
  marker?: 'pin' | 'number'
  className?: string
}

/** A journey across the slide, joined by the brand's dotted travel line. */
export function ProcessSteps({ steps, surface = 'white', marker = 'pin', className = '' }: ProcessStepsProps) {
  const t = tone(surface)
  return (
    <div className={`relative ${className}`}>
      {/* the line the steps travel along */}
      <div className="absolute left-0 right-0 top-[26px]">
        <DottedRule surface={surface} />
      </div>

      <div className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE, delay: 0.2 + i * 0.13 }}
            className="pr-8"
          >
            <div className={`flex h-[54px] items-center ${t.bg}`}>
              {marker === 'pin' ? (
                <WayfinderPin surface={surface} size={34} />
              ) : (
                <span className={`font-citrus text-[54px] leading-none ${t.accent}`}>{i + 1}</span>
              )}
            </div>
            <h4 className={`font-citrus uppercase leading-none text-[28px] mt-4 ${t.text}`}>{s.title}</h4>
            {s.body && <p className={`font-gotham mt-3 text-[16px] leading-[1.45] ${t.subtext}`}>{s.body}</p>}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ── Milestone timeline ──────────────────────────────────────────────────── */

export interface Milestone {
  when: string
  title: string
  body?: string
}

interface MilestoneTimelineProps {
  milestones: Milestone[]
  surface?: Surface
  className?: string
}

/** A vertical run of dates — agendas, roadmaps, the run of show. */
export function MilestoneTimeline({ milestones, surface = 'white', className = '' }: MilestoneTimelineProps) {
  const t = tone(surface)
  return (
    <div className={`relative ${className}`}>
      <div className={`absolute bottom-3 left-[7px] top-3 w-[2px] ${t.track}`} />
      <div className="flex flex-col gap-8">
        {milestones.map((m, i) => (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.1 }}
            className="relative pl-12"
          >
            <span className={`absolute left-0 top-[6px] block h-4 w-4 rounded-full ${t.accentBg}`} />
            <span className={`font-gotham font-black text-[13px] uppercase tracking-[0.18em] ${t.accent}`}>
              {m.when}
            </span>
            <h4 className={`font-citrus uppercase leading-none text-[30px] mt-2 ${t.text}`}>{m.title}</h4>
            {m.body && <p className={`font-gotham mt-2 text-[17px] leading-[1.45] ${t.subtext}`}>{m.body}</p>}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ── Idea list ───────────────────────────────────────────────────────────── */

export interface Idea {
  title: string
  body: string
}

interface IdeaListProps {
  ideas: Idea[]
  surface?: Surface
  className?: string
}

/** Numbered ideas stacked down the slide, with the numeral doing the work. */
export function IdeaList({ ideas, surface = 'white', className = '' }: IdeaListProps) {
  const t = tone(surface)
  return (
    <div className={`flex flex-col ${className}`}>
      {ideas.map((idea, i) => (
        <motion.div
          key={idea.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.1 }}
          className={`flex items-start gap-8 border-t py-7 ${t.border} ${i === ideas.length - 1 ? 'border-b' : ''}`}
        >
          <span className={`font-citrus leading-none text-[58px] w-[86px] shrink-0 ${t.accent}`}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <div>
            <h4 className={`font-citrus uppercase leading-none text-[32px] ${t.text}`}>{idea.title}</h4>
            <p className={`font-gotham mt-3 text-[18px] leading-[1.45] max-w-[760px] ${t.subtext}`}>{idea.body}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

/* ── Callout rows ────────────────────────────────────────────────────────── */

export interface CalloutRow {
  label: string
  value: ReactNode
}

interface CalloutRowsProps {
  rows: CalloutRow[]
  surface?: Surface
  className?: string
}

/** Label on the left, answer on the right. Facts, logistics, what-you-get. */
export function CalloutRows({ rows, surface = 'white', className = '' }: CalloutRowsProps) {
  const t = tone(surface)
  return (
    <div className={className}>
      {rows.map((r, i) => (
        <motion.div
          key={r.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.12 + i * 0.08 }}
          className={`grid grid-cols-[260px_1fr] gap-10 border-t py-6 ${t.border} ${
            i === rows.length - 1 ? 'border-b' : ''
          }`}
        >
          <span className={`font-gotham font-black text-[13px] uppercase tracking-[0.18em] pt-1 ${t.accent}`}>
            {r.label}
          </span>
          <div className={`font-gotham text-[19px] leading-[1.45] ${t.text}`}>{r.value}</div>
        </motion.div>
      ))}
    </div>
  )
}

/* ── Contents list ───────────────────────────────────────────────────────── */

export interface ContentsItem {
  title: string
  note?: string
}

interface ContentsListProps {
  items: ContentsItem[]
  surface?: Surface
  columns?: 1 | 2
  className?: string
}

/** The agenda slide. Numbered, spacious, nothing else on the page. */
export function ContentsList({ items, surface = 'white', columns = 1, className = '' }: ContentsListProps) {
  const t = tone(surface)
  return (
    <div className={`grid gap-x-16 ${columns === 2 ? 'grid-cols-2' : 'grid-cols-1'} ${className}`}>
      {items.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.12 + i * 0.07 }}
          className={`flex items-center gap-7 border-b py-6 ${t.border}`}
        >
          <span className={`font-citrus leading-none text-[34px] w-[62px] shrink-0 ${t.accent}`}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className={`font-citrus uppercase leading-none text-[38px] flex-1 ${t.text}`}>{item.title}</span>
          {item.note && (
            <span className={`font-gotham font-bold text-[15px] tracking-[0.06em] ${t.faint}`}>{item.note}</span>
          )}
        </motion.div>
      ))}
    </div>
  )
}

/* ── Comparison table ────────────────────────────────────────────────────── */

export type CellValue = string | number | boolean

export interface ComparisonRow {
  label: string
  cells: CellValue[]
}

interface ComparisonTableProps {
  columns: string[]
  rows: ComparisonRow[]
  surface?: Surface
  /** Index of the column to emphasise — usually ours. */
  highlight?: number
  className?: string
}

/** Us against the alternatives, or before against after. */
export function ComparisonTable({
  columns,
  rows,
  surface = 'white',
  highlight,
  className = '',
}: ComparisonTableProps) {
  const t = tone(surface)
  const grid = { gridTemplateColumns: `minmax(0, 1.4fr) repeat(${columns.length}, minmax(0, 1fr))` }

  const cell = (v: CellValue) => {
    if (typeof v === 'boolean') {
      return v ? (
        <span className={`font-citrus text-[26px] leading-none ${t.accent}`}>✓</span>
      ) : (
        <span className={`font-citrus text-[26px] leading-none ${t.faint}`}>—</span>
      )
    }
    return <span className={`font-gotham text-[17px] ${t.text}`}>{v}</span>
  }

  return (
    <div className={className}>
      <div className={`grid items-end gap-6 border-b-[3px] pb-4 ${t.accentBorder}`} style={grid}>
        <span />
        {columns.map((c, i) => (
          <span
            key={c}
            className={`font-gotham font-black text-[13px] uppercase tracking-[0.16em] ${
              i === highlight ? t.accent : t.faint
            }`}
          >
            {c}
          </span>
        ))}
      </div>
      {rows.map((r, i) => (
        <motion.div
          key={r.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.06 }}
          className={`grid items-center gap-6 border-b py-5 ${t.border}`}
          style={grid}
        >
          <span className={`font-gotham font-bold text-[18px] ${t.text}`}>{r.label}</span>
          {r.cells.map((c, j) => (
            <div key={j} className={j === highlight ? 'font-bold' : ''}>
              {cell(c)}
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  )
}

/* ── Pull quote ──────────────────────────────────────────────────────────── */

interface PullQuoteProps {
  quote: ReactNode
  attribution?: string
  role?: string
  surface?: Surface
  className?: string
}

/** Someone else's words, given the room they need. */
export function PullQuote({ quote, attribution, role, surface = 'white', className = '' }: PullQuoteProps) {
  const t = tone(surface)
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
      className={className}
    >
      <blockquote className={`font-citrus uppercase leading-none text-[62px] max-w-[1100px] ${t.text}`}>
        “{quote}”
      </blockquote>
      {attribution && (
        <figcaption className="mt-9">
          <DottedRule surface={surface} className="mb-5 max-w-[220px]" />
          <span className={`font-gotham font-black text-[15px] uppercase tracking-[0.16em] ${t.accent}`}>
            {attribution}
          </span>
          {role && <span className={`font-gotham block mt-1 text-[16px] ${t.faint}`}>{role}</span>}
        </figcaption>
      )}
    </motion.figure>
  )
}

/* ── Big number ──────────────────────────────────────────────────────────── */

interface BigNumberProps {
  value: number | string
  suffix?: string
  prefix?: string
  decimals?: number
  label: ReactNode
  source?: string
  surface?: Surface
  className?: string
}

/** One number, slide-sized. For the fact the room should leave remembering. */
export function BigNumber({
  value,
  suffix,
  prefix,
  decimals = 0,
  label,
  source,
  surface = 'white',
  className = '',
}: BigNumberProps) {
  const t = tone(surface)
  const numeric = typeof value === 'number'
  const { display } = useCountUp(numeric ? (value as number) : 0, { decimals, delay: 0.2, duration: 1600 })
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={className}
    >
      <div className={`font-citrus uppercase leading-none text-[230px] ${t.accent}`}>
        {prefix}
        {numeric ? display : value}
        {suffix}
      </div>
      <div className={`font-citrus uppercase leading-none text-[46px] mt-6 max-w-[900px] ${t.text}`}>{label}</div>
      {source && <p className={`font-gotham mt-6 text-[14px] ${t.faint}`}>{source}</p>}
    </motion.div>
  )
}
