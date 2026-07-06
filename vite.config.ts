import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createNeonApiMiddleware } from './server/neonApi.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const neonApi = createNeonApiMiddleware(env.DATABASE_URL)

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'clinaudix-neon-api',
        configureServer(server) {
          server.middlewares.use(neonApi)
        },
        configurePreviewServer(server) {
          server.middlewares.use(neonApi)
        },
      },
    ],
  }
})
