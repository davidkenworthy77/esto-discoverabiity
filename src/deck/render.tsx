import type { ReactNode } from 'react'
import { Slide } from '../components/Slide'
import { TitleSlide, SectionSlide, AgendaSlide, StatementSlide, ClosingSlide } from '../components/Layouts'
import {
  Eyebrow,
  Headline,
  Subline,
  StatBand,
  FeatureCards,
  ProcessSteps,
  MilestoneTimeline,
  IdeaList,
  CalloutRows,
  ComparisonTable,
  PullQuote,
  BigNumber,
  SplitMedia,
  PhotoGrid,
  SpeakerGrid,
  BarChart,
  ColumnChart,
  Donut,
  MetricCards,
  Accordion,
  Tabs,
  tone,
  type Surface,
} from '../components/kit'
import { Sticker, BigCompare, Versus, Stack, StatTiles, Callout } from '../components/kit'
import { renderPanel, panelBuilds } from './panels'
import type { Deck, DeckSlide } from './types'

/**
 * Data → slides.
 *
 * One arm per slide kind, each one a heading plus the matching kit block. The
 * defaults here are the deck's rhythm: which surface each kind lands on, how
 * much room the heading takes, where the footnote sits. Changing a default here
 * restyles every slide of that kind at once, which is the point.
 *
 * A slide's `surface` overrides the default. Nothing else in the content file
 * should need to know about colour.
 */

/** Where each kind sits by default. Flat colour is the brand's resting state. */
const DEFAULT_SURFACE: Record<DeckSlide['kind'], Surface> = {
  title: 'white',
  section: 'white',
  agenda: 'mist',
  statement: 'capitol',
  heading: 'white',
  stats: 'navy',
  cards: 'white',
  ideas: 'white',
  process: 'mist',
  timeline: 'white',
  compare: 'white',
  callouts: 'mist',
  quote: 'sky',
  bigNumber: 'coral',
  split: 'white',
  photoGrid: 'navy',
  chart: 'white',
  people: 'mist',
  accordion: 'white',
  tabs: 'white',
  closing: 'navy',
  custom: 'white',
  twoCol: 'white',
  oneCol: 'white',
  part: 'capitol',
  bigCompare: 'navy',
  versus: 'white',
  stack: 'capitol',
  close: 'navy',
}

/**
 * How many clicks a slide owns, read off its own data.
 *
 * Nothing declares a build count by hand — it is the highest `at` anywhere in
 * the slide, so the presenter's clicks and what is on screen cannot drift
 * apart. Add a card to a fan-out and the slide gains a click for free.
 */
export function slideBuilds(slide: DeckSlide): number {
  switch (slide.kind) {
    case 'twoCol':
      return Math.max(panelBuilds(slide.left), panelBuilds(slide.right))
    case 'oneCol':
      return panelBuilds(slide.body)
    case 'part':
      return Math.max(panelBuilds(slide.foot), panelBuilds(slide.aside))
    case 'bigCompare':
      // before, then after — the pause between them is the slide.
      return 1
    case 'versus':
      return 1
    case 'stack':
      return slide.inputs.length
    default:
      return 0
  }
}

/**
 * How a slide's columns sit in the space under the heading.
 *
 * `stretch` is what a growing spacer needs — the column has to have a height
 * before anything inside it can absorb the slack.
 */
const ALIGN = {
  top: 'items-start',
  center: 'items-center',
  stretch: 'items-stretch',
} as const

/** The heading that opens a content slide, when the kind takes one. */
function Head({
  eyebrow,
  title,
  sub,
  surface,
}: {
  eyebrow?: string
  title?: ReactNode
  sub?: ReactNode
  surface: Surface
}) {
  if (!eyebrow && !title) return null
  return (
    <div className="mb-10">
      {eyebrow && (
        <Eyebrow surface={surface} className="mb-5">
          {eyebrow}
        </Eyebrow>
      )}
      {title && (
        <Headline surface={surface} size="md">
          {title}
        </Headline>
      )}
      {sub && (
        <Subline surface={surface} className="mt-5 max-w-[1000px]">
          {sub}
        </Subline>
      )}
    </div>
  )
}

