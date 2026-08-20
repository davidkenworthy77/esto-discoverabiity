import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  BarChart,
  Callout,
  DataTable,
  FanOut,
  Loop,
  ModelRates,
  PanelTitle,
  Photo,
  Pipeline,
  PlainList,
  Radial,
  Rings,
  SearchLines,
  StatTiles,
  FeatureCards,
  BigStat,
  Eyebrow,
  Headline,
  Subline,
  tone,
  useBuildIn,
  type BarDatum,
  type Duotone,
  type FanQuery,
  type FeatureCard,
  type LoopNode,
  type ModelRate,
  type PipelineStep,
  type RadialNode,
  type RingBand,
  type Surface,
  type TableRow,
  type Tile,
} from '../components/kit'

/**
 * PANELS — what goes in a column.
 *
 * Almost every content slide in this talk is the same shape: a heading, then
 * evidence on one side and the reading of it on the other. Rather than a slide
 * kind per combination — bars-and-callouts, table-and-stats, diagram-and-list —
 * there is one `twoCol` kind and a vocabulary of panels that can sit in either
 * column.
 *
 * `at` is the build step a panel appears on. It defaults to 0 (visible when the
 * slide arrives); give the right-hand panel `at: 1` and the slide holds its
 * evidence for a beat before the conclusion lands. `render.tsx` reads the
 * highest `at` in a slide to know how many clicks that slide owns, so the
 * presenter's click count can never drift from what is on screen.
 */
export type Panel =
  | { kind: 'bars'; title?: string; data: BarDatum[]; suffix?: string; note?: ReactNode; at?: number }
  | {
      kind: 'table'
      title?: string
      columns: string[]
      rows: TableRow[]
      numeric?: number[]
      size?: 'sm' | 'md'
      note?: ReactNode
      at?: number
    }
  | {
      kind: 'callouts'
      /** Make every callout fill the height it is given rather than hug its text. */
      fill?: boolean
      items: {
        /** A short heading inside the box, for a callout that is a section. */
        title?: string
        text: ReactNode
        variant?: 'plain' | 'invert' | 'quiet'
        size?: 'sm' | 'md' | 'lg'
        /** Overrides the panel's own build step, for a stack that lands in parts. */
        at?: number
      }[]
      at?: number
    }
  | { kind: 'tiles'; tiles: Tile[]; direction?: 'row' | 'column'; at?: number }
  | { kind: 'list'; title?: string; items: ReactNode[]; numbered?: boolean; size?: 'sm' | 'md'; at?: number }
  | {
      kind: 'bigStat'
      value: number | string
      prefix?: string
      suffix?: string
      decimals?: number
      label: ReactNode
      note?: ReactNode
      at?: number
    }
  | { kind: 'searches'; lines: string[]; highlight?: string[]; at?: number }
  | {
      kind: 'radial'
      center: { label: ReactNode; sub?: string }
      nodes: RadialNode[]
      arrows?: 'out' | 'in'
      pulse?: boolean
      coreSize?: number
      width?: number
      height?: number
      at?: number
    }
  | { kind: 'rings'; core: { label: string; sub?: string }; bands: RingBand[]; size?: number; at?: number }
  | { kind: 'loop'; nodes: LoopNode[]; feedback?: string; width?: number; at?: number }
  | {
      kind: 'pipeline'
      steps: PipelineStep[]
      numbered?: boolean
      direction?: 'horizontal' | 'vertical'
      size?: 'sm' | 'md'
      at?: number
    }
  | { kind: 'modelRates'; title?: string; rows: ModelRate[]; at?: number }
  | { kind: 'cards'; cards: FeatureCard[]; columns?: 2 | 3 | 4; at?: number }
  /** A picture filling its column. `height` is in canvas px — a column has no
   *  intrinsic height, so without it the image collapses to nothing. */
  | { kind: 'photo'; src?: string; alt?: string; duotone?: Duotone; height?: number; corners?: 'rounded' | 'square' }
  | {
      kind: 'fanOut'
      prompt: string
      promptCaption?: string
      tiers: FanQuery[][]
      highlight?: string[]
      more?: string
      at?: number
    }
  /** A heading inside a column, for slides whose title belongs to one side. */
  | { kind: 'heading'; eyebrow?: string; title: ReactNode; sub?: ReactNode; size?: 'lg' | 'md' | 'sm'; at?: number }
  /** A line given the full inverted bar. One per slide, for a claim. */
  | { kind: 'banner'; text: string; at?: number }
  /** Empty height, in canvas px. For holding a rhythm when something is cut. */
  /**
   * Empty space. `height` holds a fixed gap in canvas px — for keeping a rhythm
   * when something is cut. `grow` absorbs whatever slack is left, which is how
   * you push the panel after it to the bottom of the slide.
   */
  | { kind: 'spacer'; height?: number; grow?: boolean }
  /** Several panels stacked in one column. The commonest right-hand shape. */
  | { kind: 'group'; items: Panel[]; gap?: 'sm' | 'md' | 'lg'; center?: boolean }
  /** Several panels side by side, for a column that splits again. */
  | {
      kind: 'row'
      items: Panel[]
      ratio?: number[]
      gap?: 'sm' | 'md' | 'lg'
      align?: 'top' | 'stretch'
      /** Canvas px. Gives cards room to breathe when the copy is short. */
      minHeight?: number
    }

