import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE } from './motion'
import { tone, useSurface, type Surface } from './theme'

/* ══════════════════════════════════════════════════════════════════════════
   TYPE PRIMITIVES

   Brand guide, p.6–7:
   · Headlines are Citrus Gothic Solid, UPPERCASE, under six words.
   · No tracking, and leading equal to the font size — hence `leading-none`
     and `tracking-normal` on every headline here. Do not override them.
   · Everything else is Gotham. Book for body; Medium/Bold/Black for emphasis.
   · Emphasis comes from weight, size and colour. Never an underline, never a
     drop shadow.
   ══════════════════════════════════════════════════════════════════════════ */

interface EyebrowProps {
  children: ReactNode
  surface?: Surface
  /** Hide the leading pin. */
  noPin?: boolean
  delay?: number
  className?: string
}

/**
 * The small label above a headline — Gotham Black, tracked, all caps, in the
 * surface's accent, led by the wayfinder pin.
 */
export function Eyebrow({ children, surface, noPin = false, delay = 0, className = '' }: EyebrowProps) {
  const t = tone(useSurface(surface))
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      className={`flex items-center gap-3 ${className}`}
    >
      {!noPin && <span className={`block h-[4px] w-9 shrink-0 ${t.accentBg}`} />}
      <span className={`font-gotham font-black text-[15px] tracking-[0.18em] uppercase ${t.accent}`}>{children}</span>
    </motion.div>
  )
}

interface HeadlineProps {
  children: ReactNode
  surface?: Surface
  /**
   * `xl` for a slide's hero line, `lg` for a section head, `md` inside a block.
   *
   * A number sets an exact pixel size. Reach for it only when a specific line
   * has to break in a specific place — a closing line whose two sentences are a
   * parallel pair reads badly if the first one wraps and orphans a word. The
   * canvas is fixed, so a px value here is as deterministic as a token.
   */
  size?: 'xl' | 'lg' | 'md' | 'sm' | number
  align?: 'left' | 'center'
  delay?: number
  className?: string
}

const HEADLINE_SIZE = {
  xl: 'text-[120px]',
  lg: 'text-[76px]',
  md: 'text-[52px]',
  sm: 'text-[36px]',
} as const

/**
 * The brand headline. Citrus Gothic, uppercase, leading equal to the type size.
 *
 * Keep it under six words — the treatment loses its impact past that, and at
 * `xl` a seventh word will not fit the canvas anyway.
 */
export function Headline({
  children,
  surface,
  size = 'lg',
  align = 'left',
  delay = 0.15,
  className = '',
}: HeadlineProps) {
  const t = tone(useSurface(surface))
  const exact = typeof size === 'number'
  return (
    <motion.h2
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, ease: EASE, delay }}
      style={exact ? { fontSize: size } : undefined}
      className={`font-citrus uppercase leading-none tracking-normal ${exact ? '' : HEADLINE_SIZE[size]} ${
        align === 'center' ? 'text-center' : ''
      } ${t.text} ${className}`}
    >
      {children}
    </motion.h2>
  )
}

interface HlProps {
  children: ReactNode
  surface?: Surface
  /** Pick a specific ink instead of the surface's accent. */
  className?: string
}

/**
 * Highlights part of a headline in the surface's legal accent colour — the
 * brand's sanctioned way of adding emphasis (p.6). Wrap words, not whole lines.
 */
export function Hl({ children, surface, className }: HlProps) {
  const t = tone(useSurface(surface))
  return <span className={className ?? t.accent}>{children}</span>
}

interface SublineProps {
  children: ReactNode
  surface?: Surface
  size?: 'lg' | 'md' | 'sm'
  align?: 'left' | 'center'
  delay?: number
  className?: string
}

const SUBLINE_SIZE = {
  lg: 'text-[26px] leading-[1.35]',
  md: 'text-[20px] leading-[1.45]',
  sm: 'text-[16px] leading-[1.5]',
} as const

/** Supporting copy under a headline. Gotham Book, title-case, never uppercase. */
export function Subline({
  children,
  surface,
  size = 'md',
  align = 'left',
  delay = 0.4,
  className = '',
}: SublineProps) {
  const t = tone(useSurface(surface))
  return (
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      className={`font-gotham ${SUBLINE_SIZE[size]} ${align === 'center' ? 'text-center' : ''} ${t.subtext} ${className}`}
    >
      {children}
    </motion.p>
  )
}

interface SectionHeadingProps {
  title: ReactNode
  eyebrow?: string
  subline?: ReactNode
  surface?: Surface
  size?: HeadlineProps['size']
  align?: 'left' | 'center'
  className?: string
}

/** Eyebrow + headline + subline, staggered. The default way to open a block. */
export function SectionHeading({
  title,
  eyebrow,
  subline,
  surface,
  size = 'lg',
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`flex flex-col ${align === 'center' ? 'items-center' : 'items-start'} ${className}`}>
      {eyebrow && (
        <Eyebrow surface={surface} delay={0.05} className="mb-7">
          {eyebrow}
        </Eyebrow>
      )}
      <Headline surface={surface} size={size} align={align}>
        {title}
      </Headline>
      {subline && (
        <Subline surface={surface} align={align} className="mt-7 max-w-[820px]">
          {subline}
        </Subline>
      )}
    </div>
  )
}
