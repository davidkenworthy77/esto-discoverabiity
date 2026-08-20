import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Pinned so the dev URL matches the README and .claude/launch.json.
  server: { port: 5178, strictPort: true },
})
