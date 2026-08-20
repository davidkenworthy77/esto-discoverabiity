import { motion } from 'framer-motion'
import { EASE } from './motion'
import { tone, useSurface, type Surface } from './theme'

/* ══════════════════════════════════════════════════════════════════════════
   BRAND MARKS

   The logo, the wayfinder pin, the dotted rule and the "Ideas That Travel"
   curve. Everything here is drawn as SVG rather than placed as an image, so it
   stays crisp at any size and can take a colourway — the raster originals from
   the client are kept alongside in public/esto/logo/ for anywhere a real file
   is required (email signatures, exports, third-party templates).

   Logo rules, brand guide p.3–4:
   · Full-colour primary is the default. Use the white lockup on any background
     that is not white or transparent.
   · Clear space on all sides ≥ the height of the wayfinder pin. `EstoLogo`
     enforces this itself — do not add negative margin to claw it back.
   · Never below 100px wide on digital.
   · Never rotate, stretch, recolour, or add a drop shadow.
   ══════════════════════════════════════════════════════════════════════════ */

/** The four inks the lockup is built from. */
interface LogoInk {
  /** "U.S. TRAVEL'S" */
  mark: string
  /** the "est" letterforms and the pin body */
  esto: string
  /** the dot inside the pin */
  dot: string
  /** the dotted baseline rule */
  rule: string
}

export type LogoVariant = 'primary' | 'white' | 'navy' | 'coral'

/**
 * Colourways. `primary` matches the client's supplied full-colour lockup;
 * `coral` matches the alternate artwork in public/esto/logo/esto-logo-coral.svg
 * and keeps that file's own inks rather than snapping them to the palette.
 */
const INKS: Record<LogoVariant, LogoInk> = {
  primary: { mark: '#00AEEF', esto: '#3256A6', dot: '#E64A34', rule: '#003055' },
  white: { mark: '#FFFFFF', esto: '#FFFFFF', dot: '#003055', rule: '#FFFFFF' },
  navy: { mark: '#00AEEF', esto: '#003055', dot: '#E64A34', rule: '#003055' },
  coral: { mark: '#055098', esto: '#F04E37', dot: '#00AEEF', rule: '#F04E37' },
}

/**
 * Which lockup a given surface takes.
 *
 * The brand guide is blunt about this: the white lockup goes on any background
 * that is not white or transparent (p.3). Sky Blue is light enough to tempt you
 * into the full-colour version — don't; the capitol-blue letterforms disappear
 * into it and the sky-blue "U.S. Travel's" vanishes outright.
 */
export function logoVariantFor(surface: Surface): LogoVariant {
  return surface === 'white' || surface === 'mist' ? 'primary' : 'white'
}

interface EstoLogoProps {
  variant?: LogoVariant
  /** Rendered width in px. The brand minimum for digital is 100. */
  width?: number
  /** Suppress the enforced clear space — only for the style library. */
  bare?: boolean
  className?: string
}

/**
 * The ESTO 2026 lockup: "U.S. TRAVEL'S" over "est" + the wayfinder pin, on a
 * dotted rule. Traced from the client's own artwork, so the letterforms are
 * theirs — only the inks are ours to choose.
 */
