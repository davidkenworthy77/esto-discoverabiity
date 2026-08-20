import type { ReactNode } from 'react'

/* ══════════════════════════════════════════════════════════════════════════
   BUTTONS — brand guide, p.13, to the letter.

   · ROUNDED (35px) is the primary call to action — "Register Now". Liberty
     Red, hovering to Coral.
   · SQUARE is everything less prominent — "View Agenda". Sky Blue, hovering
     to UST Dark Blue.
   · WHITE is an exception that exists only for Coral backgrounds, where the
     other two would clash. It screens back to 30% on hover.

   All three: 9px padding, Gotham Black, all caps, 16pt. No hover rule, no
   shadow, no underline.
   ══════════════════════════════════════════════════════════════════════════ */

export type ButtonVariant = 'primary' | 'secondary' | 'onCoral'

interface ButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  href?: string
  onClick?: () => void
  className?: string
}

const BASE =
  'inline-flex items-center justify-center font-gotham font-black uppercase text-[16px] tracking-[0.06em] px-[22px] py-[9px] transition-colors duration-200 no-underline'

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'rounded-esto bg-esto-red text-esto-white hover:bg-esto-coral',
  secondary: 'rounded-none bg-esto-sky text-esto-white hover:bg-esto-navy',
  onCoral: 'rounded-esto bg-esto-white text-esto-red hover:bg-esto-white/30 hover:text-esto-white',
}

export function Button({ children, variant = 'primary', href, onClick, className = '' }: ButtonProps) {
  const cls = `${BASE} ${VARIANT[variant]} ${className}`
  if (href) {
    return (
      <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  )
}
