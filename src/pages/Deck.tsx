import { useEffect, useMemo, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Stage, type StageMode } from '../components/Stage'
import { renderDeck } from '../deck/render'
import { deck, deckWithTemplates } from '../deck/content'

/**
 * The deck itself.
 *
 * Mode is remembered per browser and readable from the URL (`?mode=scroll`) so
 * a link can be sent in the shape it should be read in — present for the room,
 * scroll for the follow-up email.
 */
export default function Deck() {
  // `?templates=1` appends the layout appendix. Read once, at mount — it is a
  // different deck, not a toggle, so it must not follow the URL rewrites the
  // mode effect does below (that is exactly how `still` once leaked).
  const [withTemplates] = useState(
    () => new URLSearchParams(window.location.search).get('templates') === '1',
  )
  const source = withTemplates ? deckWithTemplates : deck
  const slides = useMemo(() => renderDeck(source), [source])
  const [mode, setMode] = useState<StageMode>(initialMode)
  const still = useStill()

  useEffect(() => {
    document.title = deck.title
  }, [])

  useEffect(() => {
    localStorage.setItem('esto-mode', mode)
    const url = new URL(window.location.href)
    if (mode === 'scroll') url.searchParams.set('mode', 'scroll')
    else url.searchParams.delete('mode')
    history.replaceState(null, '', url)
  }, [mode])

  return (
    <MotionConfig transition={still ? { duration: 0 } : undefined}>
      <Stage slides={slides} mode={mode} onModeChange={setMode} still={still} />
    </MotionConfig>
  )
}

function initialMode(): StageMode {
  const param = new URLSearchParams(window.location.search).get('mode')
  if (param === 'scroll' || param === 'present') return param
  return localStorage.getItem('esto-mode') === 'scroll' ? 'scroll' : 'present'
}

/**
 * "Still" mode — every entrance lands instantly instead of animating.
 *
 * Two things need it. Printing: the browser snapshots the page as it is, and a
 * slide that is still fading in prints half-transparent. And screenshots or
 * automated capture, where the tab is often not the foreground one — a
 * backgrounded tab has its animation frames throttled, so a freshly mounted
 * slide can sit at opacity zero indefinitely.
 *
 * `?still=1` forces it on. Otherwise it switches itself on for the print.
 */
function useStill(): boolean {
  const [still, setStill] = useState(() => new URLSearchParams(window.location.search).get('still') === '1')

  // Read the flag once, then strip it from the URL.
  //
  // It used to persist: the mode effect above rewrites the URL on every change
  // and carried `still` along with it, so a link copied during a screenshot
  // session silently disabled every build for good. A deck with no builds looks
  // exactly like a deck whose builds are broken, which is the worst kind of bug
  // — invisible, and it blames the wrong thing.
  useEffect(() => {
    const url = new URL(window.location.href)
    if (url.searchParams.has('still')) {
      url.searchParams.delete('still')
      history.replaceState(null, '', url)
    }
  }, [])

  useEffect(() => {
    const on = () => setStill(true)
    const off = () => setStill(false)
    window.addEventListener('beforeprint', on)
    window.addEventListener('afterprint', off)
    return () => {
      window.removeEventListener('beforeprint', on)
      window.removeEventListener('afterprint', off)
    }
  }, [])

  return still
}
