import { useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EASE } from './motion'
import { tone, type Surface } from './theme'

/* ══════════════════════════════════════════════════════════════════════════
   INTERACTIVE

   Two blocks that a printed deck cannot do, and the reason this is a digital
   deck at all: detail that is there when someone asks for it and out of the way
   when nobody does.

   Use them for the material you would otherwise put in an appendix — pricing
   detail, methodology, the long version of an answer. Do not hide the argument
   itself behind a click; a room reading along should never have to guess that
   there is more.
   ══════════════════════════════════════════════════════════════════════════ */

export interface AccordionItem {
  title: string
  body: ReactNode
}

interface AccordionProps {
  items: AccordionItem[]
  surface?: Surface
  /** Index open on mount, or -1 for all closed. */
  initial?: number
  className?: string
}

export function Accordion({ items, surface = 'white', initial = 0, className = '' }: AccordionProps) {
  const t = tone(surface)
  const [open, setOpen] = useState(initial)

  return (
    <div className={className}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.title} className={`border-t ${t.border} ${i === items.length - 1 ? 'border-b' : ''}`}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-8 py-6 text-left"
            >
              <span className={`font-citrus uppercase leading-none text-[32px] ${isOpen ? t.accent : t.text}`}>
                {item.title}
              </span>
              <span
                className={`font-citrus text-[34px] leading-none shrink-0 transition-transform duration-300 ${t.accent} ${
                  isOpen ? 'rotate-45' : ''
                }`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className={`font-gotham pb-8 pr-16 text-[18px] leading-[1.5] ${t.subtext}`}>{item.body}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export interface TabPanel {
  label: string
  body: ReactNode
}

interface TabsProps {
  panels: TabPanel[]
  surface?: Surface
  className?: string
}

/** Parallel options — three packages, three audiences, three years. */
export function Tabs({ panels, surface = 'white', className = '' }: TabsProps) {
  const t = tone(surface)
  const [active, setActive] = useState(0)

  return (
    <div className={className}>
      <div className={`flex gap-2 border-b ${t.border}`}>
        {panels.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setActive(i)}
            // Hover lifts the opacity rather than swapping the colour class:
            // Tailwind scans source text, so a variant built by interpolation
            // (`hover:${t.text}`) never gets generated and silently does nothing.
            className={`font-gotham font-black text-[14px] uppercase tracking-[0.14em] px-7 py-4 transition-opacity ${
              i === active ? `${t.accentBg} ${t.accentText}` : `${t.text} opacity-50 hover:opacity-100`
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: EASE }}
          className={`font-gotham pt-9 text-[19px] leading-[1.5] ${t.subtext}`}
        >
          {panels[active].body}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