/**
 * The highest build step anywhere in a panel — how many clicks it owns.
 *
 * Only `fanOut` adds steps of its own, because dealing the cards one at a time
 * *is* that slide. Everything else stagers internally with animation delays:
 * a component that invented its own build steps would need this function to
 * know about it, and the one that did (the pipeline) silently stranded three of
 * its four boxes off the end of a slide that reported zero clicks.
 */
export function panelBuilds(panel: Panel | undefined): number {
  if (!panel) return 0
  if (panel.kind === 'group' || panel.kind === 'row') return Math.max(0, ...panel.items.map(panelBuilds))
  if (panel.kind === 'fanOut') {
    const cards = panel.tiers.reduce((n, tier) => n + tier.length, 0)
    return (panel.at ?? 0) + cards
  }
  if (panel.kind === 'callouts') return Math.max(panel.at ?? 0, ...panel.items.map(i => i.at ?? 0))
  // `photo` is the one panel with nothing to build.
  return 'at' in panel ? (panel.at ?? 0) : 0
}

const GAP = { sm: 'gap-3', md: 'gap-5', lg: 'gap-7' } as const

/**
 * A panel that has not been clicked to yet, held at opacity 0.
 *
 * Only wraps when a build is actually requested. Several panels stagger their
 * own children off `at` as well; gating twice against the same step is
 * harmless, and it means a new panel kind respects `at` without having to
 * remember to implement it — which is exactly how the bar chart quietly
 * ignored its build step and appeared a beat early.
 */
function PanelGate({ at, children }: { at: number; children: ReactNode }) {
  const build = useBuildIn(at)
  return (
    <motion.div {...build} className="flex w-full">
      {children}
    </motion.div>
  )
}

export function renderPanel(panel: Panel, surface: Surface): ReactNode {
  const at = 'at' in panel ? (panel.at ?? 0) : 0
  if (at > 0) return <PanelGate at={at}>{renderPanelBody(panel, surface)}</PanelGate>
  return renderPanelBody(panel, surface)
}