export function EstoLogo({ variant = 'primary', width = 200, bare = false, className = '' }: EstoLogoProps) {
  const ink = INKS[variant]
  // The pin is 78 units tall in a 120.6-unit artboard; clear space is one pin
  // height on every side, expressed as a share of the rendered width.
  const pad = bare ? 0 : width * (78 / 223) * 0.55

  return (
    <div className={className} style={{ padding: pad }}>
      <svg
        viewBox="0 0 223 120.6"
        width={width}
        height={(width * 120.6) / 223}
        role="img"
        aria-label="U.S. Travel's ESTO 2026"
        style={{ display: 'block' }}
      >
        {/* wayfinder pin */}
        <path
          fill={ink.esto}
          d="M223,71.2c-0.7-15.9-14-28.6-30.1-28.5c-16,0.1-28.9,12.8-29.6,28.6c-0.1,0.3,0.1,4.3,0.3,5.8 c0.4,2.9,1.3,5.6,2.5,8.2c7.6,18.5,27.4,35.3,27.4,35.3s19.1-16.7,26.6-35.1c1.5-3.2,2.5-6.7,2.8-10.4C223,74.1,223.1,71.5,223,71.2 z M193.1,98.1c-13.8,0-24.9-11.2-24.9-24.9s11.1-24.9,24.9-24.9c13.8,0,24.9,11.1,24.9,24.9S206.9,98.1,193.1,98.1z"
        />
        <path
          fill={ink.dot}
          d="M186.4,73.3L186.4,73.3c0-4,2.9-7.4,7.2-7.4s7.2,3.4,7.2,7.3v0c0,3.9-2.9,7.3-7.2,7.3S186.4,77.2,186.4,73.3z"
        />

        {/* dotted baseline */}
        <g fill="none" stroke={ink.rule} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="1.4" y1="119.3" x2="1.4" y2="119.3" />
          <line strokeDasharray="0,5.1675" x1="6.6" y1="119.3" x2="14.3" y2="119.3" />
          <line strokeDasharray="0,5.1675" x1="16.9" y1="119.3" x2="184.8" y2="119.3" />
          <line x1="187.4" y1="119.3" x2="187.4" y2="119.3" />
        </g>

        {/* "U.S. TRAVEL'S" */}
        <g fill={ink.mark}>
          <path d="M1.8,12.2V1.8H5v10.3c0,3.4,1.7,5.2,4.6,5.2c2.8,0,4.5-1.7,4.5-5V1.8h3.2v10.3c0,5.4-3,8.1-7.8,8.1 C4.8,20.2,1.8,17.5,1.8,12.2z" />
          <path d="M20.7,16.4h3.4v3.5h-3.4V16.4z" />
          <path d="M27,17.3L29,15c1.7,1.5,3.5,2.3,5.7,2.3c2,0,3.2-0.9,3.2-2.3V15c0-1.3-0.7-2-4.1-2.8c-3.8-0.9-6-2.1-6-5.4v0 c0-3.1,2.6-5.2,6.2-5.2c2.6,0,4.7,0.8,6.6,2.3l-1.7,2.4c-1.6-1.2-3.3-1.9-4.9-1.9c-1.9,0-3,1-3,2.1v0c0,1.4,0.8,2,4.3,2.8 c3.8,0.9,5.8,2.3,5.8,5.3v0c0,3.4-2.7,5.4-6.5,5.4C31.8,20.2,29.2,19.2,27,17.3z" />
          <path d="M44.2,16.4h3.4v3.5h-3.4V16.4z" />
          <path d="M63.9,4.8h-5.7V1.8h14.7v2.9h-5.7v15.1h-3.2C63.9,19.9,63.9,4.8,63.9,4.8z" />
          <path d="M74,6.3h3.1v3.1C78,7.3,79.6,5.9,82,6v3.3h-0.2c-2.7,0-4.7,1.8-4.7,5.4v5.2H74V6.3z" />
          <path d="M92.4,19.9v-1.7c-0.9,1.1-2.3,2-4.4,2c-2.6,0-4.9-1.5-4.9-4.2v0c0-3,2.3-4.5,5.5-4.5c1.7,0,2.7,0.2,3.8,0.6 v-0.3c0-1.9-1.2-2.9-3.4-2.9c-1.5,0-2.7,0.3-3.9,0.9l-0.8-2.5c1.5-0.7,3-1.1,5.2-1.1c4,0,6,2.1,6,5.8v8.1L92.4,19.9L92.4,19.9z M92.5,14.2c-0.8-0.3-1.9-0.5-3.1-0.5c-2,0-3.1,0.8-3.1,2.1v0c0,1.3,1.2,2,2.6,2c2.1,0,3.6-1.2,3.6-2.9 C92.5,15,92.5,14.2,92.5,14.2z" />
          <path d="M97.4,6.3h3.4l3.7,10l3.7-10h3.3L105.8,20H103L97.4,6.3z" />
          <path d="M112.6,13.1L112.6,13.1c0-3.9,2.8-7.2,6.7-7.2c4.3,0,6.5,3.4,6.5,7.3c0,0.3,0,0.6-0.1,0.9h-10 c0.3,2.2,1.9,3.5,3.9,3.5c1.5,0,2.6-0.6,3.7-1.6l1.8,1.6c-1.3,1.5-3.1,2.6-5.6,2.6C115.6,20.2,112.6,17.3,112.6,13.1z M122.7,12.1 c-0.2-2-1.4-3.6-3.5-3.6c-1.9,0-3.3,1.5-3.5,3.6H122.7z" />
          <path d="M129.1,1h3.1v18.9h-3.1V1z" />
          <path d="M135.4,7.8c1.6-0.3,2.3-1.1,2.2-2.4h-1.3V1.8h3.4v3c0,2.9-1.4,4.1-4,4.3L135.4,7.8z" />
          <path d="M141.6,18.1L143,16c1.5,1.1,3.1,1.7,4.5,1.7c1.3,0,2.1-0.6,2.1-1.5v0c0-1.1-1.4-1.4-3.1-1.9 c-2-0.6-4.3-1.4-4.3-4v0c0-2.6,2.1-4.2,4.9-4.2c1.7,0,3.6,0.6,5,1.5l-1.2,2.2c-1.3-0.8-2.7-1.3-3.9-1.3c-1.2,0-1.9,0.6-1.9,1.4v0 c0,1,1.5,1.4,3.1,1.9c2,0.6,4.2,1.5,4.2,4v0c0,2.9-2.2,4.3-5.1,4.3C145.5,20.2,143.3,19.5,141.6,18.1z" />
        </g>

        {/* "est" */}
        <g fill={ink.esto}>
          <path d="M1.4,72.2V72c0-16.3,11.4-29.3,26.6-29.3c15.7,0,25.8,12.8,25.8,29.4c0,1,0,1.3-0.1,2.2H7.1 c1,14,11,22.1,22,22.1c8.7,0,14.6-3.8,19.3-8.8l3.7,3.3c-5.7,6.2-12.4,10.6-23.2,10.6C14.2,101.5,1.4,89.7,1.4,72.2z M48,69.4 c-0.8-11.3-7.3-21.8-20.2-21.8C16.7,47.6,8.1,57,7.1,69.4H48z" />
          <path d="M64.7,93.1l3.2-4.3c6.2,4.7,13,7.4,20.2,7.4c7.6,0,13.5-4.2,13.5-10.7v-0.2c0-6.6-7.1-9-14.9-11.2 c-9.1-2.6-19.3-5.4-19.3-15.4v-0.2c0-9,7.6-15.5,18.5-15.5c6.7,0,14.3,2.4,19.9,6.2l-2.9,4.5C97.8,50.2,91.7,48,85.7,48 C78,48,73,52.2,73,57.8V58c0,6.3,7.6,8.6,15.6,10.9c9,2.5,18.5,5.8,18.5,15.7v0.2c0,10-8.6,16.4-19.4,16.4 C79.6,101.3,70.6,98,64.7,93.1z" />
          <path d="M127.6,85.7V49h-14.1v-5h14.1V27.5h5.4V44h15.2v5H133v36.2c0,8,4.7,10.9,11.2,10.9c2.8,0,5.1-0.6,8.3-2v5.1 c-2.9,1.3-5.6,2-9.1,2C134.7,101.1,127.6,96.4,127.6,85.7z" />
        </g>
      </svg>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

interface PinProps {
  size?: number
  surface?: Surface
  /** Overrides the surface accent, e.g. "text-esto-white". */
  color?: string
  className?: string
}

/**
 * The wayfinder pin on its own — the one shape lifted out of the logo that the
 * brand allows as a graphic element. Use it as a list bullet, a map marker or a
 * step counter. Never as a stand-in for the full lockup.
 *
 * Both shapes are `currentColor`, so the colour comes from a text class and can
 * never drift off-palette.
 */
export function WayfinderPin({ size = 24, surface, color, className = '' }: PinProps) {
  const t = tone(useSurface(surface))
  return (
    <svg
      viewBox="163 42 60 78.6"
      width={size}
      height={(size * 78.6) / 60}
      aria-hidden="true"
      className={`shrink-0 ${color ?? t.accent} ${className}`}
    >
      <path
        fill="currentColor"
        d="M223,71.2c-0.7-15.9-14-28.6-30.1-28.5c-16,0.1-28.9,12.8-29.6,28.6c-0.1,0.3,0.1,4.3,0.3,5.8 c0.4,2.9,1.3,5.6,2.5,8.2c7.6,18.5,27.4,35.3,27.4,35.3s19.1-16.7,26.6-35.1c1.5-3.2,2.5-6.7,2.8-10.4C223,74.1,223.1,71.5,223,71.2 z M193.1,98.1c-13.8,0-24.9-11.2-24.9-24.9s11.1-24.9,24.9-24.9c13.8,0,24.9,11.1,24.9,24.9S206.9,98.1,193.1,98.1z"
      />
      <circle cx="193.2" cy="73.3" r="7.2" fill="currentColor" />
    </svg>
  )
}

interface DottedRuleProps {
  surface?: Surface
  /** Overrides the surface accent, e.g. "text-esto-white/40". */
  color?: string
  className?: string
}

/**
 * The dotted rule from under the logo, promoted to a divider. It is the brand's
 * quiet way of saying "travel" — use it to separate, never to underline text
 * (the guide bans underlines outright).
 */
export function DottedRule({ surface, color, className = '' }: DottedRuleProps) {
  const t = tone(useSurface(surface))
  return (
    <div
      // Colour and layout are separate props on purpose: passing a spacing
      // class used to silently drop the accent, and a rule with no colour is
      // invisible rather than wrong-looking, so nobody noticed.
      className={`h-[3px] w-full ${color ?? t.accent} ${className}`}
      style={{
        backgroundImage: 'radial-gradient(circle, currentColor 1.5px, transparent 1.6px)',
        backgroundSize: '12px 3px',
        backgroundRepeat: 'repeat-x',
      }}
      aria-hidden="true"
    />
  )
}

interface IdeasThatTravelProps {
  /** Words to run along the curve. Keep it to the brand line unless told. */
  text?: string
  surface?: Surface
  width?: number
  className?: string
  delay?: number
}

/**
 * "Ideas That Travel" set on a curve — the brand's texture device (p.8). Reach
 * for it when a flat colour or a scenic shot needs movement, not as decoration
 * on an already-busy slide. One per slide, at most.
 */
export function IdeasThatTravel({
  text = 'ideas that travel · ideas that travel · ',
  surface,
  width = 620,
  className = '',
  delay = 0.3,
}: IdeasThatTravelProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const id = `itt-${s}-${width}`
  return (
    <motion.svg
      initial={{ opacity: 0, rotate: -4 }}
      animate={{ opacity: 1, rotate: 0 }}
      transition={{ duration: 1.1, ease: EASE, delay }}
      viewBox="0 0 600 200"
      width={width}
      height={(width * 200) / 600}
      aria-hidden="true"
      className={className}
    >
      <path id={id} d="M10,150 Q300,10 590,150" fill="none" />
      <text className={`${t.accent} fill-current font-citrus uppercase`} fontSize="46" letterSpacing="0.02em">
        <textPath href={`#${id}`} startOffset="0%">
          {text}
        </textPath>
      </text>
    </motion.svg>
  )
}
