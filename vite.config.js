import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { GET } from './api/weather.js'

// Serves /api/weather during `npm run dev`, the way Vercel does when deployed.
const weatherApi = {
  name: 'weather-api',
  configureServer(server) {
    server.middlewares.use('/api/weather', async (_request, response) => {
      const result = await GET()
      response.statusCode = result.status
      response.setHeader('Content-Type', 'application/json')
      response.end(await result.text())
    })
  },
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ['OPENWEATHER_', 'VITE_API_KEY']))
  return { plugins: [react(), tailwindcss(), weatherApi] }
})
