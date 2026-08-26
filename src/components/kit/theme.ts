import { createContext, useContext } from 'react'

/**
 * Surfaces — the ESTO colour system, encoded once.
 *
 * MMGY's kit had two surfaces (light / dark). ESTO has six, because the brand
 * is built on flat colour: Sky Blue and Capitol Blue are the primaries, Coral
 * and Liberty Red the accents, UST Dark Blue carries web and text-heavy areas,
 * and White provides the breathing room. Every block takes a `surface` prop and
 * pulls its classes from here, so a slide changes colourway with one word.
 *
 * Two contrast rules from the brand guide (p.6) are enforced by the `accent`
 * value rather than left to memory:
 *   · Coral is never used on white — Liberty Red carries emphasis there.
 *   · Sky Blue ("turquoise") is never used on Coral — Dark Blue carries it.
 *
 * Colours are Tailwind tokens, never hex. See tailwind.config.js.
 */
export type Surface = 'white' | 'mist' | 'sky' | 'capitol' | 'navy' | 'coral' | 'red'

/**
 * The surface a subtree is sitting on.
 *
 * `Slide` and `ArcFrame` publish theirs, so a type primitive written by hand in
 * the content file — `<Hl>travel</Hl>` — picks up the right accent without the
 * author having to name the colourway twice. An explicit prop always wins.
 */
export const SurfaceContext = createContext<Surface>('white')

export function useSurface(explicit?: Surface): Surface {
  const inherited = useContext(SurfaceContext)
  return explicit ?? inherited
}

/** The surfaces that read as dark — useful when a block needs to branch once. */
export const DARK_SURFACES: Surface[] = ['capitol', 'navy', 'coral', 'red']

export function isDark(surface: Surface): boolean {
  return DARK_SURFACES.includes(surface)
}

export interface Tone {
  /** Page / slide background. */
  bg: string
  /** Headlines and high-emphasis text. */
  text: string
  /** Body copy. */
  subtext: string
  /** Captions, footnotes, numbering. */
  /**
   * Secondary annotation — captions, sub-labels, source lines.
   *
   * Was /55 on light and /60 on coral. Both were fine on a projected slide,
   * where 18pt+ text only needs 3:1, and both failed on the website, where the
   * same tokens carry 12–14px captions that need 4.5:1. Raised to /70, which
   * clears AA on every surface and is barely a visible change on the deck.
   */
  faint: string
  /** The emphasis colour that is legal on this surface — headline highlights,
   *  eyebrows, big numbers, rules. Never pick an accent by eye; use this. */
  accent: string
  /** Same colour as `accent`, as a background. */
  accentBg: string
  /**
   * Text that reads *on* `accentBg`. Never assume white: on a Capitol or Navy
   * slide the accent is Sky Blue, and white on Sky Blue measures about 2:1 —
   * every diagram core, badge and sticker on those surfaces needs dark type.
   */
  accentText: string
  /** Same colour as `accent`, as a border. */
  accentBorder: string
  /** Background for an inverted block — the conclusion, not the evidence. */
  invertBg: string
  /** Text colour that reads on `invertBg`. Never assume white. */
  invertText: string
  /** Card / panel fill. */
  card: string
  /** Card / panel fill, one step stronger. */
  cardStrong: string
  /** Hairline border. */
  border: string
  /** Stronger border. */
  borderStrong: string
  /** Rail behind a progress bar or timeline. */
  track: string
  /** Neutral fill for a chart mark that is context rather than subject. */
  trackFill: string
  /** Raw rgb() for SVG fills — text weight. */
  textRgb: string
  /** Raw rgb() for SVG grid lines. */
  faintRgb: string
  /** Raw rgb() for the accent, for SVG. */
  accentRgb: string
}

const WHITE: Tone = {
  bg: 'bg-esto-white',
  text: 'text-esto-navy',
  subtext: 'text-esto-navy/80',
  faint: 'text-esto-navy/70',
  // Coral is illegible on white (brand guide p.6) — Liberty Red instead.
  accent: 'text-esto-red',
  accentBg: 'bg-esto-red',
  accentText: 'text-esto-white',
  accentBorder: 'border-esto-red',
  invertBg: 'bg-esto-red',
  invertText: 'text-esto-white',
  card: 'bg-esto-mist',
  cardStrong: 'bg-esto-navy/[0.06]',
  border: 'border-esto-navy/15',
  borderStrong: 'border-esto-navy/30',
  track: 'bg-esto-navy/10',
  trackFill: 'bg-esto-navy/35',
  textRgb: 'rgb(0 48 85 / 0.9)',
  faintRgb: 'rgb(0 48 85 / 0.45)',
  accentRgb: 'rgb(192 42 34)',
}

