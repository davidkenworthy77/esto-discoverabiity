import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Slide } from './Slide'
import { EASE } from './kit/motion'
import { ArcFrame, FullBleedStatement, Photo } from './kit/Media'
import { EstoLogo, IdeasThatTravel, DottedRule, logoVariantFor } from './kit/Brand'
import { Eyebrow, Headline, Subline } from './kit/Type'
import { ContentsList, type ContentsItem } from './kit/Blocks'
import { Button } from './kit/Button'
import { tone, type Surface } from './kit/theme'

/**
 * SLIDE TEMPLATES — whole slides, not blocks.
 *
 * Each one is a composition the deck reuses verbatim: the title, the section
 * dividers, the agenda, the statement, the close. They exist so those five
 * slides look identical every time they appear, which is most of what "on
 * brand" means in practice.
 *
 * Anything more particular than these is built from the blocks in
 * `components/kit` inside a plain `<Slide>`.
 */

/* ── Title ───────────────────────────────────────────────────────────────── */

interface TitleSlideProps {
  title: ReactNode
  subtitle?: ReactNode
  /** Presenter, org, date — the small print under the rule. */
  meta?: string[]
  photo?: string
  photoAlt?: string
  /** The circle's fill. White is the client's own title treatment. */
  surface?: Surface
  number?: number
}

/**
 * The title slide: a duotoned photograph with the arc punched out of it and the
 * title inside the circle. This is the client's own master, rebuilt.
 */
export function TitleSlide({
  title,
  subtitle,
  meta,
  photo,
  photoAlt = 'ESTO 2026, Philadelphia',
  surface = 'white',
  number,
}: TitleSlideProps) {
  const t = tone(surface)
  return (
    <Slide pad={false} chrome={false} number={number} surface={surface}>
      <ArcFrame src={photo} alt={photoAlt} arc="right" duotone="capitol" surface={surface}>
        <EstoLogo variant={logoVariantFor(surface)} width={190} bare className="mb-12" />
        <Headline surface={surface} size="lg" className="max-w-[620px]">
          {title}
        </Headline>
        {subtitle && (
          <Subline surface={surface} size="lg" className="mt-8 max-w-[560px]">
            {subtitle}
          </Subline>
        )}
        {meta && meta.length > 0 && (
          <>
            <DottedRule surface={surface} className="mt-12 max-w-[320px]" />
            <div className="mt-6 flex flex-col gap-1">
              {meta.map(m => (
                <span key={m} className={`font-gotham font-bold text-[16px] tracking-[0.04em] ${t.subtext}`}>
                  {m}
                </span>
              ))}
            </div>
          </>
        )}
      </ArcFrame>
    </Slide>
  )
}

/* ── Section divider ─────────────────────────────────────────────────────── */

interface SectionSlideProps {
  /** Two digits, printed big. Pass 0 to omit it — an appendix has no number. */
  index: number
  title: ReactNode
  subtitle?: ReactNode
  photo?: string
  surface?: Surface
  number?: number
}

/**
 * The chapter break. Arc rising from the bottom — the client's second master
 * layout — with the section number sitting above the title.
 */
export function SectionSlide({ index, title, subtitle, photo, surface = 'white', number }: SectionSlideProps) {
  const t = tone(surface)
  return (
    <Slide pad={false} chrome={false} number={number} surface={surface}>
      <ArcFrame src={photo} alt="" arc="bottom" duotone="navy" surface={surface}>
        {index > 0 && (
          <span className={`font-citrus leading-none text-[76px] ${t.accent}`}>
            {String(index).padStart(2, '0')}
          </span>
        )}
        <Headline surface={surface} size="lg" align="center" className="mt-4 max-w-[760px]">
          {title}
        </Headline>
        {subtitle && (
          <Subline surface={surface} align="center" className="mt-6 max-w-[620px]">
            {subtitle}
          </Subline>
        )}
      </ArcFrame>
    </Slide>
  )
}

/* ── Agenda ──────────────────────────────────────────────────────────────── */

interface AgendaSlideProps {
  items: ContentsItem[]
  eyebrow?: string
  title?: ReactNode
  surface?: Surface
  number?: number
  section?: string
}

export function AgendaSlide({
  items,
  eyebrow = 'Agenda',
  title = 'What we’ll cover',
  surface = 'mist',
  number,
  section,
}: AgendaSlideProps) {
  return (
    <Slide surface={surface} number={number} section={section}>
      <Eyebrow surface={surface}>{eyebrow}</Eyebrow>
      <Headline surface={surface} size="md" className="mt-6">
        {title}
      </Headline>
      <div className="flex flex-1 flex-col justify-center">
        <ContentsList items={items} surface={surface} columns={items.length > 6 ? 2 : 1} className="mt-10" />
      </div>
    </Slide>
  )
}

