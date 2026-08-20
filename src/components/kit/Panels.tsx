import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE, useCountUp } from './motion'
import { tone, useSurface, type Surface } from './theme'
import { useBuildIn } from './build'

/* ══════════════════════════════════════════════════════════════════════════
   PANELS — the small parts that fill a column.

   The talk's content slides are almost all the same shape: a heading, then two
   columns, with evidence on one side and the reading of it on the other. These
   are the things that go in a column. Each takes a `surface` (or inherits it)
   and an optional `at` build step.

   Keeping them separate from the diagrams matters: a callout is a box with a
   sentence in it and should stay that cheap, while a diagram is an argument
   made spatially and is allowed to be expensive.
   ══════════════════════════════════════════════════════════════════════════ */

/* ── Callout ─────────────────────────────────────────────────────────────── */

interface CalloutProps {
  children: ReactNode
  /** A short heading inside the box, for a callout that is really a section. */
  title?: string
  /** Fill the height available and centre the text in it. */
  fill?: boolean
  surface?: Surface
  /** `invert` flips to the accent-on-dark treatment — the conclusion, not the
   *  evidence. One per slide at most, or it stops meaning anything. */
  variant?: 'plain' | 'invert' | 'quiet'
  /** Build step this appears on. */
  at?: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const CALLOUT_SIZE = {
  sm: 'text-[15px] leading-[1.45] px-5 py-4',
  md: 'text-[17px] leading-[1.45] px-6 py-5',
  lg: 'text-[21px] leading-[1.4] px-7 py-6',
} as const

/**
 * A boxed sentence. `plain` is evidence and sits in the flow; `invert` is the
 * conclusion drawn from it and stops the eye.
 */
export function Callout({
  children,
  title,
  fill = false,
  surface,
  variant = 'plain',
  at = 0,
  size = 'md',
  className = '',
}: CalloutProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const build = useBuildIn(at)

  const skin =
    variant === 'invert'
      ? `${t.invertBg} ${t.invertText}`
      : variant === 'quiet'
        ? `${t.card} ${t.subtext}`
        : `${t.card} border-l-[5px] ${t.accentBorder} ${t.text}`

  return (
    <motion.div
      {...build}
      className={`font-gotham ${CALLOUT_SIZE[size]} ${skin} ${
        fill ? 'flex h-full flex-col justify-center' : ''
      } ${className}`}
    >
      {title && (
        <p className={`font-citrus uppercase leading-none text-[26px] mb-3 ${variant === 'invert' ? t.invertText : t.accent}`}>
          {title}
        </p>
      )}
      {/* `fill` turns the box into a flex column, which makes every child of
          that column a flex item — so a sentence written as a fragment gets its
          <b> runs promoted to block-level and each one lands on its own line.
          Filling therefore has to wrap the content in a single element. Without
          the wrapper the bug only shows on callouts whose text is rich, which
          is why it survived: the two `fill` callouts on S09 are plain strings
          and look perfect. */}
      {fill ? <div>{children}</div> : children}
    </motion.div>
  )
}

/* ── Plain list ──────────────────────────────────────────────────────────── */

interface PlainListProps {
  items: ReactNode[]
  surface?: Surface
  title?: string
  /** Build step the whole list appears on. Items stagger by delay, not clicks. */
  at?: number
  /** Swap the em-dash marker for 01, 02, 03 — a list the room can count. */
  numbered?: boolean
  size?: 'sm' | 'md'
  className?: string
}

/** An em-dashed list on hairlines — the wireframe's workhorse list. */
export function PlainList({
  items,
  surface,
  title,
  at = 0,
  numbered = false,
  size = 'md',
  className = '',
}: PlainListProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const text = size === 'sm' ? 'text-[15px]' : 'text-[17px]'
  return (
    <div className={className}>
      {title && <PanelTitle surface={s}>{title}</PanelTitle>}
      <ul>
        {items.map((item, i) => (
          <Row key={i} at={at} surface={s} index={i} total={items.length} numbered={numbered}>
            <span className={`font-gotham ${text} leading-[1.45] ${t.subtext}`}>{item}</span>
          </Row>
        ))}
      </ul>
    </div>
  )
}

function Row({
  children,
  at,
  surface,
  index,
  total,
  numbered = false,
}: {
  children: ReactNode
  at: number
  surface: Surface
  index: number
  total: number
  numbered?: boolean
}) {
  const t = tone(surface)
  const build = useBuildIn(at, { y: 8, duration: 0.4 })
  return (
    <motion.li
      {...build}
      transition={{ ...build.transition, delay: index * 0.05 }}
      className={`relative border-b py-3.5 ${numbered ? 'pl-11' : 'pl-7'} ${t.border} ${index === total - 1 ? 'border-b-0' : ''}`}
    >
      {/* Numbers are zero-padded so 01 and 10 share a width and the text edge
          stays straight — the marker is positioned, not floated. */}
      {numbered ? (
        <span className={`font-citrus absolute left-0 top-3 text-[19px] leading-none ${t.accent}`}>
          {String(index + 1).padStart(2, '0')}
        </span>
      ) : (
        <span className={`absolute left-0 top-3.5 font-gotham ${t.accent}`}>—</span>
      )}
      {children}
    </motion.li>
  )
}

/* ── Panel title ─────────────────────────────────────────────────────────── */

export function PanelTitle({ children, surface }: { children: ReactNode; surface?: Surface }) {
  const t = tone(useSurface(surface))
  return (
    <h3 className={`font-gotham font-bold mb-4 text-[17px] leading-snug ${t.text}`}>{children}</h3>
  )
}

/* ── Data table ──────────────────────────────────────────────────────────── */

export type Cell = string | number

export interface TableRow {
  cells: Cell[]
  /** Pull this row out — the one the argument turns on. */
  highlight?: boolean
}

interface DataTableProps {
  columns: string[]
  rows: TableRow[]
  surface?: Surface
  /** Column indexes to right-align. Numbers should always be in here. */
  numeric?: number[]
  title?: string
  at?: number
  size?: 'sm' | 'md'
  className?: string
}

/**
 * A table of real numbers. Deliberately plain: a rule under the header, a
 * hairline between rows, and one weight of emphasis for the row that matters.
 */
export function DataTable({
  columns,
  rows,
  surface,
  numeric = [],
  title,
  at = 0,
  size = 'md',
  className = '',
}: DataTableProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const build = useBuildIn(at)
  const cell = size === 'sm' ? 'text-[14px] py-2.5' : 'text-[16px] py-3'

  return (
    <motion.div {...build} className={className}>
      {title && <PanelTitle surface={s}>{title}</PanelTitle>}
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th
                key={c + i}
                className={`border-b-2 pb-2.5 pr-4 font-gotham font-black text-[11px] uppercase tracking-[0.14em] ${
                  t.accentBorder
                } ${t.faint} ${numeric.includes(i) ? 'text-right pr-0' : 'text-left'}`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <motion.tr
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.15 + i * 0.05 }}
              className={`border-b ${t.border}`}
            >
              {r.cells.map((c, j) => (
                <td
                  key={j}
                  className={`font-gotham pr-4 ${cell} ${
                    numeric.includes(j) ? 'text-right pr-0 tabular-nums' : ''
                  } ${r.highlight ? `font-bold ${j === 0 || numeric.includes(j) ? t.accent : t.text}` : t.subtext}`}
                >
                  {c}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  )
}

/* ── Search lines ────────────────────────────────────────────────────────── */

interface SearchLinesProps {
  /** Verbatim search strings, exactly as the bot ran them. */
  lines: string[]
  /** Substrings to pick out in the accent — the part being pointed at. */
  highlight?: string[]
  surface?: Surface
  at?: number
  className?: string
}

/**
 * Bot searches, quoted verbatim in monospace.
 *
 * Monospace is the point: these are machine artefacts, not copy, and setting
 * them in the brand text face would quietly launder them into marketing.
 */
export function SearchLines({ lines, highlight = [], surface, at = 0, className = '' }: SearchLinesProps) {
  const s = useSurface(surface)
  const t = tone(s)
  return (
    <div className={`${t.card} px-6 py-5 ${className}`}>
      {lines.map((line, i) => (
        <SearchLine key={line} line={line} highlight={highlight} surface={s} at={at} index={i} />
      ))}
    </div>
  )
}

function SearchLine({
  line,
  highlight,
  surface,
  at,
  index,
}: {
  line: string
  highlight: string[]
  surface: Surface
  at: number
  index: number
}) {
  const t = tone(surface)
  const build = useBuildIn(at, { y: 6, duration: 0.35 })
  return (
    <motion.p
      {...build}
      transition={{ ...build.transition, delay: index * 0.08 }}
      className={`font-mono py-1.5 text-[15px] leading-[1.5] ${t.subtext}`}
    >
      <span className={`mr-3 ${t.faint}`}>&gt;</span>
      {splitHighlight(line, highlight).map((part, i) =>
        part.hit ? (
          <span key={i} className={`font-medium ${t.accent}`}>
            {part.text}
          </span>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </motion.p>
  )
}

/** Split a string around the terms to highlight, preserving order. */
export function splitHighlight(text: string, terms: string[]): { text: string; hit: boolean }[] {
  if (!terms.length) return [{ text, hit: false }]
  // Longest first, so "official site" wins over a bare "site".
  const escaped = [...terms]
    .sort((a, b) => b.length - a.length)
    .map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${escaped.join('|')})`, 'gi')
  return text
    .split(re)
    .filter(Boolean)
    .map(part => ({ text: part, hit: terms.some(t => t.toLowerCase() === part.toLowerCase()) }))
}

/* ── Sticker ─────────────────────────────────────────────────────────────── */

interface StickerProps {
  children: ReactNode
  surface?: Surface
  /** Nudge the tilt. Keep it small — this is a note, not a party. */
  rotate?: number
  className?: string
}

/**
 * The rotated note pinned to a slide — a question the speaker is holding open
 * rather than answering. Used on both section dividers so the same question
 * bookends measurement and strategy.
 */
export function Sticker({ children, surface, rotate = 2.5, className = '' }: StickerProps) {
  const s = useSurface(surface)
  const t = tone(s)
  return (
    <motion.div
      initial={{ opacity: 0, rotate: rotate + 6, scale: 0.94 }}
      animate={{ opacity: 1, rotate, scale: 1 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
      className={`max-w-[280px] px-5 py-3.5 text-center font-gotham font-black text-[14px] leading-snug ${t.accentBg} ${t.accentText} ${className}`}
      style={{ boxShadow: '6px 6px 0 rgb(0 0 0 / 0.14)' }}
    >
      {children}
    </motion.div>
  )
}

/* ── Big stat ────────────────────────────────────────────────────────────── */

interface BigStatProps {
  value: number | string
  prefix?: string
  suffix?: string
  decimals?: number
  label: ReactNode
  note?: ReactNode
  surface?: Surface
  at?: number
  className?: string
}

/**
 * One number at column scale — 10.6 searches, 36.3% of answers.
 *
 * Numeric values count up, which does real work here: several of these are
 * findings the room is meant to disbelieve for a second, and a number that
 * arrives rather than appears buys that second.
 */
export function BigStat({
  value,
  prefix,
  suffix,
  decimals,
  label,
  note,
  surface,
  at = 0,
  className = '',
}: BigStatProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const build = useBuildIn(at)
  const numeric = typeof value === 'number'
  const dp = decimals ?? (numeric && !Number.isInteger(value) ? 1 : 0)
  const { display } = useCountUp(numeric ? value : 0, { decimals: dp, duration: 1500, delay: 0.25 })

  return (
    <motion.div {...build} className={className}>
      <div className={`font-citrus uppercase leading-[0.92] text-[128px] ${t.accent}`}>
        {prefix}
        {numeric ? display : value}
        {suffix && <span className="text-[0.42em]">{suffix}</span>}
      </div>
      <p className={`font-gotham mt-5 max-w-[420px] text-[18px] leading-[1.4] ${t.subtext}`}>{label}</p>
      {note && <p className={`font-gotham mt-4 max-w-[420px] text-[14px] leading-[1.45] ${t.faint}`}>{note}</p>}
    </motion.div>
  )
}

/* ── Stat tiles ──────────────────────────────────────────────────────────── */

export interface Tile {
  /** The number, or a short phrase where the phrase *is* the point. */
  value: ReactNode
  label: string
  /** Renders `value` at label scale — for the three-mission tiles. */
  wordy?: boolean
  /**
   * A counter above the value — "01", "02", "03".
   *
   * Turns a row of tiles into a numbered set. Worth it when the three things
   * are a list the room should be able to count back, not just three examples.
   */
  num?: string
}

interface StatTilesProps {
  tiles: Tile[]
  surface?: Surface
  at?: number
  direction?: 'row' | 'column'
  className?: string
}

/** Bordered tiles — the wireframe's `.stat`. Two to five across. */
export function StatTiles({ tiles, surface, at = 0, direction = 'row', className = '' }: StatTilesProps) {
  const s = useSurface(surface)
  const t = tone(s)
  return (
    <div className={`flex gap-5 ${direction === 'column' ? 'flex-col' : ''} ${className}`}>
      {tiles.map((tile, i) => (
        <Tile key={tile.label} tile={tile} surface={s} at={at} index={i} tone={t} />
      ))}
    </div>
  )
}

function Tile({
  tile,
  surface,
  at,
  index,
  tone: t,
}: {
  tile: Tile
  surface: Surface
  at: number
  index: number
  tone: ReturnType<typeof tone>
}) {
  const build = useBuildIn(at)
  return (
    <motion.div
      {...build}
      transition={{ ...build.transition, delay: index * 0.08 }}
      className={`flex-1 border-t-[3px] pt-4 ${t.accentBorder}`}
      data-surface={surface}
    >
      {tile.num && (
        <div className={`font-citrus leading-none text-[46px] mb-3 ${t.accent}`}>{tile.num}</div>
      )}
      <div
        className={
          tile.wordy
            ? `font-citrus uppercase leading-none text-[26px] ${t.text}`
            : `font-citrus uppercase leading-none text-[52px] ${t.accent}`
        }
      >
        {tile.value}
      </div>
      <p className={`font-gotham mt-3 text-[14px] leading-[1.4] ${t.subtext}`}>{tile.label}</p>
    </motion.div>
  )
}
