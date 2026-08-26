import type { ReactNode } from 'react'
import { EstoLogo, logoVariantFor } from './kit/Brand'
import { MmgyLogo } from './kit/MmgyLogo'
import { tone, SurfaceContext, type Surface } from './kit/theme'

/**
 * THE CANVAS.
 *
 * Every slide is exactly 1600 × 900 CSS pixels and is scaled to fit whatever
 * it is shown on. That is the one decision this whole deck rests on: because
 * the canvas is fixed, a size written in a block ("text-[120px]") means the
 * same thing on a laptop, on a 4K ballroom screen and in the PDF. Nothing
 * reflows, so nothing surprises you thirty seconds before you present.
 *
 * The cost is that slides do not adapt to a phone — they letterbox instead.
 * For a conference deck that is the right trade.
 */
export const CANVAS = { w: 1600, h: 900 } as const

/** The standard margin. Full-bleed layouts opt out with `pad={false}`. */
export const GUTTER = { x: 110, y: 84 } as const

/** Bottom margin when the logo and slide number are showing — they sit in the
 *  footer band, and content must not run underneath them. */
export const CHROME_GUTTER = 156

interface SlideProps {
  children: ReactNode
  surface?: Surface
  /** Apply the standard gutter. Off for arc, split and full-bleed layouts. */
  pad?: boolean
  /** Show the logo and slide number. Off for the title slide. */
  chrome?: boolean
  /** 1-based, printed bottom right. */
  number?: number
  /** Section name, printed alongside the number. */
  section?: string
  /**
   * Which half of the footer the chrome sits in.
   *
   * `full` puts the logo bottom-left and the number bottom-right, which is
   * right for any slide with a single background. A split layout has two
   * grounds and the corners land on different colours — `left` or `right`
   * keeps both marks on the half that reads.
   */
  chromeSide?: 'full' | 'left' | 'right'
  className?: string
}

/**
 * One slide. Give it a surface and some blocks; it handles the frame.
 *
 * The logo colourway follows the surface automatically — white lockup on any
 * background that is not white, per the brand guide (p.3).
 */
export function Slide({
  children,
  surface = 'white',
  pad = true,
  chrome = true,
  number,
  section,
  chromeSide = 'full',
  className = '',
}: SlideProps) {
  const t = tone(surface)

  return (
    <section
      className={`relative shrink-0 overflow-hidden print-slide ${t.bg} ${className}`}
      style={{ width: CANVAS.w, height: CANVAS.h }}
    >
      <SurfaceContext.Provider value={surface}>
        <div
          className="relative flex h-full w-full flex-col"
          style={
            pad
              ? {
                  padding: `${GUTTER.y}px ${GUTTER.x}px`,
                  paddingBottom: chrome ? CHROME_GUTTER : GUTTER.y,
                }
              : undefined
          }
        >
          {children}
        </div>
      </SurfaceContext.Provider>

      {chrome && (
        <div
          className="pointer-events-none absolute bottom-9 flex items-end justify-between"
          style={CHROME_INSET[chromeSide]}
        >
          {/* The client's mark leads; ours follows, half its size and in the
              slide's own ink. The deck is U.S. Travel's brand and the agency
              credit has to read as a credit, not as a second logo competing
              with the first — see MmgyLogo for why it is never orange here. */}
          <div className="flex items-end gap-5">
            <EstoLogo variant={logoVariantFor(surface)} width={120} bare />
            <span className={`mb-[6px] block h-7 w-px ${t.faint} bg-current opacity-30`} />
            <div className="mb-[6px] flex items-center gap-2">
              <span className={`font-gotham font-black text-[9px] uppercase tracking-[0.16em] ${t.faint}`}>
                Research by
              </span>
              <MmgyLogo width={40} surface={surface} title="MMGY" />
            </div>
          </div>
          <div className="flex items-baseline gap-5 pb-2">
            {section && (
              <span className={`font-gotham font-black text-[12px] uppercase tracking-[0.18em] ${t.faint}`}>
                {section}
              </span>
            )}
            {number !== undefined && (
              <span className={`font-citrus text-[26px] leading-none ${t.accent}`}>
                {String(number).padStart(2, '0')}
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

/** Left and right edges of the footer band, per `chromeSide`. */
const CHROME_INSET = {
  full: { left: GUTTER.x, right: GUTTER.x },
  left: { left: GUTTER.x, right: CANVAS.w / 2 + GUTTER.x / 2 },
  right: { left: CANVAS.w / 2 + GUTTER.x / 2, right: GUTTER.x },
} as const