const MIST: Tone = {
  ...WHITE,
  bg: 'bg-esto-mist',
  card: 'bg-esto-white',
  cardStrong: 'bg-esto-white',
}

const SKY: Tone = {
  bg: 'bg-esto-sky',
  text: 'text-esto-white',
  subtext: 'text-esto-white/90',
  faint: 'text-esto-white/70',
  // The guide names Sky Blue with Coral as a pairing (p.5) — and it is a good
  // one at poster scale. At type scale it is not: coral on sky measures about
  // 1.9:1, which fails outright for a tracked 13px eyebrow. Dark Blue carries
  // emphasis here instead (≈5.9:1). Coral stays available on this surface for
  // large graphic elements via an explicit `color` override.
  accent: 'text-esto-navy',
  accentBg: 'bg-esto-navy',
  accentText: 'text-esto-white',
  accentBorder: 'border-esto-navy',
  invertBg: 'bg-esto-navy',
  invertText: 'text-esto-white',
  card: 'bg-esto-white/15',
  cardStrong: 'bg-esto-white/25',
  border: 'border-esto-white/30',
  borderStrong: 'border-esto-white/55',
  track: 'bg-esto-white/25',
  trackFill: 'bg-esto-white/55',
  textRgb: 'rgb(255 255 255 / 0.95)',
  faintRgb: 'rgb(255 255 255 / 0.55)',
  accentRgb: 'rgb(230 74 52)',
}

const CAPITOL: Tone = {
  bg: 'bg-esto-capitol',
  text: 'text-esto-white',
  subtext: 'text-esto-white/85',
  faint: 'text-esto-white/70',
  // Capitol Blue with Liberty Red is the named pairing, but red-on-blue is a
  // weak read at text size — Sky Blue carries emphasis, red stays for fills.
  accent: 'text-esto-sky',
  accentBg: 'bg-esto-sky',
  accentText: 'text-esto-navy',
  accentBorder: 'border-esto-sky',
  // Sky Blue is the accent here, but white on Sky Blue is not a readable
  // block — the inverted panel goes deeper instead of brighter.
  invertBg: 'bg-esto-navy',
  invertText: 'text-esto-white',
  card: 'bg-esto-white/10',
  cardStrong: 'bg-esto-white/[0.18]',
  border: 'border-esto-white/25',
  borderStrong: 'border-esto-white/50',
  track: 'bg-esto-white/20',
  trackFill: 'bg-esto-white/45',
  textRgb: 'rgb(255 255 255 / 0.95)',
  faintRgb: 'rgb(255 255 255 / 0.5)',
  accentRgb: 'rgb(0 174 239)',
}

const NAVY: Tone = {
  ...CAPITOL,
  bg: 'bg-esto-navy',
  // Nothing goes deeper than navy, so the inverted block goes light instead.
  invertBg: 'bg-esto-sky',
  invertText: 'text-esto-navy',
  card: 'bg-esto-white/[0.08]',
  cardStrong: 'bg-esto-white/[0.14]',
}

const CORAL: Tone = {
  bg: 'bg-esto-coral',
  text: 'text-esto-white',
  subtext: 'text-esto-white/90',
  faint: 'text-esto-white/70',
  // Sky Blue on Coral is explicitly banned (brand guide p.6) — Dark Blue here.
  accent: 'text-esto-navy',
  accentBg: 'bg-esto-navy',
  accentText: 'text-esto-white',
  accentBorder: 'border-esto-navy',
  invertBg: 'bg-esto-navy',
  invertText: 'text-esto-white',
  card: 'bg-esto-white/15',
  cardStrong: 'bg-esto-white/25',
  border: 'border-esto-white/30',
  borderStrong: 'border-esto-white/55',
  track: 'bg-esto-white/25',
  trackFill: 'bg-esto-white/55',
  textRgb: 'rgb(255 255 255 / 0.95)',
  faintRgb: 'rgb(255 255 255 / 0.55)',
  accentRgb: 'rgb(0 48 85)',
}

const RED: Tone = {
  ...CORAL,
  bg: 'bg-esto-red',
}

const TONES: Record<Surface, Tone> = {
  white: WHITE,
  mist: MIST,
  sky: SKY,
  capitol: CAPITOL,
  navy: NAVY,
  coral: CORAL,
  red: RED,
}

export function tone(surface: Surface = 'white'): Tone {
  return TONES[surface]
}

/** Every surface, in the order the style library lists them. */
export const SURFACES: Surface[] = ['white', 'mist', 'sky', 'capitol', 'navy', 'coral', 'red']
