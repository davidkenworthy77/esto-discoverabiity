/**
 * THE ESTO 2026 KIT
 *
 * Data-driven blocks in the ESTO brand system. Every block takes a `surface`
 * prop and reads its colours from `theme.ts`, so a slide changes colourway with
 * one word and can never land on an illegal pairing.
 *
 * Palette: Sky Blue #00AEEF · Capitol Blue #3256A6 · UST Dark Blue #003055 ·
 * Coral #E64A34 · Liberty Red #C02A22 · White.
 * Type: Citrus Gothic Solid (headlines, UPPERCASE, under six words) + Gotham.
 *
 * Browse every block live at /kit.
 */

/* ── Foundation ─────────────────────────────────────────────── */
export { EASE, riseIn, fadeIn, drawIn, useCountUp } from './motion'
export { tone, isDark, useSurface, SurfaceContext, SURFACES, DARK_SURFACES, type Surface, type Tone } from './theme'
export { Reveal } from './Reveal'

/* ── Brand marks ────────────────────────────────────────────── */
export { EstoLogo, logoVariantFor, WayfinderPin, DottedRule, IdeasThatTravel, type LogoVariant } from './Brand'

/* ── Type ───────────────────────────────────────────────────── */
export { Eyebrow, Headline, Hl, Subline, SectionHeading } from './Type'

/* ── Buttons ────────────────────────────────────────────────── */
export { Button, type ButtonVariant } from './Button'

/* ── Imagery ────────────────────────────────────────────────── */
export {
  Photo,
  PhotoPlaceholder,
  ArcFrame,
  Overlay,
  FullBleedStatement,
  PhotoGrid,
  SplitMedia,
  type Duotone,
  type GridPhoto,
} from './Media'

/* ── Content blocks ─────────────────────────────────────────── */
export {
  StatBand,
  FeatureCards,
  ProcessSteps,
  MilestoneTimeline,
  IdeaList,
  CalloutRows,
  ContentsList,
  ComparisonTable,
  PullQuote,
  BigNumber,
  type Stat,
  type FeatureCard,
  type ProcessStep,
  type Milestone,
  type Idea,
  type CalloutRow,
  type ContentsItem,
  type ComparisonRow,
  type CellValue,
} from './Blocks'

/* ── Model marks — the AI products, monochrome ──────────────── */
export { ModelMark, type ModelMarkName } from './ModelMarks'
export { ModelRates, type ModelRate } from './ModelRates'

/* ── People ─────────────────────────────────────────────────── */
export { SpeakerCard, SpeakerGrid, Presenter, type Person } from './People'

/* ── Charts ─────────────────────────────────────────────────── */
/* CSS boxes and one SVG ring, so every colour stays a brand token. */
export {
  BarChart,
  ColumnChart,
  Donut,
  MetricCards,
  type BarDatum,
  type ColumnDatum,
  type Metric,
} from './Charts'

/* ── Builds — click-through reveals inside a slide ──────────── */
export { BuildContext, useBuild, useShown, useBuildIn } from './build'

/* ── Panels — what goes in a column ─────────────────────────── */
export {
  Callout,
  PlainList,
  PanelTitle,
  DataTable,
  SearchLines,
  splitHighlight,
  Sticker,
  StatTiles,
  BigStat,
  type Cell,
  type TableRow,
  type Tile,
} from './Panels'

/* ── Diagrams — arguments made spatially ────────────────────── */
export {
  Radial,
  Pipeline,
  FanOut,
  Rings,
  BigCompare,
  Loop,
  Stack,
  Versus,
  type RadialNode,
  type PipelineStep,
  type FanQuery,
  type RingBand,
  type LoopNode,
  type PersonaPanel,
} from './Diagrams'

/* ── Interactive ────────────────────────────────────────────── */
export { Accordion, Tabs, type AccordionItem, type TabPanel } from './Interactive'
