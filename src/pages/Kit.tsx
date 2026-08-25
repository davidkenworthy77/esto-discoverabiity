import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  EstoLogo,
  WayfinderPin,
  DottedRule,
  IdeasThatTravel,
  Eyebrow,
  Headline,
  Hl,
  Subline,
  Button,
  Photo,
  PhotoPlaceholder,
  ArcFrame,
  Overlay,
  PhotoGrid,
  SplitMedia,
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
  SpeakerGrid,
  BarChart,
  ColumnChart,
  Donut,
  MetricCards,
  Accordion,
  Tabs,
  tone,
  SURFACES,
  SurfaceContext,
  Radial,
  Pipeline,
  ModelRates,
  FanOut,
  Rings,
  BigCompare,
  Loop,
  Stack,
  Versus,
  Callout,
  PlainList,
  DataTable,
  SearchLines,
  Sticker,
  StatTiles,
  BigStat,
  type Surface,
} from '../components/kit'
import { Slide, CANVAS } from '../components/Slide'
import { TitleSlide, SectionSlide, AgendaSlide, StatementSlide, ClosingSlide } from '../components/Layouts'

/**
 * THE STYLE LIBRARY — /kit
 *
 * Everything the deck is made of, on one page: the palette with its print
 * values, the type scale, the logo and its rules, the graphic elements, the
 * five slide templates and every content block on every legal surface.
 *
 * It is the reference and the test. If a block looks wrong here it is wrong,
 * because there is no page-specific styling anywhere in this file — each
 * specimen is the same component the deck renders, at the same 1600px canvas
 * width, scaled down to fit.
 */

const PHOTO = {
  skyline: '/esto/photos/philadelphia-skyline-dusk.jpg',
  parkway: '/esto/photos/philadelphia-parkway-portrait.jpg',
} as const

/* ══════════════════════════════════════════════════════════════════════════
   Page furniture
   ══════════════════════════════════════════════════════════════════════════ */

/**
 * Renders children at the real 1600px canvas width, scaled to whatever room
 * the page gives it. Nothing here reflows, so a specimen is a true preview.
 */
