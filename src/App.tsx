import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Deck from './pages/Deck'
import Kit from './pages/Kit'

/**
 * ESTO 2026 — one deck, one library.
 *
 *   /      the deck. Present mode by default; ?mode=scroll to send it.
 *   /kit   the style library — palette, type, templates, every block.
 *
 * There is no hub and no gate: this repo exists for one presentation. If a
 * second deck is ever needed, that is the moment to add a registry — not now.
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Deck />} />
        <Route path="/kit" element={<Kit />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
