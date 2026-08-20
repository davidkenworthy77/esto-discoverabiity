import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { tone, useSurface, type Surface } from './theme'
import { useBuildIn } from './build'
import { PanelTitle } from './Panels'
import { ModelMark, type ModelMarkName } from './ModelMarks'

/* ── Model rates ─────────────────────────────────────────────────────────── */

export interface ModelRate {
  /** Which mark to draw. */
  mark: ModelMarkName
  /** The product, as the room would name it. */
  name: string
  /** The number, or the word standing in for one — "Every query". */
  rate: string
  /** What the number actually means, in a half-line. */
  note?: ReactNode
  /** Pull this row out — the one the argument turns on. */
  highlight?: boolean
}

interface ModelRatesProps {
  rows: ModelRate[]
  title?: string
  surface?: Surface
  at?: number
  className?: string
}

/**
 * One row per AI product: mark, name, how often it actually goes and looks.
 *
 * A table would have been the obvious block to reach for and it is the wrong
 * one — `Cell` is `string | number`, so a logo cannot go in a cell without
 * widening the type for every table in the deck. This stays a list of rows
 * that happen to align, which is all the comparison needs.
 *
 * The rate column is deliberately a string. Half these values are not numbers:
 * Perplexity retrieves on every query by construction, so "100%" would imply a
 * measurement where there is only an architecture.
 */
export function ModelRates({ rows, title, surface, at = 0, className = '' }: ModelRatesProps) {
  const s = useSurface(surface)
  return (
    <div className={className}>
      {title && <PanelTitle surface={s}>{title}</PanelTitle>}
      <ul>
        {rows.map((row, i) => (
          <RateRow key={row.name} row={row} index={i} last={i === rows.length - 1} at={at} surface={s} />
        ))}
      </ul>
    </div>
  )
}

function RateRow({
  row,
  index,
  last,
  at,
  surface,
}: {
  row: ModelRate
  index: number
  last: boolean
  at: number
  surface: Surface
}) {
  const t = tone(surface)
  const build = useBuildIn(at, { y: 8, duration: 0.4 })
  return (
    <motion.li
      {...build}
      transition={{ ...build.transition, delay: index * 0.06 }}
      className={`flex items-center gap-4 border-b py-3 ${t.border} ${last ? 'border-b-0' : ''}`}
    >
      <ModelMark name={row.mark} size={26} className={row.highlight ? t.accent : t.subtext} />
      <span className={`font-gotham font-bold w-[132px] shrink-0 text-[15px] leading-tight ${t.text}`}>
        {row.name}
      </span>
      <span
        className={`font-citrus shrink-0 text-[22px] leading-none ${row.highlight ? t.accent : t.text}`}
      >
        {row.rate}
      </span>
      {row.note && (
        <span className={`font-gotham flex-1 text-[13px] leading-tight ${t.faint}`}>{row.note}</span>
      )}
    </motion.li>
  )
}
