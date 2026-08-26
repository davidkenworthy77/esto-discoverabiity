import { useId } from 'react'
import { tone, useSurface, type Surface } from './theme'

/* ────────────────────────────────────────────────────────────────────────── */
/*  MMGY — the agency mark                                                    */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * The MMGY logo: a solid tile with MMGY knocked out of it.
 *
 * Two treatments, and which one you want depends on whose house you are in.
 *
 * `mono` draws the tile in the surface's own ink and punches the letterforms
 * through to transparent, so the mark takes the colour of whatever it sits on.
 * That is the treatment for the ESTO deck — this is U.S. Travel's brand and
 * MMGY orange is off-palette in it, sitting close enough to ESTO's coral and
 * Liberty Red to fight them. Mono reads as a credit line, which is what a
 * presenter's mark on a client-branded slide should be. Same rule the AI
 * product marks already follow.
 *
 * `brand` is the real thing, orange and all, for the website — which is MMGY's
 * own house and should look like it.
 *
 * The knockout is a mask rather than two fills, because a mask survives being
 * put on any background; two fills need to know the background colour and go
 * wrong the moment a surface changes. Note the mask id comes from `useId` —
 * SVG ids are global once inlined, so two marks on one page with a hard-coded
 * id silently share a mask. That has already happened once in this repo, with
 * the vendor gradients in the AI logos.
 */
interface MmgyLogoProps {
  variant?: 'mono' | 'brand'
  /** Rendered width in px. The mark is very slightly taller than it is wide. */
  width?: number
  surface?: Surface
  /** Accessible name. Set to '' when an adjacent label already says MMGY. */
  title?: string
  className?: string
}

/* The tile, then the four letterforms, traced from mmgy.com's own header SVG. */
const TILE = '800,426.2 800,0 0,0 0,762 615.6,762'
const LETTERS = [
  '238.7,278 139.7,98 94.7,98 94.7,358 148.7,358 148.8,219.1 225.2,358 251.2,358 327.3,219.2 327.9,358 382.7,358 382.7,98 337.7,98',
  '561.9,278 462.9,98 417.9,98 417.9,358 471.9,358 472,219.1 548.4,358 574.4,358 650.5,219.2 651.1,358 705.9,358 705.9,98 660.9,98',
  '642.1,404.3 576,524.9 510.1,404.3 446.1,404.3 544.2,582.9 499.6,664.3 563.4,664.3 706.1,404.3',
]
const G_PATH =
  'M445,518.1l-0.4-7.6h-145v50.3h91.2c-9.2,32.4-35.5,52.1-70.6,52.1c-44.6,0-78.2-33.8-78.2-78.7 c0-44.1,33.4-78.7,76.1-78.7c19,0,43.4,5,60.8,26h59.7l-1.1-2.9c-17.1-45.9-62.9-74.4-119.4-74.4c-73.1,0-130.4,57.1-130.4,130 s57.7,130,131.5,130c35.7,0,68.1-13.3,91.2-37.5c22.8-23.8,35.3-56.5,35.3-92.2c0-3.9-0.3-8.7-0.6-14.2L445,518.1z'

export function MmgyLogo({
  variant = 'mono',
  width = 96,
  surface,
  title = 'MMGY',
  className = '',
}: MmgyLogoProps) {
  const s = useSurface(surface)
  const t = tone(s)
  const maskId = useId()
  const height = (width * 762) / 800

  if (variant === 'brand') {
    return (
      <svg
        viewBox="0 0 800 762"
        width={width}
        height={height}
        role={title ? 'img' : undefined}
        aria-label={title || undefined}
        aria-hidden={title ? undefined : 'true'}
        className={`shrink-0 ${className}`}
      >
        <polygon points={TILE} className="fill-mmgy" />
        {LETTERS.map(points => (
          <polygon key={points} points={points} className="fill-esto-white" />
        ))}
        <path d={G_PATH} className="fill-esto-white" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 800 762"
      width={width}
      height={height}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : 'true'}
      className={`shrink-0 ${t.text} ${className}`}
    >
      <mask id={maskId}>
        {/* White keeps, black cuts. The tile keeps; the letters cut through. */}
        <polygon points={TILE} fill="#fff" />
        {LETTERS.map(points => (
          <polygon key={points} points={points} fill="#000" />
        ))}
        <path d={G_PATH} fill="#000" />
      </mask>
      <rect width="800" height="762" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  )
}
