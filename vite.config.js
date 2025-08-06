import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ============================================================
// ⚠⚠⚠ IMPORTANT for GitHub Pages ⚠⚠⚠
// Change base: '/<repo-name>/' before running `npm run deploy`
// This MUST match your repository name exactly (case-sensitive).
// ============================================================

export default defineConfig({
  base: '/starlight-warrior/', // <-- CHANGE THIS!
  plugins: [react()],
})
