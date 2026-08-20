import { motion } from 'framer-motion'
import { EASE } from './motion'
import { tone, type Surface } from './theme'

/* ══════════════════════════════════════════════════════════════════════════
   CHARTS

   Built from CSS boxes and one SVG circle rather than a charting library, for
   two reasons: every colour stays a Tailwind brand token (so nothing can drift
   off-palette), and the marks animate with the same easing as everything else.

   The emphasis rule: one series is the subject and takes the accent; the rest
   are context and take the neutral `trackFill`. A chart where every bar is a
   different bright colour is a chart with no point.
   ══════════════════════════════════════════════════════════════════════════ */

export interface BarDatum {
  label: string
  value: number
  /** The bar that carries the argument. Exactly one per chart, usually. */
  emphasis?: boolean
  /** Overrides the printed value, e.g. "1.2M". */
  display?: string
}

interface BarChartProps {
  data: BarDatum[]
  surface?: Surface
  /** Defaults to the largest value. */
  max?: number
  suffix?: string
  className?: string
}

/** Horizontal bars — the default when the labels are words, not dates. */
export function BarChart({ data, surface = 'white', max, suffix = '', className = '' }: BarChartProps) {
  const t = tone(surface)
  const ceiling = max ?? Math.max(...data.map(d => d.value))
  return (
    <div className={`flex flex-col gap-5 ${className}`}>
      {data.map((d, i) => (
        <div key={d.label} className="grid grid-cols-[260px_1fr_120px] items-center gap-6">
          <span className={`font-gotham text-[17px] ${d.emphasis ? `font-bold ${t.text}` : t.subtext}`}>
            {d.label}
          </span>
          <div className={`h-8 w-full ${t.track}`}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(d.value / ceiling) * 100}%` }}
              transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.09 }}
              className={`h-full ${d.emphasis ? t.accentBg : t.trackFill}`}
            />
          </div>
          <span className={`font-citrus text-[28px] leading-none text-right ${d.emphasis ? t.accent : t.faint}`}>
            {d.display ?? d.value}
            {suffix}
          </span>
        </div>
      ))}
    </div>
  )
}

export interface ColumnDatum {
  label: string
  value: number
  emphasis?: boolean
  display?: string
}

interface ColumnChartProps {
  data: ColumnDatum[]
  surface?: Surface
  max?: number
  suffix?: string
  /** Plot height in px. */
  height?: number
  className?: string
}

/** Vertical columns — for a run of periods, where left-to-right means time. */
export function ColumnChart({ data, surface = 'white', max, suffix = '', height = 320, className = '' }: ColumnChartProps) {
  const t = tone(surface)
  const ceiling = max ?? Math.max(...data.map(d => d.value))
  // Bars are sized in pixels, not percentages. A percentage would resolve
  // against the column cell, whose height depends on its own content — the
  // circular definition collapses every bar to zero.
  const VALUE_ROW = 46
  const plot = height - VALUE_ROW

  return (
    <div className={className}>
      <div className="flex items-stretch gap-5" style={{ height }}>
        {data.map((d, i) => (
          <div key={d.label} className="flex flex-1 flex-col items-center justify-end gap-3">
            <span className={`font-citrus text-[26px] leading-none ${d.emphasis ? t.accent : t.faint}`}>
              {d.display ?? d.value}
              {suffix}
            </span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: (d.value / ceiling) * plot }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.08 }}
              className={`w-full ${d.emphasis ? t.accentBg : t.trackFill}`}
            />
          </div>
        ))}
      </div>
      <div className={`mt-4 flex gap-5 border-t pt-4 ${t.border}`}>
        {data.map(d => (
          <span
            key={d.label}
            className={`flex-1 text-center font-gotham text-[15px] ${d.emphasis ? `font-bold ${t.text}` : t.faint}`}
          >
            {d.label}
          </span>
        ))}
      </div>
    </div>
  )
}

interface DonutProps {
  /** 0–100. */
  value: number
  label?: string
  caption?: string
  surface?: Surface
  size?: number
  className?: string
}

/** A single share, shown as a ring. One number per donut — never a pie of six. */
export function Donut({ value, label, caption, surface = 'white', size = 260, className = '' }: DonutProps) {
  const t = tone(surface)
  const r = size / 2 - 18
  const c = 2 * Math.PI * r
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={t.faintRgb} strokeWidth="18" />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={t.accentRgb}
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c * (1 - value / 100) }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-citrus leading-none text-[62px] ${t.accent}`}>{value}%</span>
          {label && <span className={`font-gotham mt-1 text-[14px] uppercase tracking-[0.16em] ${t.faint}`}>{label}</span>}
        </div>
      </div>
      {caption && <p className={`font-gotham mt-5 max-w-[280px] text-[16px] leading-snug ${t.subtext}`}>{caption}</p>}
    </div>
  )
}

export interface Metric {
  value: string
  label: string
  note?: string
}

interface MetricCardsProps {
  metrics: Metric[]
  surface?: Surface
  columns?: 2 | 3 | 4
  corners?: 'rounded' | 'square'
  className?: string
}

/** Numbers that belong together but do not share a scale. */
export function MetricCards({
  metrics,
  surface = 'white',
  columns = 3,
  corners = 'rounded',
  className = '',
}: MetricCardsProps) {
  const t = tone(surface)
  const cols = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' }[columns]
  const radius = corners === 'rounded' ? 'rounded-[28px]' : ''
  return (
    <div className={`grid gap-6 ${cols} ${className}`}>
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.15 + i * 0.1 }}
          className={`p-8 ${t.card} ${radius}`}
        >
          <div className={`font-citrus uppercase leading-none text-[64px] ${t.accent}`}>{m.value}</div>
          <p className={`font-gotham font-bold mt-4 text-[18px] leading-snug ${t.text}`}>{m.label}</p>
          {m.note && <p className={`font-gotham mt-2 text-[15px] leading-snug ${t.faint}`}>{m.note}</p>}
        </motion.div>
      ))}
    </div>
  )
}
