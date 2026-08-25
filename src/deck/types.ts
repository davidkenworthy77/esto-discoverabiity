import type { ReactNode } from 'react'
import type { Panel } from './panels'
import type {
  Surface,
  Stat,
  FeatureCard,
  ProcessStep,
  Milestone,
  Idea,
  CalloutRow,
  ContentsItem,
  ComparisonRow,
  Person,
  PersonaPanel,
  Tile,
  BarDatum,
  ColumnDatum,
  Metric,
  AccordionItem,
  TabPanel,
  GridPhoto,
  Duotone,
} from '../components/kit'

/**
 * THE DECK IS DATA.
 *
 * A slide is an object naming a template and its content — never JSX laid out
 * by hand. `render.tsx` turns each one into the matching kit blocks, so the
 * brand applies itself and every slide of a given kind looks like every other.
 *
 * When the content brief arrives, the whole job is writing `content.tsx`. If a
 * slide needs a shape that is not here, add a kind (and the arm that renders
 * it) rather than inlining layout into the content file. `custom` exists for
 * genuine one-offs and should stay rare — every use of it is a slide that
 * cannot be restyled from the brand tokens alone.
 *
 * `title`, `subtitle` and friends take ReactNode so a phrase can be wrapped in
 * `<Hl>` to pick up the surface's accent colour. That is the only markup that
 * belongs in the content file.
 */

interface Base {
  /** Shown in the slide chrome and in the navigator. */
  section?: string
  surface?: Surface
  /** Hide the logo/number chrome on this slide. */
  chrome?: boolean
}

export type DeckSlide = Base &
  (
    | { kind: 'title'; title: ReactNode; subtitle?: ReactNode; meta?: string[]; photo?: string }
    | { kind: 'section'; index: number; title: ReactNode; subtitle?: ReactNode; photo?: string }
    | { kind: 'agenda'; eyebrow?: string; title?: ReactNode; items: ContentsItem[] }
    | {
        kind: 'statement'
        title: ReactNode
        /** A small line above the statement. The statement is still the slide. */
        eyebrow?: string
        subline?: ReactNode
        photo?: string
        curve?: boolean
      }
    | { kind: 'heading'; eyebrow?: string; title: ReactNode; subline?: ReactNode }
    | { kind: 'stats'; eyebrow?: string; title?: ReactNode; stats: Stat[]; footnote?: string }
    | { kind: 'cards'; eyebrow?: string; title?: ReactNode; cards: FeatureCard[]; columns?: 2 | 3 | 4 }
    | { kind: 'ideas'; eyebrow?: string; title?: ReactNode; ideas: Idea[] }
    | { kind: 'process'; eyebrow?: string; title?: ReactNode; steps: ProcessStep[]; marker?: 'pin' | 'number' }
    | { kind: 'timeline'; eyebrow?: string; title?: ReactNode; milestones: Milestone[] }
    | {
        kind: 'compare'
        eyebrow?: string
        title?: ReactNode
        columns: string[]
        rows: ComparisonRow[]
        highlight?: number
      }
    | { kind: 'callouts'; eyebrow?: string; title?: ReactNode; rows: CalloutRow[] }
    | { kind: 'quote'; quote: ReactNode; attribution?: string; role?: string }
    | {
        kind: 'bigNumber'
        value: number | string
        prefix?: string
        suffix?: string
        decimals?: number
        label: ReactNode
        source?: string
      }
    | {
        kind: 'split'
        photo?: string
        alt?: string
        media?: 'left' | 'right'
        duotone?: Duotone
        eyebrow?: string
        title: ReactNode
        body?: ReactNode
      }
    | { kind: 'photoGrid'; eyebrow?: string; title?: ReactNode; photos: GridPhoto[]; columns?: 2 | 3 | 4 }
    | {
        kind: 'chart'
        eyebrow?: string
        title?: ReactNode
        chart:
          | { type: 'bar'; data: BarDatum[]; suffix?: string }
          | { type: 'column'; data: ColumnDatum[]; suffix?: string }
          | { type: 'donut'; value: number; label?: string; caption?: string }
          | { type: 'metrics'; metrics: Metric[]; columns?: 2 | 3 | 4 }
        source?: string
      }
    | { kind: 'people'; eyebrow?: string; title?: ReactNode; people: Person[]; columns?: 2 | 3 | 4 | 5 }
    | { kind: 'accordion'; eyebrow?: string; title?: ReactNode; items: AccordionItem[] }
    | { kind: 'tabs'; eyebrow?: string; title?: ReactNode; panels: TabPanel[] }
    | {
        kind: 'closing'
        title?: ReactNode
        subline?: ReactNode
        contact?: string[]
        cta?: { label: string; href?: string }
        /** A code to scan on the right — LinkedIn, a link to the deck. */
        qr?: { src: string; caption?: string }
      }
    /* ── The shapes this talk is actually built from ───────────────── */
    | {
        /**
         * The workhorse. A heading, then evidence on one side and the reading
         * of it on the other — the shape most of the content slides share.
         */
        kind: 'twoCol'
        eyebrow?: string
        title?: ReactNode
        sub?: ReactNode
        left: Panel
        right: Panel
        /** Column weights. `[1, 0.6]` gives the evidence more room. */
        ratio?: [number, number]
        align?: 'top' | 'center' | 'stretch'
        footnote?: string
      }
    | {
        /** One panel filling the slide under a heading. */
        kind: 'oneCol'
        eyebrow?: string
        title?: ReactNode
        sub?: ReactNode
        body: Panel
        align?: 'top' | 'center' | 'stretch'
        footnote?: string
      }
    | {
        /** A section divider on flat colour, with room for a map of the part. */
        kind: 'part'
        /** "Part 1 of 3". */
        label: string
        title: ReactNode
        sub?: ReactNode
        /** The question the speaker is holding open, pinned top-right. */
        sticker?: string
        /** A pipeline, tiles or rings under the title — the part's own map. */
        foot?: Panel
        /** Placed to the right of the title rather than under it. */
        aside?: Panel
      }
    | {
        /** Two numbers and the distance between them. The session's headline. */
        kind: 'bigCompare'
        eyebrow?: string
        before: { kicker: string; value: number; suffix?: string; decimals?: number; label: ReactNode }
        after: { kicker: string; value: number; suffix?: string; decimals?: number; label: ReactNode }
        factor?: string
        callout?: ReactNode
        footnote?: string
      }
    | {
        /** The same thing in two modes, with an arrow between. */
        kind: 'versus'
        eyebrow?: string
        title: ReactNode
        sub?: ReactNode
        left: PersonaPanel
        right: PersonaPanel
        callout?: ReactNode
        footnote?: string
      }
    | {
        /** One word on the left; the things that make it up arriving on the right. */
        kind: 'stack'
        kicker?: string
        total: string
        note?: ReactNode
        inputs: string[]
      }
    | {
        /** The recap: numbers across the top, then the line they add up to. */
        kind: 'close'
        eyebrow?: string
        tiles: Tile[]
        quote: ReactNode
        /** Exact px, for a line that has to break where it is written. */
        quoteSize?: number
        callout?: ReactNode
      }
    | { kind: 'custom'; render: (n: number, section?: string) => ReactNode }
  )

export interface Deck {
  /** Browser tab and the navigator heading. */
  title: string
  /** Who is presenting, for the title slide's small print. */
  meta?: string[]
  slides: DeckSlide[]
}