function Footnote({ children, surface }: { children?: string; surface: Surface }) {
  if (!children) return null
  return <p className={`font-gotham mt-auto pt-10 text-[14px] ${tone(surface).faint}`}>{children}</p>
}

export function renderSlide(slide: DeckSlide, n: number, section?: string): ReactNode {
  const surface = slide.surface ?? DEFAULT_SURFACE[slide.kind]
  const chrome = slide.chrome
  const frame = { number: n, section, surface, ...(chrome === undefined ? {} : { chrome }) }

  switch (slide.kind) {
    case 'title':
      return (
        <TitleSlide
          title={slide.title}
          subtitle={slide.subtitle}
          meta={slide.meta}
          photo={slide.photo}
          surface={surface}
          number={n}
        />
      )

    case 'section':
      return (
        <SectionSlide
          index={slide.index}
          title={slide.title}
          subtitle={slide.subtitle}
          photo={slide.photo}
          surface={surface}
          number={n}
        />
      )

    case 'agenda':
      return (
        <AgendaSlide
          items={slide.items}
          eyebrow={slide.eyebrow}
          title={slide.title}
          surface={surface}
          number={n}
          section={section}
        />
      )

    case 'statement':
      return (
        <StatementSlide
          title={slide.title}
          eyebrow={slide.eyebrow}
          subline={slide.subline}
          photo={slide.photo}
          curve={slide.curve}
          surface={surface}
          number={n}
          section={section}
        />
      )

    case 'closing':
      return (
        <ClosingSlide
          title={slide.title}
          subline={slide.subline}
          contact={slide.contact}
          cta={slide.cta}
          qr={slide.qr}
          surface={surface}
          number={n}
        />
      )

    case 'heading':
      return (
        <Slide {...frame}>
          <div className="flex h-full flex-col justify-center">
            {slide.eyebrow && (
              <Eyebrow surface={surface} className="mb-7">
                {slide.eyebrow}
              </Eyebrow>
            )}
            <Headline surface={surface} size="lg" className="max-w-[1200px]">
              {slide.title}
            </Headline>
            {slide.subline && (
              <Subline surface={surface} size="lg" className="mt-9 max-w-[860px]">
                {slide.subline}
              </Subline>
            )}
          </div>
        </Slide>
      )

    case 'stats':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <div className="flex flex-1 items-center">
            <StatBand stats={slide.stats} surface={surface} className="w-full" />
          </div>
          <Footnote surface={surface}>{slide.footnote}</Footnote>
        </Slide>
      )

    case 'cards':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <div className="flex flex-1 items-center">
            <FeatureCards cards={slide.cards} columns={slide.columns} surface={surface} className="w-full" />
          </div>
        </Slide>
      )

    case 'ideas':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <IdeaList ideas={slide.ideas} surface={surface} />
        </Slide>
      )

    case 'process':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <div className="flex flex-1 items-center">
            <ProcessSteps steps={slide.steps} marker={slide.marker} surface={surface} className="w-full" />
          </div>
        </Slide>
      )

    case 'timeline':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <MilestoneTimeline milestones={slide.milestones} surface={surface} />
        </Slide>
      )

    case 'compare':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <ComparisonTable
            columns={slide.columns}
            rows={slide.rows}
            highlight={slide.highlight}
            surface={surface}
          />
        </Slide>
      )

    case 'callouts':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <CalloutRows rows={slide.rows} surface={surface} />
        </Slide>
      )

    case 'quote':
      return (
        <Slide {...frame}>
          <div className="flex h-full flex-col justify-center">
            <PullQuote
              quote={slide.quote}
              attribution={slide.attribution}
              role={slide.role}
              surface={surface}
            />
          </div>
        </Slide>
      )

    case 'bigNumber':
      return (
        <Slide {...frame}>
          <div className="flex h-full flex-col justify-center">
            <BigNumber
              value={slide.value}
              prefix={slide.prefix}
              suffix={slide.suffix}
              decimals={slide.decimals}
              label={slide.label}
              source={slide.source}
              surface={surface}
            />
          </div>
        </Slide>
      )

    case 'split':
      return (
        // The picture bleeds to the footer, so the chrome moves to the half
        // that is a flat colour rather than sitting on a photograph.
        <Slide {...frame} pad={false} chromeSide={slide.media === 'right' ? 'left' : 'right'}>
          <SplitMedia
            src={slide.photo}
            alt={slide.alt}
            media={slide.media}
            duotone={slide.duotone}
            surface={surface}
          >
            {slide.eyebrow && (
              <Eyebrow surface={surface} className="mb-6">
                {slide.eyebrow}
              </Eyebrow>
            )}
            <Headline surface={surface} size="md">
              {slide.title}
            </Headline>
            {slide.body && (
              <Subline surface={surface} className="mt-7">
                {slide.body}
              </Subline>
            )}
          </SplitMedia>
        </Slide>
      )

    case 'photoGrid':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          {/* min-h-0 lets the grid shrink to the room left under the heading;
              without it the flex child refuses to go below its content size. */}
          <div className="flex min-h-0 flex-1">
            <PhotoGrid photos={slide.photos} columns={slide.columns} surface={surface} fill className="w-full" />
          </div>
        </Slide>
      )

    case 'chart': {
      const c = slide.chart
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <div className="flex flex-1 items-center">
            <div className="w-full">
              {c.type === 'bar' && <BarChart data={c.data} suffix={c.suffix} surface={surface} />}
              {c.type === 'column' && <ColumnChart data={c.data} suffix={c.suffix} surface={surface} />}
              {c.type === 'donut' && (
                <div className="flex justify-center">
                  <Donut value={c.value} label={c.label} caption={c.caption} surface={surface} />
                </div>
              )}
              {c.type === 'metrics' && (
                <MetricCards metrics={c.metrics} columns={c.columns} surface={surface} />
              )}
            </div>
          </div>
          <Footnote surface={surface}>{slide.source}</Footnote>
        </Slide>
      )
    }

    case 'people':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <div className="flex flex-1 items-center">
            <SpeakerGrid people={slide.people} columns={slide.columns} surface={surface} className="w-full" />
          </div>
        </Slide>
      )

    case 'accordion':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <Accordion items={slide.items} surface={surface} />
        </Slide>
      )

    case 'tabs':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} surface={surface} />
          <Tabs panels={slide.panels} surface={surface} />
        </Slide>
      )

    case 'twoCol': {
      const [lw, rw] = slide.ratio ?? [1, 1]
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} sub={slide.sub} surface={surface} />
          <div className={`flex min-h-0 flex-1 gap-14 ${ALIGN[slide.align ?? 'center']}`}>
            <div className="flex min-w-0" style={{ flex: lw }}>
              {renderPanel(slide.left, surface)}
            </div>
            <div className="flex min-w-0" style={{ flex: rw }}>
              {renderPanel(slide.right, surface)}
            </div>
          </div>
          <Footnote surface={surface}>{slide.footnote}</Footnote>
        </Slide>
      )
    }

    case 'oneCol':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} sub={slide.sub} surface={surface} />
          <div className={`flex min-h-0 flex-1 ${ALIGN[slide.align ?? 'center']}`}>
            <div className="w-full">{renderPanel(slide.body, surface)}</div>
          </div>
          <Footnote surface={surface}>{slide.footnote}</Footnote>
        </Slide>
      )

    case 'part':
      return (
        <Slide {...frame} chrome={false}>
          {slide.sticker && (
            <div className="absolute right-[110px] top-[84px] z-10">
              <Sticker surface={surface}>{slide.sticker}</Sticker>
            </div>
          )}
          <div className="flex h-full flex-col justify-center">
            <div className={slide.aside ? 'flex items-center gap-16' : ''}>
              <div className={slide.aside ? 'flex-1' : ''}>
                <Eyebrow surface={surface} className="mb-8">
                  {slide.label}
                </Eyebrow>
                <Headline surface={surface} size="xl" className="max-w-[1100px]">
                  {slide.title}
                </Headline>
                {slide.sub && (
                  <Subline surface={surface} size="lg" className="mt-8 max-w-[780px]">
                    {slide.sub}
                  </Subline>
                )}
              </div>
              {slide.aside && <div className="shrink-0">{renderPanel(slide.aside, surface)}</div>}
            </div>
            {slide.foot && <div className="mt-14">{renderPanel(slide.foot, surface)}</div>}
          </div>
        </Slide>
      )

    case 'bigCompare':
      return (
        <Slide {...frame}>
          {slide.eyebrow && (
            <Eyebrow surface={surface} className="mb-8">
              {slide.eyebrow}
            </Eyebrow>
          )}
          <div className="flex flex-1 items-center">
            <BigCompare
              before={slide.before}
              after={slide.after}
              factor={slide.factor}
              surface={surface}
              className="w-full"
            />
          </div>
          {slide.callout && (
            <Callout surface={surface} variant="invert" size="lg" at={1} className="mt-8">
              {slide.callout}
            </Callout>
          )}
          <Footnote surface={surface}>{slide.footnote}</Footnote>
        </Slide>
      )

    case 'versus':
      return (
        <Slide {...frame}>
          <Head eyebrow={slide.eyebrow} title={slide.title} sub={slide.sub} surface={surface} />
          <div className="flex min-h-0 flex-1 items-stretch">
            <Versus left={slide.left} right={slide.right} surface={surface} className="w-full" />
          </div>
          {slide.callout && (
            <Callout surface={surface} variant="invert" at={1} className="mt-7">
              {slide.callout}
            </Callout>
          )}
          <Footnote surface={surface}>{slide.footnote}</Footnote>
        </Slide>
      )

    case 'stack':
      return (
        <Slide {...frame}>
          <div className="flex h-full items-center">
            <Stack
              kicker={slide.kicker}
              total={slide.total}
              note={slide.note}
              inputs={slide.inputs}
              surface={surface}
              at={1}
              className="w-full"
            />
          </div>
        </Slide>
      )

    case 'close':
      return (
        <Slide {...frame} chrome={false}>
          {slide.eyebrow && (
            <Eyebrow surface={surface} className="mb-8">
              {slide.eyebrow}
            </Eyebrow>
          )}
          <StatTiles tiles={slide.tiles} surface={surface} />
          <div className="flex flex-1 items-center justify-center">
            <Headline
              surface={surface}
              size={slide.quoteSize ?? 'lg'}
              align="center"
              className="max-w-[1380px]"
            >
              {slide.quote}
            </Headline>
          </div>
          {slide.callout && (
            <Callout surface={surface} variant="plain" size="lg" className="text-center">
              {slide.callout}
            </Callout>
          )}
        </Slide>
      )

    case 'custom':
      return slide.render(n, section)
  }
}

/**
 * Render a whole deck.
 *
 * Section names carry forward from the last `section` slide, so the chrome
 * always says which chapter you are in without the content file repeating it.
 */
export function renderDeck(deck: Deck): { node: ReactNode; builds: number }[] {
  let section: string | undefined
  return deck.slides.map((slide, i) => {
    if (slide.kind === 'section' || slide.kind === 'part') {
      section = typeof slide.title === 'string' ? slide.title : slide.section
    }
    if (slide.section) section = slide.section
    return { node: renderSlide(slide, i + 1, section), builds: slideBuilds(slide) }
  })
}