/* ── Statement ───────────────────────────────────────────────────────────── */

interface StatementSlideProps {
  title: ReactNode
  /** A small line above the statement, on the accent. */
  eyebrow?: string
  subline?: ReactNode
  /** Flat colour by default; pass a photo for the full-bleed treatment. */
  photo?: string
  surface?: Surface
  /** Adds the "Ideas That Travel" curve. Once or twice in a deck, no more. */
  curve?: boolean
  number?: number
  section?: string
}

/** One idea, the size of the room. The deck's full stop. */
export function StatementSlide({
  title,
  eyebrow,
  subline,
  photo,
  surface = 'capitol',
  curve = false,
  number,
  section,
}: StatementSlideProps) {
  if (photo) {
    return (
      <Slide pad={false} surface="navy" number={number} section={section}>
        <FullBleedStatement title={title} subline={subline} src={photo} ink="navy" />
      </Slide>
    )
  }
  return (
    <Slide surface={surface} number={number} section={section}>
      <div className="flex h-full flex-col justify-center">
        {/* The eyebrow leads by a beat so the room reads the setup before the
            statement lands, rather than both arriving at once. */}
        {eyebrow && (
          <Eyebrow surface={surface} className="mb-8">
            {eyebrow}
          </Eyebrow>
        )}
        <Headline surface={surface} size="xl" className="max-w-[1240px]">
          {title}
        </Headline>
        {subline && (
          <Subline surface={surface} size="lg" className="mt-10 max-w-[820px]">
            {subline}
          </Subline>
        )}
      </div>
      {curve && (
        <IdeasThatTravel
          surface={surface}
          width={520}
          className="pointer-events-none absolute bottom-16 right-0 opacity-90"
        />
      )}
    </Slide>
  )
}

/* ── Closing ─────────────────────────────────────────────────────────────── */

interface ClosingSlideProps {
  title?: ReactNode
  subline?: ReactNode
  /** Name, email, handle — whatever the room should write down. */
  contact?: string[]
  cta?: { label: string; href?: string }
  /**
   * A code for the room to scan, on the right.
   *
   * Always on a white card, whatever the slide is sitting on: a scanner needs
   * dark modules on a light ground and a quiet zone around them, and a code
   * nobody's phone can read is worse than no code at all.
   */
  qr?: { src: string; caption?: string }
  surface?: Surface
  number?: number
}

export function ClosingSlide({
  title = 'Thank you',
  subline,
  contact,
  cta,
  qr,
  surface = 'navy',
  number,
}: ClosingSlideProps) {
  const t = tone(surface)
  return (
    <Slide surface={surface} chrome={false} number={number}>
      <div className="flex h-full items-center gap-20">
      <div className="flex h-full flex-1 flex-col justify-center">
        <EstoLogo variant={logoVariantFor(surface)} width={210} bare className="mb-14" />
        <Headline surface={surface} size="xl">
          {title}
        </Headline>
        {subline && (
          <Subline surface={surface} size="lg" className="mt-9 max-w-[760px]">
            {subline}
          </Subline>
        )}
        {contact && contact.length > 0 && (
          <>
            <DottedRule surface={surface} className="mt-12 max-w-[300px]" />
            <div className="mt-6 flex flex-col gap-1">
              {contact.map(c => (
                <span key={c} className={`font-gotham text-[19px] ${t.subtext}`}>
                  {c}
                </span>
              ))}
            </div>
          </>
        )}
        {cta && (
          <div className="mt-12">
            <Button variant={surface === 'coral' ? 'onCoral' : 'primary'} href={cta.href}>
              {cta.label}
            </Button>
          </div>
        )}
      </div>

      {qr && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
          className="flex shrink-0 flex-col items-center rounded-[32px] bg-esto-white p-10"
        >
          {/* Sized for the back of a ballroom, not for a laptop. A dense code
              scanned from thirty feet needs every module it can get. */}
          <Photo
            src={qr.src}
            alt={qr.caption ?? 'Scan me'}
            placeholderLabel="QR code to come"
            duotone="none"
            className="h-[440px] w-[440px]"
          />
          {qr.caption && (
            <p className="font-gotham font-black mt-6 text-[15px] uppercase tracking-[0.16em] text-esto-navy">
              {qr.caption}
            </p>
          )}
        </motion.div>
      )}
      </div>
    </Slide>
  )
}
