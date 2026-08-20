import { motion } from 'framer-motion'
import { EASE } from './motion'
import { tone, type Surface } from './theme'
import { DottedRule } from './Brand'

/* ══════════════════════════════════════════════════════════════════════════
   PEOPLE

   Speaker photography, brand guide p.11: high-quality, well-lit portraits,
   natural expressions; a light posterised treatment; cleanly cut out and
   outlined with a consistent WHITE STROKE; set against city imagery, textures
   or geometric shapes that stay secondary to the subject.

   `SpeakerCard` supplies the stroke and the geometric ground so the only thing
   anyone has to get right is the cut-out itself — a transparent PNG. Pass no
   image and the card renders a monogram, which is the honest placeholder. Do
   not fill a named person's slot with a stock photograph of a stranger.
   ══════════════════════════════════════════════════════════════════════════ */

export interface Person {
  name: string
  role?: string
  org?: string
  /** A cut-out portrait on a transparent background. */
  src?: string
}

/** The geometric grounds the portraits sit on, cycled so a row stays varied. */
const GROUNDS = ['bg-esto-sky', 'bg-esto-capitol', 'bg-esto-coral', 'bg-esto-navy'] as const

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()
}

interface SpeakerCardProps {
  person: Person
  surface?: Surface
  /** `circle` is the default treatment; `square` for a formal roster. */
  shape?: 'circle' | 'square'
  size?: number
  groundIndex?: number
  delay?: number
}

export function SpeakerCard({
  person,
  surface = 'white',
  shape = 'circle',
  size = 240,
  groundIndex = 0,
  delay = 0,
}: SpeakerCardProps) {
  const t = tone(surface)
  const ground = GROUNDS[groundIndex % GROUNDS.length]
  const radius = shape === 'circle' ? 'rounded-full' : 'rounded-[32px]'

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className="flex flex-col items-center text-center"
    >
      <div
        className={`relative overflow-hidden ${radius} ${ground} ring-[6px] ring-esto-white`}
        style={{ width: size, height: size }}
      >
        {/* the secondary geometry — a sweep of the arc, never louder than the face */}
        <div className="absolute -bottom-1/3 left-1/2 h-[110%] w-[110%] -translate-x-1/2 rounded-full bg-esto-white/15" />
        {person.src ? (
          <img src={person.src} alt={person.name} className="relative h-full w-full object-cover" />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center">
            <span className="font-citrus uppercase leading-none text-esto-white" style={{ fontSize: size * 0.34 }}>
              {initials(person.name)}
            </span>
          </div>
        )}
      </div>

      <h4 className={`font-citrus uppercase leading-none text-[28px] mt-6 ${t.text}`}>{person.name}</h4>
      {person.role && <p className={`font-gotham mt-2 text-[16px] leading-snug ${t.subtext}`}>{person.role}</p>}
      {person.org && (
        <p className={`font-gotham font-black mt-1 text-[12px] uppercase tracking-[0.16em] ${t.accent}`}>
          {person.org}
        </p>
      )}
    </motion.div>
  )
}

interface SpeakerGridProps {
  people: Person[]
  surface?: Surface
  columns?: 2 | 3 | 4 | 5
  shape?: 'circle' | 'square'
  className?: string
}

/** A row or grid of speakers, presenters or the team in the room. */
export function SpeakerGrid({ people, surface = 'white', columns = 4, shape = 'circle', className = '' }: SpeakerGridProps) {
  const cols = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5' }[columns]
  const size = { 2: 300, 3: 260, 4: 210, 5: 172 }[columns]
  return (
    <div className={`grid gap-10 ${cols} ${className}`}>
      {people.map((p, i) => (
        <SpeakerCard
          key={p.name}
          person={p}
          surface={surface}
          shape={shape}
          size={size}
          groundIndex={i}
          delay={0.15 + i * 0.09}
        />
      ))}
    </div>
  )
}

interface PresenterProps {
  person: Person
  surface?: Surface
  className?: string
}

/** One person, introduced properly — the "who is talking to you" slide. */
export function Presenter({ person, surface = 'white', className = '' }: PresenterProps) {
  const t = tone(surface)
  return (
    <div className={`flex items-center gap-14 ${className}`}>
      <SpeakerCard person={person} surface={surface} size={300} />
      <div className="flex-1">
        <DottedRule surface={surface} className="mb-8 max-w-[240px]" />
        <p className={`font-gotham text-[22px] leading-[1.45] max-w-[620px] ${t.subtext}`}>
          {person.role}
          {person.org ? ` · ${person.org}` : ''}
        </p>
      </div>
    </div>
  )
}