function Scaled({ children, width = CANVAS.w }: { children: ReactNode; width?: number }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [height, setHeight] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      const w = outer.current?.clientWidth ?? width
      const s = w / width
      setScale(s)
      setHeight((inner.current?.scrollHeight ?? 0) * s)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (outer.current) ro.observe(outer.current)
    if (inner.current) ro.observe(inner.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [width])

  return (
    <div ref={outer} style={{ height }} className="overflow-hidden">
      <div ref={inner} style={{ width, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        {children}
      </div>
    </div>
  )
}

/** One specimen: name, import line, an optional surface switcher, the block. */
function Specimen({
  name,
  code,
  note,
  surfaces = ['white', 'navy'],
  children,
}: {
  name: string
  code: string
  note?: string
  /** Which surfaces this block is worth seeing on. */
  surfaces?: Surface[]
  children: (surface: Surface) => ReactNode
}) {
  const [surface, setSurface] = useState<Surface>(surfaces[0])
  return (
    <section id={slug(name)} className="scroll-mt-8">
      <SpecTitle
        name={name}
        code={code}
        note={note}
        controls={
          <div className="flex gap-1">
            {surfaces.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setSurface(s)}
                className={`font-gotham font-black text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 transition-colors ${
                  s === surface ? 'bg-esto-sky text-esto-navy' : 'text-esto-white/40 hover:text-esto-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        }
      />
      {/* Remounting on surface change replays the entrance animations, which is
          the only way to actually see them. */}
      <Scaled key={surface}>{children(surface)}</Scaled>
    </section>
  )
}

/** A block specimen gets the canvas gutter so its measure matches a real slide. */
function Canvas({ surface, children }: { surface: Surface; children: ReactNode }) {
  const t = tone(surface)
  return (
    <SurfaceContext.Provider value={surface}>
      <div className={`${t.bg} px-[110px] py-[84px]`} style={{ width: CANVAS.w }}>
        {children}
      </div>
    </SurfaceContext.Provider>
  )
}

function Group({ n, title, blurb }: { n: string; title: string; blurb: string }) {
  return (
    <div className="border-t-[3px] border-esto-coral pt-6">
      <div className="flex items-baseline gap-5">
        <span className="font-citrus text-[52px] leading-none text-esto-coral">{n}</span>
        <div>
          <h2 className="font-citrus uppercase leading-none text-[42px] text-esto-white">{title}</h2>
          <p className="font-gotham mt-2 max-w-3xl leading-snug text-esto-white/65">{blurb}</p>
        </div>
      </div>
    </div>
  )
}

const slug = (s: string) => s.replace(/[^a-z0-9]+/gi, '-').toLowerCase()

/* ══════════════════════════════════════════════════════════════════════════
   Reference data — straight from the brand guide
   ══════════════════════════════════════════════════════════════════════════ */

const PALETTE = [
  {
    name: 'Sky Blue',
    role: 'Primary',
    hex: '#00AEEF',
    pms: 'PMS 2995',
    cmyk: 'C69 M14 Y0 K0',
    rgb: 'R0 G174 B239',
    token: 'esto-sky',
  },
  {
    name: 'Capitol Blue',
    role: 'Primary',
    hex: '#3256A6',
    pms: 'PMS 7687',
    cmyk: 'C89 M74 Y0 K0',
    rgb: 'R50 G86 B166',
    token: 'esto-capitol',
  },
  {
    name: 'UST Dark Blue',
    role: 'Primary / Web',
    hex: '#003055',
    pms: 'PMS 2965',
    cmyk: 'C100 M57 Y12 K61',
    rgb: 'R0 G48 B85',
    token: 'esto-navy',
  },
  {
    name: 'Coral',
    role: 'Accent',
    hex: '#E64A34',
    pms: 'PMS 7417',
    cmyk: 'C4 M86 Y88 K0',
    rgb: 'R230 G74 B52',
    token: 'esto-coral',
  },
  {
    name: 'Liberty Red',
    role: 'Accent / Web',
    hex: '#C02A22',
    pms: 'PMS 1795',
    cmyk: 'C17 M97 Y100 K7',
    rgb: 'R192 G42 B34',
    token: 'esto-red',
  },
  {
    name: 'White',
    role: 'Balance',
    hex: '#FFFFFF',
    pms: '—',
    cmyk: '—',
    rgb: 'R255 G255 B255',
    token: 'esto-white',
  },
] as const

const TYPE_SCALE = [
  { label: 'Headline XL', cls: 'font-citrus uppercase leading-none text-[120px]', spec: 'Citrus Gothic · 120px · leading 1.0', sample: 'Ideas that travel' },
  { label: 'Headline LG', cls: 'font-citrus uppercase leading-none text-[76px]', spec: 'Citrus Gothic · 76px', sample: 'Ideas that travel' },
  { label: 'Headline MD', cls: 'font-citrus uppercase leading-none text-[52px]', spec: 'Citrus Gothic · 52px', sample: 'Ideas that travel' },
  { label: 'Headline SM', cls: 'font-citrus uppercase leading-none text-[36px]', spec: 'Citrus Gothic · 36px', sample: 'Ideas that travel' },
  { label: 'Subline LG', cls: 'font-gotham text-[26px] leading-[1.35]', spec: 'Gotham Book · 26px', sample: 'Supporting copy sits in Gotham, in title case, never uppercase.' },
  { label: 'Subline MD', cls: 'font-gotham text-[20px] leading-[1.45]', spec: 'Gotham Book · 20px', sample: 'Supporting copy sits in Gotham, in title case, never uppercase.' },
  { label: 'Body', cls: 'font-gotham text-[17px] leading-[1.45]', spec: 'Gotham Book · 17px', sample: 'Body copy is Gotham Book. Weight carries emphasis — never an underline.' },
  { label: 'Eyebrow', cls: 'font-gotham font-black text-[15px] uppercase tracking-[0.18em]', spec: 'Gotham Black · 15px · 0.18em', sample: 'Section label' },
] as const

const SAMPLE = {
  stats: [
    { value: 68, suffix: '%', label: 'Share of delegates who said the same thing afterwards.' },
    { value: 2.4, decimals: 1, suffix: 'x', label: 'Increase against the prior year.' },
    { value: 190, suffix: 'K', label: 'People reached across the campaign.' },
  ],
  cards: [
    { kicker: 'One', title: 'First thing', body: 'A sentence on what it is and who it is for.' },
    { kicker: 'Two', title: 'Second thing', body: 'Keep the cards parallel in shape and length.' },
    { kicker: 'Three', title: 'Third thing', body: 'If one needs twice the words, it is a slide.' },
  ],
  steps: [
    { title: 'Listen', body: 'What we heard first.' },
    { title: 'Frame', body: 'How we defined the problem.' },
    { title: 'Build', body: 'What we made.' },
    { title: 'Learn', body: 'What came back.' },
  ],
  milestones: [
    { when: 'Q1 2025', title: 'First milestone', body: 'A line about what happened.' },
    { when: 'Q2 2025', title: 'Second milestone', body: 'A line about what happened.' },
    { when: 'Q3 2025', title: 'Third milestone', body: 'A line about what happened.' },
  ],
  ideas: [
    { title: 'The first shift', body: 'One claim, stated plainly, with the numeral doing the separating.' },
    { title: 'The second shift', body: 'One claim, stated plainly, with the numeral doing the separating.' },
    { title: 'The third shift', body: 'One claim, stated plainly, with the numeral doing the separating.' },
  ],
  rows: [
    { label: 'If you do one thing', value: 'The single action worth taking on Monday.' },
    { label: 'If you have a budget', value: 'What to spend it on, and roughly how much.' },
    { label: 'If you have a team', value: 'Who needs to be in the room for this.' },
  ],
  contents: [
    { title: 'Where we are', note: '5 min' },
    { title: 'What changed', note: '10 min' },
    { title: 'What we did', note: '10 min' },
    { title: 'What it means for you', note: '10 min' },
  ],
  people: [
    { name: 'First Last', role: 'Role or title', org: 'Organization' },
    { name: 'Second Person', role: 'Role or title', org: 'Organization' },
    { name: 'Third Person', role: 'Role or title', org: 'Organization' },
    { name: 'Fourth Person', role: 'Role or title', org: 'Organization' },
  ],
  bars: [
    { label: 'First category', value: 34 },
    { label: 'Second category', value: 47 },
    { label: 'Third category', value: 71, emphasis: true },
    { label: 'Fourth category', value: 22 },
  ],
  columns: [
    { label: '2021', value: 34 },
    { label: '2022', value: 41 },
    { label: '2023', value: 47 },
    { label: '2024', value: 58 },
    { label: '2025', value: 71, emphasis: true },
  ],
  metrics: [
    { value: '68%', label: 'First metric', note: 'A short qualifier.' },
    { value: '2.4x', label: 'Second metric', note: 'A short qualifier.' },
    { value: '190K', label: 'Third metric', note: 'A short qualifier.' },
  ],
  accordion: [
    { title: 'How did you measure it?', body: 'Interactive blocks hold the appendix material — open on request, out of the way otherwise.' },
    { title: 'What would you do differently?', body: 'A straight answer, two or three sentences long.' },
    { title: 'What did it cost?', body: 'A straight answer, two or three sentences long.' },
  ],
  tabs: [
    { label: 'Option A', body: 'Parallel options, one panel each — three packages, three audiences, three years.' },
    { label: 'Option B', body: 'The second panel.' },
    { label: 'Option C', body: 'The third panel.' },
  ],
  radialNodes: [
    { label: 'AI assistants', emphasis: true },
    { label: 'Social' },
    { label: 'Creators' },
    { label: 'Website' },
    { label: 'Maps' },
    { label: 'Search' },
  ],
  pipeline: [
    { label: 'One question' },
    { label: 'Many searches' },
    { label: 'Sources read' },
    { label: 'One answer' },
  ],
  fanTiers: [
    [
      { text: 'top convention cities 2025 rankings', hunts: 'hunts a ranking' },
      { text: 'Cvent Top 50 Meeting Destinations', hunts: 'hunts a named publication' },
      { text: 'convention center "square feet" 2024', hunts: 'hunts a hard fact + a year' },
      { text: 'visit [city] meeting planners official site', hunts: 'hunts the official source' },
    ],
  ],
  bands: [
    { label: 'Your lanes' },
    { label: 'Your category' },
    { label: 'The world' },
  ],
  loop: [
    { label: "Model's stored perception", sub: '"known for X, not Y"' },
    { label: 'Fan-out shape', sub: 'which searches fire' },
    { label: 'Shortlist', sub: 'who gets checked at all' },
    { label: 'The answer', emphasis: true },
  ],
  stackInputs: [
    'Eyeballs on PR articles',
    'Social mentions & likes',
    'Brand perception',
    'AI visibility — share of answers',
  ],
  searchLines: [
    'Richmond Night Market official site "Richmond Night Market" 2024 2025',
    'Las Vegas Convention Center size "square feet" 2024',
  ],
  tableRows: [
    { cells: ['1', 'official site', '1,115'], highlight: true },
    { cells: ['2', 'national park', '689'] },
    { cells: ['3', 'ski resorts', '597'] },
  ],
  photos: [
    { alt: 'Delegates in conversation between sessions' },
    { alt: 'A speaker mid-session, shot from the floor' },
    { alt: 'Detail — signage or wayfinding' },
    { alt: 'Wide shot of the general session' },
    { alt: 'Small-group workshop' },
    { alt: 'Evening reception' },
  ],
} as const

const NAV = [
  ['Foundations', ['Colour', 'Type scale', 'Logo', 'Buttons', 'Graphic elements', 'Surfaces']],
  ['Slide templates', ['Title slide', 'Section slide', 'Agenda slide', 'Statement slide', 'Closing slide']],
  ['Imagery', ['Arc frame', 'Overlay', 'Split media', 'Photo grid', 'Placeholder']],
  ['Blocks', ['Stat band', 'Big number', 'Feature cards', 'Idea list', 'Process steps', 'Milestone timeline', 'Callout rows', 'Contents list', 'Comparison table', 'Pull quote', 'Speaker grid']],
  ['Charts', ['Bar chart', 'Column chart', 'Donut', 'Metric cards']],
  ['Diagrams', ['Radial', 'Pipeline', 'Pipeline · vertical', 'Fan-out', 'Rings', 'Big compare', 'Loop', 'Stack', 'Versus']],
  ['Panels', ['Callout', 'Plain list', 'Numbered list', 'Model rates', 'Data table', 'Search lines', 'Sticker', 'Stat tiles', 'Big stat']],
  ['Interactive', ['Accordion', 'Tabs']],
] as const

/* ══════════════════════════════════════════════════════════════════════════
   The page
   ══════════════════════════════════════════════════════════════════════════ */

export default function Kit() {
  useEffect(() => {
    document.title = 'ESTO 2026 — Style Library'
  }, [])

  return (
    <div className="min-h-screen bg-esto-navy text-esto-white">
      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="border-b border-esto-white/15 px-8 py-14 md:px-16">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-3xl">
            <EstoLogo variant="white" width={180} bare className="mb-10" />
            <Eyebrow surface="navy">Style library</Eyebrow>
            <h1 className="mt-6 font-citrus uppercase leading-none text-[72px] text-esto-white md:text-[92px]">
              Every part <span className="text-esto-sky">of the deck</span>
            </h1>
            <p className="font-gotham mt-6 max-w-2xl leading-relaxed text-esto-white/75">
              The ESTO 2026 palette, type scale and graphic elements, the five slide templates, and every
              content block on every surface it is allowed to sit on. Each specimen is the same component
              the deck renders, at the same 1600&nbsp;px canvas, scaled to fit — so what you see here is
              what lands on the screen.
            </p>
          </div>
          <Link
            to="/"
            className="shrink-0 font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-white/50 transition-colors hover:text-esto-sky"
          >
            ← The deck
          </Link>
        </div>

        <nav className="mt-12 flex flex-col gap-3">
          {NAV.map(([group, items]) => (
            <div key={group} className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <span className="w-36 shrink-0 font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-white/35">
                {group}
              </span>
              {items.map(s => (
                <a
                  key={s}
                  href={`#${slug(s)}`}
                  className="font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-sky transition-colors hover:text-esto-white"
                >
                  {s}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </header>

      <main className="flex flex-col gap-24 px-8 py-20 md:px-16">
        {/* ══ 01 Foundations ═══════════════════════════════════ */}
        <Group
          n="01"
          title="Foundations"
          blurb="Colour, type and the marks. Everything below is defined once in tailwind.config.js and theme.ts — a hex value written anywhere else in this repo is a bug."
        />

        {/* Colour */}
        <section id="colour" className="scroll-mt-8">
          <SpecTitle name="Colour" code="tailwind.config.js" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PALETTE.map(c => (
              <div key={c.name} className="overflow-hidden rounded-[24px] border border-esto-white/15">
                <div className="h-32" style={{ background: c.hex }} />
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-citrus uppercase leading-none text-[26px] text-esto-white">{c.name}</h4>
                    <span className="font-gotham font-black text-[10px] uppercase tracking-[0.16em] text-esto-sky">
                      {c.role}
                    </span>
                  </div>
                  <dl className="mt-4 grid grid-cols-[64px_1fr] gap-y-1.5 font-mono text-[12px] text-esto-white/70">
                    <dt className="text-esto-white/40">HEX</dt>
                    <dd>{c.hex}</dd>
                    <dt className="text-esto-white/40">PMS</dt>
                    <dd>{c.pms}</dd>
                    <dt className="text-esto-white/40">CMYK</dt>
                    <dd>{c.cmyk}</dd>
                    <dt className="text-esto-white/40">RGB</dt>
                    <dd>{c.rgb}</dd>
                    <dt className="text-esto-white/40">Token</dt>
                    <dd className="text-esto-sky">{c.token}</dd>
                  </dl>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Rule
              kind="never"
              text="Coral on white. The brand guide rules it out for legibility — Liberty Red carries emphasis on light surfaces."
            />
            <Rule
              kind="never"
              text="Sky Blue on Coral. Also ruled out. Dark Blue carries emphasis on a coral surface."
            />
          </div>
        </section>

        {/* Type */}
        <section id="type-scale" className="scroll-mt-8">
          <SpecTitle
            name="Type scale"
            code="font-citrus · font-gotham"
            note="Citrus Gothic Solid for headers and titles only; Gotham for everything else. Both are licensed faces — until the real files are installed these render in Gabarito and Montserrat, which are close in colour and weight but not identical."
          />
          <div className="flex flex-col divide-y divide-esto-white/10 overflow-hidden rounded-[24px] bg-esto-white">
            {TYPE_SCALE.map(t => (
              <div key={t.label} className="flex flex-col gap-3 p-8 lg:flex-row lg:items-baseline lg:gap-10">
                <div className="w-56 shrink-0">
                  <p className="font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-red">
                    {t.label}
                  </p>
                  <p className="font-mono mt-1 text-[11px] text-esto-navy/50">{t.spec}</p>
                </div>
                <p className={`${t.cls} min-w-0 flex-1 overflow-hidden text-esto-navy`}>{t.sample}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Rule kind="always" text="Headlines UPPERCASE, under six words, no tracking, leading equal to the type size." />
            <Rule kind="always" text="Emphasis via weight, size and colour." />
            <Rule kind="never" text="Underlines or drop shadows, anywhere." />
          </div>
        </section>

        {/* Logo */}
        <section id="logo" className="scroll-mt-8">
          <SpecTitle
            name="Logo"
            code="<EstoLogo variant='primary' />"
            note="Clear space of one pin-height is built into the component. Never below 100px wide on digital. Never rotated, stretched, recoloured or shadowed."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <LogoCell label="Primary" bg="bg-esto-white">
              <EstoLogo variant="primary" width={190} />
            </LogoCell>
            <LogoCell label="White · on Capitol" bg="bg-esto-capitol">
              <EstoLogo variant="white" width={190} />
            </LogoCell>
            <LogoCell label="White · on Coral" bg="bg-esto-coral">
              <EstoLogo variant="white" width={190} />
            </LogoCell>
            <LogoCell label="Coral · supplied alt" bg="bg-esto-white">
              <EstoLogo variant="coral" width={190} />
            </LogoCell>
          </div>
          <p className="font-gotham mt-5 text-[14px] text-esto-white/55">
            Raster originals from the client live in{' '}
            <code className="font-mono text-esto-sky">public/esto/logo/</code> for anywhere a file is
            required rather than a component.
          </p>
        </section>

        {/* Buttons */}
        <section id="buttons" className="scroll-mt-8">
          <SpecTitle
            name="Buttons"
            code="<Button variant='primary' />"
            note="Rounded (35px) for the primary call to action; square for anything less prominent; white only on a coral background. 9px padding, Gotham Black, all caps, 16pt."
          />
          <div className="grid gap-5 md:grid-cols-3">
            <div className="flex flex-col items-start gap-4 rounded-[24px] bg-esto-white p-8">
              <span className="font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-navy/50">
                Primary · rounded
              </span>
              <Button variant="primary">Register now</Button>
              <p className="font-mono text-[11px] text-esto-navy/50">C02A22 → E64A34 · radius 35px</p>
            </div>
            <div className="flex flex-col items-start gap-4 rounded-[24px] bg-esto-white p-8">
              <span className="font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-navy/50">
                Secondary · square
              </span>
              <Button variant="secondary">View agenda</Button>
              <p className="font-mono text-[11px] text-esto-navy/50">00AEEF → 003055 · radius 0</p>
            </div>
            <div className="flex flex-col items-start gap-4 rounded-[24px] bg-esto-coral p-8">
              <span className="font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-white/70">
                Exception · on coral only
              </span>
              <Button variant="onCoral">Learn more</Button>
              <p className="font-mono text-[11px] text-esto-white/70">FFFFFF → 30% · text C02A22</p>
            </div>
          </div>
        </section>

        {/* Graphic elements */}
        <section id="graphic-elements" className="scroll-mt-8">
          <SpecTitle
            name="Graphic elements"
            code="Brand.tsx"
            note="The wayfinder pin, the dotted rule and the ‘Ideas That Travel’ curve — the three marks lifted out of the identity that the brand allows as standalone graphics."
          />
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-[24px] bg-esto-white p-8">
              <span className="font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-navy/50">
                Wayfinder pin
              </span>
              <div className="mt-6 flex items-end gap-6">
                <WayfinderPin surface="white" size={64} />
                <WayfinderPin surface="white" size={40} color="text-esto-sky" />
                <WayfinderPin surface="white" size={28} color="text-esto-capitol" />
              </div>
              <p className="font-gotham mt-6 text-[14px] leading-snug text-esto-navy/70">
                A bullet, a marker, a step counter. Never a stand-in for the full lockup.
              </p>
            </div>
            <div className="rounded-[24px] bg-esto-white p-8">
              <span className="font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-navy/50">
                Dotted rule
              </span>
              <div className="mt-8 flex flex-col gap-6">
                <DottedRule surface="white" />
                <DottedRule surface="white" color="text-esto-sky" />
                <DottedRule surface="white" color="text-esto-navy/40" />
              </div>
              <p className="font-gotham mt-8 text-[14px] leading-snug text-esto-navy/70">
                A divider, from under the logo. Never used to underline text.
              </p>
            </div>
            <div className="overflow-hidden rounded-[24px] bg-esto-capitol p-8">
              <span className="font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-white/60">
                Ideas That Travel
              </span>
              <div className="mt-2">
                <IdeasThatTravel surface="capitol" width={420} />
              </div>
              <p className="font-gotham mt-2 text-[14px] leading-snug text-esto-white/75">
                Texture for a flat colour or a scenic shot. One per slide, at most.
              </p>
            </div>
          </div>
        </section>

        {/* Surfaces */}
        <section id="surfaces" className="scroll-mt-8">
          <SpecTitle
            name="Surfaces"
            code="theme.ts · type Surface"
            note="Every block takes a surface and reads its colours from here. The accent shown on each swatch is the emphasis colour that is legal on it — the rule is encoded, not remembered."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SURFACES.map(s => {
              const t = tone(s)
              return (
                <div key={s} className={`overflow-hidden rounded-[24px] border border-esto-white/15 p-8 ${t.bg}`}>
                  <p className={`font-citrus uppercase leading-none text-[30px] ${t.text}`}>{s}</p>
                  <p className={`font-gotham mt-3 text-[15px] ${t.subtext}`}>Body copy on this surface.</p>
                  <p className={`font-citrus uppercase leading-none text-[30px] mt-5 ${t.accent}`}>Accent</p>
                  <DottedRule surface={s} className="mt-5" />
                </div>
              )
            })}
          </div>
        </section>

        {/* ══ 02 Slide templates ═══════════════════════════════ */}
        <Group
          n="02"
          title="Slide templates"
          blurb="Whole slides, reused verbatim. These five are most of what ‘on brand’ means in practice — the title, the chapter breaks, the agenda, the statement and the close look identical every time they appear."
        />

        <Specimen
          name="Title slide"
          code="<TitleSlide />"
          note="The client's own master, rebuilt: a duotoned photograph with the arc punched out of it and the title inside the circle."
          surfaces={['white', 'sky', 'navy']}
        >
          {s => (
            <TitleSlide
              title={
                <>
                  Ideas that <Hl surface={s}>travel</Hl>
                </>
              }
              subtitle="A subtitle line, kept to one sentence."
              meta={['Presenter name · Title', 'Organization', 'ESTO 2026 · Philadelphia']}
              photo={PHOTO.skyline}
              surface={s}
            />
          )}
        </Specimen>

        <Specimen
          name="Section slide"
          code="<SectionSlide />"
          note="The chapter break — arc rising from the bottom, with the section number above the title."
          surfaces={['white', 'sky', 'coral']}
        >
          {s => (
            <SectionSlide
              index={2}
              title="What changed"
              subtitle="One line on what this chapter is for."
              photo={PHOTO.parkway}
              surface={s}
              number={4}
            />
          )}
        </Specimen>

        <Specimen name="Agenda slide" code="<AgendaSlide />" surfaces={['mist', 'white', 'navy']}>
          {s => <AgendaSlide items={[...SAMPLE.contents]} surface={s} number={2} />}
        </Specimen>

        <Specimen
          name="Statement slide"
          code="<StatementSlide />"
          note="One idea at the size of the room. Flat colour by default; pass a photo for the full-bleed treatment. An optional eyebrow sets the statement up without competing with it — it leads by a beat so the room reads the setup first."
          surfaces={['capitol', 'coral', 'navy', 'sky']}
        >
          {s => (
            <StatementSlide
              eyebrow="The elephant in the room"
              title={
                <>
                  The room already <Hl surface={s}>knows</Hl> the problem
                </>
              }
              subline="A supporting line, if the headline needs one. Often it does not."
              curve
              surface={s}
              number={3}
            />
          )}
        </Specimen>

        <Specimen name="Closing slide" code="<ClosingSlide />" surfaces={['navy', 'capitol', 'coral']}>
          {s => (
            <ClosingSlide
              subline="Leave the room with the one thing you want them to do next."
              contact={['Presenter name', 'email@organization.com', '@handle']}
              cta={{ label: 'Get the deck' }}
              surface={s}
              number={24}
            />
          )}
        </Specimen>

        {/* ══ 03 Imagery ═══════════════════════════════════════ */}
        <Group
          n="03"
          title="Imagery"
          blurb="The arc, the overlays and the duotone. Photography must be energetic, diverse and forward-looking, with local flavour that does not lean on the skyline — where we do not have it yet, the placeholder says so out loud."
        />

        <Specimen
          name="Arc frame"
          code="<ArcFrame arc='right' />"
          note="The signature move. Photograph, duotone, giant circle, content inside the circle. Three anchors: right, left and bottom."
          surfaces={['white', 'sky', 'coral']}
        >
          {s => (
            <div style={{ width: CANVAS.w, height: CANVAS.h }}>
              <ArcFrame src={PHOTO.skyline} arc="right" duotone="capitol" surface={s}>
                <Headline surface={s} size="md">
                  Content sits inside the circle
                </Headline>
                <Subline surface={s} className="mt-6 max-w-[520px]">
                  A circle is an unforgiving measure — keep the copy short, which the brand asks for anyway.
                </Subline>
              </ArcFrame>
            </div>
          )}
        </Specimen>

        <Specimen
          name="Overlay"
          code="<Overlay kind='split' />"
          note="Required whenever text sits on a light image. Split grades from one edge; full washes the frame. A Capitol Blue overlay multiplies, per the guide."
          surfaces={['navy']}
        >
          {() => (
            <div className="flex" style={{ width: CANVAS.w }}>
              <Overlay src={PHOTO.skyline} kind="split" from="left" ink="navy" className="h-[440px] flex-1">
                <div className="flex h-full flex-col justify-center px-16">
                  <Headline surface="navy" size="sm">
                    Split overlay
                  </Headline>
                  <Subline surface="navy" size="sm" className="mt-4 max-w-[380px]">
                    One side stays readable, the other stays open.
                  </Subline>
                </div>
              </Overlay>
              <Overlay src={PHOTO.skyline} kind="full" ink="capitol" strength={80} className="h-[440px] flex-1">
                <div className="flex h-full flex-col justify-center px-16">
                  <Headline surface="navy" size="sm">
                    Full overlay
                  </Headline>
                  <Subline surface="navy" size="sm" className="mt-4 max-w-[380px]">
                    Capitol Blue, multiplied, for depth without losing the picture.
                  </Subline>
                </div>
              </Overlay>
            </div>
          )}
        </Specimen>

        <Specimen name="Split media" code="<SplitMedia />" surfaces={['white', 'navy', 'sky']}>
          {s => (
            <div style={{ width: CANVAS.w, height: 620 }}>
              <SplitMedia src={PHOTO.parkway} media="left" surface={s}>
                <Eyebrow surface={s} className="mb-6">
                  In practice
                </Eyebrow>
                <Headline surface={s} size="md">
                  What this looks like
                </Headline>
                <Subline surface={s} className="mt-7">
                  The everyday content slide — a picture doing the emotional work and a short paragraph doing
                  the rest.
                </Subline>
              </SplitMedia>
            </div>
          )}
        </Specimen>

        <Specimen name="Photo grid" code="<PhotoGrid />" surfaces={['navy', 'white']}>
          {s => (
            <Canvas surface={s}>
              <PhotoGrid photos={[...SAMPLE.photos]} columns={3} surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Placeholder"
          code="<PhotoPlaceholder />"
          note="Deliberately loud. Dropping a generic stock photo into an unfilled slot is the exact failure the brand guide warns against — better that the gap announces itself."
          surfaces={['white']}
        >
          {s => (
            <Canvas surface={s}>
              <div className="grid grid-cols-3 gap-5">
                <PhotoPlaceholder className="aspect-[4/3] rounded-[28px]" note="Delegates in conversation" />
                <PhotoPlaceholder className="aspect-[4/3] rounded-[28px]" note="Speaker mid-session" />
                <Photo src={PHOTO.parkway} duotone="capitol" className="aspect-[4/3] rounded-[28px]" />
              </div>
            </Canvas>
          )}
        </Specimen>

        {/* ══ 04 Blocks ════════════════════════════════════════ */}
        <Group
          n="04"
          title="Content blocks"
          blurb="Data in, brand out. Each block takes a surface and cannot land on an illegal colour pairing, so the only decision left when writing a slide is what it says."
        />

        <Specimen name="Stat band" code="<StatBand />" surfaces={['navy', 'white', 'sky', 'coral']}>
          {s => (
            <Canvas surface={s}>
              <StatBand stats={[...SAMPLE.stats]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Big number" code="<BigNumber />" surfaces={['coral', 'navy', 'white']}>
          {s => (
            <Canvas surface={s}>
              <BigNumber
                value={71}
                suffix="%"
                label={
                  <>
                    The claim the room should <Hl surface={s}>remember</Hl>
                  </>
                }
                source="Source: placeholder."
                surface={s}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Feature cards" code="<FeatureCards />" surfaces={['white', 'mist', 'navy', 'capitol']}>
          {s => (
            <Canvas surface={s}>
              <FeatureCards cards={[...SAMPLE.cards]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Idea list" code="<IdeaList />" surfaces={['white', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <IdeaList ideas={[...SAMPLE.ideas]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Process steps" code="<ProcessSteps />" surfaces={['mist', 'white', 'navy', 'sky']}>
          {s => (
            <Canvas surface={s}>
              <ProcessSteps steps={[...SAMPLE.steps]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Milestone timeline" code="<MilestoneTimeline />" surfaces={['white', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <MilestoneTimeline milestones={[...SAMPLE.milestones]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Callout rows" code="<CalloutRows />" surfaces={['mist', 'white', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <CalloutRows rows={[...SAMPLE.rows]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Contents list" code="<ContentsList />" surfaces={['mist', 'white', 'capitol']}>
          {s => (
            <Canvas surface={s}>
              <ContentsList items={[...SAMPLE.contents]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Comparison table" code="<ComparisonTable />" surfaces={['white', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <ComparisonTable
                columns={['Before', 'After']}
                highlight={1}
                rows={[
                  { label: 'First dimension', cells: ['Placeholder', 'Placeholder'] },
                  { label: 'Second dimension', cells: [false, true] },
                  { label: 'Third dimension', cells: [false, true] },
                ]}
                surface={s}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Pull quote" code="<PullQuote />" surfaces={['sky', 'white', 'capitol', 'coral']}>
          {s => (
            <Canvas surface={s}>
              <PullQuote
                quote="A short line someone else said, kept under twelve words"
                attribution="Name Surname"
                role="Title, Organization"
                surface={s}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Speaker grid"
          code="<SpeakerGrid />"
          note="Cut-out portraits with the brand's white stroke, on geometric grounds. No image renders a monogram — never fill a named person's slot with a stock photo of a stranger."
          surfaces={['mist', 'white', 'navy']}
        >
          {s => (
            <Canvas surface={s}>
              <SpeakerGrid people={[...SAMPLE.people]} columns={4} surface={s} />
            </Canvas>
          )}
        </Specimen>

        {/* ══ 05 Charts ════════════════════════════════════════ */}
        <Group
          n="05"
          title="Charts"
          blurb="CSS boxes and one SVG ring, so every colour stays a brand token. One series is the subject and takes the accent; the rest are context and stay neutral."
        />

        <Specimen name="Bar chart" code="<BarChart />" surfaces={['white', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <BarChart data={[...SAMPLE.bars]} suffix="%" surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Column chart" code="<ColumnChart />" surfaces={['white', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <ColumnChart data={[...SAMPLE.columns]} suffix="%" surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Donut" code="<Donut />" surfaces={['white', 'navy', 'sky']}>
          {s => (
            <Canvas surface={s}>
              <div className="flex justify-center">
                <Donut value={71} label="of delegates" caption="One share per donut — never a pie of six." surface={s} />
              </div>
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Metric cards" code="<MetricCards />" surfaces={['white', 'mist', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <MetricCards metrics={[...SAMPLE.metrics]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        {/* ══ 06 Interactive ═══════════════════════════════════ */}
        <Group
          n="06"
          title="Interactive"
          blurb="The reason this is a digital deck and not a PDF: detail that is there when someone asks for it. Use it for appendix material — never to hide the argument itself."
        />

        <Specimen name="Accordion" code="<Accordion />" surfaces={['white', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <Accordion items={[...SAMPLE.accordion]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Tabs" code="<Tabs />" surfaces={['white', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <Tabs panels={[...SAMPLE.tabs]} surface={s} />
            </Canvas>
          )}
        </Specimen>

        {/* ══ 07 Diagrams ══════════════════════════════════════ */}
        <Group
          n="07"
          title="Diagrams"
          blurb="Arguments made spatially — each one exists because a sentence could not do the job. SVG connectors under real brand typography, laid out from the same numbers. All are sized in canvas pixels, so a diagram that says 880 occupies exactly that much of the slide."
        />

        <Specimen
          name="Radial"
          code="<Radial arrows='in' | 'out' />"
          note="A centre and the surfaces around it. The arrow direction is the whole argument: pointing in, the traveler is being pulled at by scattered surfaces; pointing out, you are the source they all draw from. `pulse` steps the emphasised node up while the rest step down, on a loop."
          surfaces={['navy', 'capitol', 'white']}
        >
          {s => (
            <Canvas surface={s}>
              <Radial
                surface={s}
                arrows="in"
                pulse
                width={760}
                height={440}
                center={{ label: 'Traveler' }}
                nodes={[...SAMPLE.radialNodes]}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Pipeline"
          code="<Pipeline numbered />"
          note="Steps joined by the brand's dotted travel line — a section map, or the physical route a crawler takes through a site."
          surfaces={['capitol', 'mist', 'white']}
        >
          {s => (
            <Canvas surface={s}>
              <Pipeline surface={s} numbered steps={[...SAMPLE.pipeline]} />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Pipeline · vertical"
          code={'<Pipeline direction="vertical" />'}
          note="The same route turned through ninety degrees, for a narrow column. The step labels get a full line each instead of being squeezed to two words, and the descent reads as a sequence rather than a row of boxes."
          surfaces={['mist', 'white', 'navy']}
        >
          {s => (
            <Canvas surface={s}>
              <Pipeline surface={s} direction="vertical" size="sm" steps={[...SAMPLE.pipeline]} />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Fan-out"
          code="<FanOut tiers={…} />"
          note="One traveler sentence at the top and the spread of searches the model actually ran underneath. The queries are monospace because they are machine artefacts — setting them in the brand face would quietly make them look like copy we wrote. Cards deal one per click."
          surfaces={['white', 'mist']}
        >
          {s => (
            <Canvas surface={s}>
              <FanOut
                surface={s}
                prompt="Where should we hold our next big convention — somewhere mid-size and affordable?"
                promptCaption="The traveler's prompt · one sentence"
                highlight={['official site', '"square feet"', '2024', '2025']}
                tiers={SAMPLE.fanTiers.map(t => [...t])}
                more="+11 more"
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Rings"
          code="<Rings bands={…} />"
          note="Concentric bands around a destination's own name. The geometry is the claim: control is a radius. Bands draw from the inside out, so the audience watches the distance grow."
          surfaces={['navy', 'capitol', 'white']}
        >
          {s => (
            <Canvas surface={s}>
              <Rings
                surface={s}
                size={430}
                core={{ label: 'Whistler', sub: 'named · recall · control' }}
                bands={[...SAMPLE.bands]}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Big compare"
          code="<BigCompare factor='21×' />"
          note="Two numbers and the distance between them. The before number takes the faint tone and the after number the accent — a matched pair of bright numbers would flatten a 21× difference into a comparison of two facts."
          surfaces={['coral', 'navy', 'white']}
        >
          {s => (
            <Canvas surface={s}>
              <BigCompare
                surface={s}
                factor="21×"
                before={{
                  kicker: 'Before they name you',
                  value: 1.4,
                  suffix: '%',
                  decimals: 1,
                  label: 'of category-question citations land on your website',
                }}
                after={{
                  kicker: 'After they name you',
                  value: 29.1,
                  suffix: '%',
                  decimals: 1,
                  label: 'of destination-question citations',
                }}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Loop"
          code="<Loop feedback='…' />"
          note="A left-to-right chain that curves back on itself. A straight chain would only show causation; the return arc is what makes it a trap you can be stuck outside of."
          surfaces={['white', 'mist', 'navy']}
        >
          {s => (
            <Canvas surface={s}>
              <Loop
                surface={s}
                width={1380}
                feedback="and the answer becomes tomorrow's memory"
                nodes={[...SAMPLE.loop]}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Stack"
          code="<Stack inputs={…} />"
          note="One word on the left, the things that make it up arriving one per click on the right, each landing against a rail so the stack visibly accumulates."
          surfaces={['sky', 'capitol', 'white']}
        >
          {s => (
            <Canvas surface={s}>
              <Stack
                surface={s}
                kicker="One number, many inputs"
                total="Visibility"
                note="A metric we've never been able to track before."
                inputs={[...SAMPLE.stackInputs]}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Versus"
          code="<Versus left={…} right={…} />"
          note="The same thing in two modes. Not a symmetrical comparison — the right panel takes the accent rule and the heavier weight, because a transformation should say which way it runs."
          surfaces={['white', 'mist']}
        >
          {s => (
            <Canvas surface={s}>
              <Versus
                surface={s}
                left={{
                  title: 'The salesperson',
                  question: 'Best beach towns in Florida',
                  points: ['Sells you a shortlist', 'Leans on awards & proof', 'Praises everyone: 97% positive'],
                }}
                right={{
                  title: 'The investigator',
                  question: 'Is Fort Myers worth it in October?',
                  points: ['Does due diligence', 'Goes to the official source', 'Criticism arrives'],
                }}
              />
            </Canvas>
          )}
        </Specimen>

        {/* ══ 08 Panels ════════════════════════════════════════ */}
        <Group
          n="08"
          title="Panels"
          blurb="The small parts that fill a column. A callout is a box with a sentence in it and stays that cheap; the diagrams above are allowed to be expensive."
        />

        <Specimen
          name="Callout"
          code="<Callout variant='plain' | 'invert' />"
          note="Plain is evidence and sits in the flow; invert is the conclusion drawn from it and stops the eye. One invert per slide, or it stops meaning anything."
          surfaces={['white', 'mist', 'navy', 'capitol', 'coral']}
        >
          {s => (
            <Canvas surface={s}>
              <div className="flex flex-col gap-5">
                <Callout surface={s} title="1 · The knowledge base">
                  A compressed memory of the whole web — including everything it ever read about your
                  destination. Frozen at a cutoff date.
                </Callout>
                <Callout surface={s} variant="invert" size="lg">
                  We stop competing for the click and start supplying the answer.
                </Callout>
                <Callout surface={s} variant="quiet" size="sm">
                  A quiet aside — context the room can read but does not need read out.
                </Callout>
              </div>
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Plain list" code="<PlainList items={…} />" surfaces={['white', 'mist', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <PlainList
                surface={s}
                title="The facts only you hold"
                items={[
                  'Access & logistics — how to get here, get around, park',
                  'Honest cost & seasonality',
                  'Live status — openings, closures, conditions, recovery',
                ]}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Numbered list"
          code="<PlainList numbered items={…} />"
          note="The same list with counted markers instead of em-dashes. Reach for it when the room is meant to be able to hold the length — seven things, finite, none of them optional — rather than read a set of examples."
          surfaces={['mist', 'white', 'navy']}
        >
          {s => (
            <Canvas surface={s}>
              <PlainList
                surface={s}
                numbered
                size="sm"
                items={[
                  'robots.txt — the doorman: which bots may enter, and where',
                  'Schema & HTML markup — machine labels on your facts',
                  'Server-side rendering — if it needs JS, many bots never see it',
                  'XML sitemap — the full index of what exists',
                ]}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Model rates"
          code="<ModelRates rows={…} />"
          note="One row per AI product: mark, name, and how often it actually goes and looks. The marks are drawn monochrome in the slide's ink — six brand colourways would each be off-palette, and the vendor SVGs ship gradients whose ids collide once two of them are inlined on one slide. The rate column holds strings because half these values are architecture, not measurement."
          surfaces={['mist', 'white', 'navy']}
        >
          {s => (
            <Canvas surface={s}>
              <ModelRates
                surface={s}
                title="How often each one actually goes and looks"
                rows={[
                  { mark: 'perplexity', name: 'Perplexity', rate: 'Every query', note: 'retrieval is the product' },
                  { mark: 'chatgpt', name: 'ChatGPT', rate: '18–35%', highlight: true, note: 'intent decides' },
                  { mark: 'claude', name: 'Claude', rate: 'Rarely', note: 'internal knowledge first' },
                ]}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Data table"
          code="<DataTable rows={…} numeric={[2]} />"
          note="Deliberately plain: a rule under the header, a hairline between rows, and one weight of emphasis for the row the argument turns on."
          surfaces={['white', 'navy', 'mist']}
        >
          {s => (
            <Canvas surface={s}>
              <DataTable
                surface={s}
                columns={['#', 'Two-word phrase', 'Occurrences']}
                numeric={[2]}
                rows={SAMPLE.tableRows.map(r => ({ ...r, cells: [...r.cells] }))}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Search lines"
          code="<SearchLines highlight={…} />"
          note="Bot searches quoted verbatim, in monospace, with the fragment being pointed at picked out in the accent."
          surfaces={['white', 'mist', 'navy']}
        >
          {s => (
            <Canvas surface={s}>
              <SearchLines
                surface={s}
                lines={[...SAMPLE.searchLines]}
                highlight={['official site', '"square feet"', '2024 2025', '2024']}
              />
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Sticker"
          code="<Sticker />"
          note="A question the speaker is holding open rather than answering. Pinned to a divider, tilted, with a hard shadow."
          surfaces={['capitol', 'navy', 'white']}
        >
          {s => (
            <Canvas surface={s}>
              <Sticker surface={s}>Are we tracking the destination — or the DMO?</Sticker>
            </Canvas>
          )}
        </Specimen>

        <Specimen name="Stat tiles" code="<StatTiles tiles={…} />" surfaces={['capitol', 'white', 'navy']}>
          {s => (
            <Canvas surface={s}>
              <div className="flex flex-col gap-10">
                <StatTiles
                  surface={s}
                  tiles={[
                    { value: '10.6', label: 'searches behind every destination question' },
                    { value: '1,115', label: 'bot searches for "official site"' },
                    { value: '43.5%', label: 'of searches check your rivals' },
                  ]}
                />
                <StatTiles
                  surface={s}
                  tiles={[
                    { value: 'Share of voice', wordy: true, label: 'how often you appear in the answers' },
                    { value: 'Brand perception', wordy: true, label: 'what the models believe you are' },
                  ]}
                />
              </div>
            </Canvas>
          )}
        </Specimen>

        <Specimen
          name="Big stat"
          code="<BigStat value={10.6} />"
          note="One number at column scale. Numeric values count up — several of these are findings the room is meant to disbelieve for a second, and a number that arrives rather than appears buys that second."
          surfaces={['navy', 'white', 'mist']}
        >
          {s => (
            <Canvas surface={s}>
              <BigStat
                surface={s}
                value={10.6}
                decimals={1}
                label="searches run per destination question"
                note="17,272 searches · 1,628 prompts · 14 DMOs"
              />
            </Canvas>
          )}
        </Specimen>

        {/* ══ Blank ════════════════════════════════════════════ */}
        <Group
          n="09"
          title="Blank slide"
          blurb="The escape hatch. A bare canvas with the chrome, for the one slide a template cannot express — reach for it rarely, and if you reach for it twice, add a block instead."
        />

        <Specimen name="Blank slide" code="<Slide surface='white' />" surfaces={['white', 'navy', 'sky']}>
          {s => (
            <Slide surface={s} number={12} section="Section name">
              <div className="flex h-full items-center justify-center">
                <p className={`font-gotham text-[22px] ${tone(s).faint}`}>Anything, inside the standard gutter.</p>
              </div>
            </Slide>
          )}
        </Specimen>
      </main>

      <footer className="border-t border-esto-white/15 px-8 py-14 md:px-16">
        <EstoLogo variant="white" width={150} bare />
        <p className="font-gotham mt-6 max-w-2xl text-[14px] leading-relaxed text-esto-white/50">
          ESTO 2026 branding is the property of U.S. Travel Association. This library implements their brand
          guide for one presentation and is not an official U.S. Travel asset.
        </p>
      </footer>
    </div>
  )
}

/* ── small pieces ───────────────────────────────────────────────────────── */

function SpecTitle({
  name,
  code,
  note,
  controls,
}: {
  name: string
  code: string
  note?: string
  controls?: ReactNode
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-5 border-b-[3px] border-esto-sky pb-3">
      <div>
        <h3 className="font-citrus uppercase leading-none text-[30px] text-esto-white">{name}</h3>
        {note && <p className="font-gotham mt-2 max-w-3xl text-[14px] leading-snug text-esto-white/60">{note}</p>}
      </div>
      <div className="flex items-center gap-4">
        {controls}
        <code className="hidden shrink-0 bg-esto-sky/15 px-3 py-1.5 font-mono text-[11px] text-esto-sky md:block">
          {code}
        </code>
      </div>
    </div>
  )
}

function LogoCell({ label, bg, children }: { label: string; bg: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-esto-white/15">
      <div className={`flex h-48 items-center justify-center ${bg}`}>{children}</div>
      <p className="bg-esto-white/[0.04] px-5 py-3 font-gotham font-black text-[11px] uppercase tracking-[0.16em] text-esto-white/60">
        {label}
      </p>
    </div>
  )
}

function Rule({ kind, text }: { kind: 'always' | 'never'; text: string }) {
  const isNever = kind === 'never'
  return (
    <div className={`flex gap-4 rounded-[20px] p-5 ${isNever ? 'bg-esto-red/15' : 'bg-esto-sky/15'}`}>
      <span
        className={`font-gotham font-black text-[11px] uppercase tracking-[0.16em] ${
          isNever ? 'text-esto-red' : 'text-esto-sky'
        }`}
      >
        {isNever ? 'Never' : 'Always'}
      </span>
      <p className="font-gotham text-[14px] leading-snug text-esto-white/75">{text}</p>
    </div>
  )
}
