import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // The page is rendered to HTML at build time; the server only answers the password check.
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
    }),
    // Builds .output/server/index.mjs, the Node server the Docker image runs (infra/Dockerfile).
    // Pages, scripts and styles are also written gzip- and brotli-compressed.
    nitro({ compressPublicAssets: { gzip: true, brotli: true } }),
    react(),
  ],
})