function renderPanelBody(panel: Panel, surface: Surface): ReactNode {
  switch (panel.kind) {
    case 'bars':
      return (
        <div className="w-full">
          {panel.title && <PanelTitle surface={surface}>{panel.title}</PanelTitle>}
          <BarChart data={panel.data} suffix={panel.suffix} surface={surface} />
          {panel.note && <Note surface={surface}>{panel.note}</Note>}
        </div>
      )

    case 'table':
      return (
        <div className="w-full">
          <DataTable
            columns={panel.columns}
            rows={panel.rows}
            numeric={panel.numeric}
            title={panel.title}
            size={panel.size}
            surface={surface}
            at={panel.at}
          />
          {panel.note && <Note surface={surface}>{panel.note}</Note>}
        </div>
      )

    case 'callouts':
      return (
        <div className={`flex w-full flex-col gap-4 ${panel.fill ? 'h-full' : ''}`}>
          {panel.items.map((item, i) => (
            <Callout
              key={i}
              surface={surface}
              fill={panel.fill}
              title={item.title}
              variant={item.variant}
              size={item.size}
              at={item.at ?? panel.at ?? 0}
            >
              {item.text}
            </Callout>
          ))}
        </div>
      )

    case 'tiles':
      return (
        <StatTiles
          tiles={panel.tiles}
          direction={panel.direction}
          surface={surface}
          at={panel.at}
          className="w-full"
        />
      )

    case 'list':
      return (
        <PlainList
          items={panel.items}
          title={panel.title}
          numbered={panel.numbered}
          size={panel.size}
          surface={surface}
          at={panel.at}
          className="w-full"
        />
      )

    case 'bigStat':
      return (
        <BigStat
          value={panel.value}
          prefix={panel.prefix}
          suffix={panel.suffix}
          decimals={panel.decimals}
          label={panel.label}
          note={panel.note}
          surface={surface}
          at={panel.at}
        />
      )

    case 'searches':
      return (
        <SearchLines
          lines={panel.lines}
          highlight={panel.highlight}
          surface={surface}
          at={panel.at}
          className="w-full"
        />
      )

    case 'radial':
      return (
        <Radial
          center={panel.center}
          nodes={panel.nodes}
          arrows={panel.arrows}
          pulse={panel.pulse}
          coreSize={panel.coreSize}
          width={panel.width}
          height={panel.height}
          surface={surface}
          at={panel.at}
          className="mx-auto"
        />
      )

    case 'rings':
      return (
        <Rings
          core={panel.core}
          bands={panel.bands}
          size={panel.size}
          surface={surface}
          at={panel.at}
          className="mx-auto"
        />
      )

    case 'loop':
      return (
        <Loop
          nodes={panel.nodes}
          feedback={panel.feedback}
          width={panel.width}
          surface={surface}
          at={panel.at}
        />
      )

    case 'pipeline':
      return (
        <Pipeline
          steps={panel.steps}
          numbered={panel.numbered}
          direction={panel.direction}
          size={panel.size}
          surface={surface}
          at={panel.at}
          className="w-full"
        />
      )

    case 'modelRates':
      return (
        <ModelRates
          rows={panel.rows}
          title={panel.title}
          surface={surface}
          at={panel.at}
          className="w-full"
        />
      )

    case 'cards':
      return (
        <FeatureCards cards={panel.cards} columns={panel.columns} surface={surface} className="w-full" />
      )

    case 'photo':
      return (
        <Photo
          src={panel.src}
          alt={panel.alt}
          duotone={panel.duotone}
          className={`w-full ${panel.corners === 'rounded' ? 'rounded-[32px]' : ''}`}
          style={{ height: panel.height ?? 520 }}
        />
      )

    case 'fanOut':
      return (
        <FanOut
          prompt={panel.prompt}
          promptCaption={panel.promptCaption}
          tiers={panel.tiers}
          highlight={panel.highlight}
          more={panel.more}
          surface={surface}
          at={panel.at}
          className="w-full"
        />
      )

    case 'heading':
      return (
        <div className="w-full">
          {panel.eyebrow && (
            <Eyebrow surface={surface} className="mb-5">
              {panel.eyebrow}
            </Eyebrow>
          )}
          <Headline surface={surface} size={panel.size ?? 'md'}>
            {panel.title}
          </Headline>
          {panel.sub && (
            <Subline surface={surface} className="mt-5">
              {panel.sub}
            </Subline>
          )}
        </div>
      )

    case 'banner':
      return <Banner text={panel.text} surface={surface} at={panel.at ?? 0} />

    case 'spacer':
      return panel.grow ? (
        <div className="flex-1" aria-hidden="true" />
      ) : (
        <div style={{ height: panel.height }} aria-hidden="true" />
      )

    case 'group': {
      // A growing spacer can only absorb slack if the column it sits in has a
      // height to distribute, so the group takes one as soon as it sees one.
      const grows = panel.items.some(i => i.kind === 'spacer' && i.grow)
      return (
        <div
          className={`flex w-full flex-col ${GAP[panel.gap ?? 'md']} ${grows ? 'h-full' : ''} ${
            panel.center ? 'justify-center' : ''
          }`}
        >
          {panel.items.map((item, i) => (
            <div key={i} className={item.kind === 'spacer' && item.grow ? 'flex flex-1' : ''}>
              {renderPanel(item, surface)}
            </div>
          ))}
        </div>
      )
    }

    case 'row':
      return (
        <div
          className={`flex w-full ${GAP[panel.gap ?? 'md']} ${
            panel.align === 'top' ? 'items-start' : 'items-stretch'
          }`}
          style={panel.minHeight ? { minHeight: panel.minHeight } : undefined}
        >
          {panel.items.map((item, i) => (
            <div key={i} className="flex min-w-0" style={{ flex: panel.ratio?.[i] ?? 1 }}>
              {renderPanel(item, surface)}
            </div>
          ))}
        </div>
      )
  }
}

/**
 * The inverted bar — a claim given the whole width.
 *
 * Set in the display face rather than the text face: this is the line the
 * speaker says out loud while the room reads it, so it should look like a
 * headline that happens to be in a box, not like emphasised body copy.
 */
function Banner({ text, surface, at }: { text: string; surface: Surface; at: number }) {
  const t = tone(surface)
  const build = useBuildIn(at)
  return (
    <motion.div {...build} className={`inline-block px-7 py-4 ${t.invertBg}`}>
      <span className={`font-citrus uppercase leading-none text-[34px] ${t.invertText}`}>{text}</span>
    </motion.div>
  )
}

function Note({ children, surface }: { children: ReactNode; surface: Surface }) {
  return (
    <p
      className={`font-gotham mt-4 text-[13.5px] leading-[1.45] ${
        surface === 'white' || surface === 'mist' ? 'text-esto-navy/55' : 'text-esto-white/60'
      }`}
    >
      {children}
    </p>
  )
}
