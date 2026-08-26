import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Site from './pages/Site'
import Downloads from './pages/Downloads'
import Deck from './pages/Deck'
import Kit from './pages/Kit'

/**
 * BEYOND SEARCH — one piece of research, three ways in.
 *
 *   /           the written version. The public front door, at esto.mmgyhorizon.ai.
 *   /downloads  the raw research as a markdown file, and why it exists.
 *   /deck   the talk as presented. `?mode=scroll` to send it, `?templates=1`
 *           to append the layout appendix.
 *   /kit    the style library — palette, type, templates, every block.
 *
 * The deck used to live at `/`. It moved when the research was published: a
 * stranger arriving at the root should get something they can read, not a
 * 35-slide presentation in present mode with no idea to press a key.
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Site />} />
        <Route path="/downloads" element={<Downloads />} />
        <Route path="/deck" element={<Deck />} />
        <Route path="/kit" element={<Kit />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
