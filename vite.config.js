/* global process */
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Em produção as funções de /api rodam na Vercel. No `npm run dev` este plugin executa as mesmas
// funções (api/**) localmente, com as variáveis do .env (ex.: BLOG_API_KEY e LCC_API_URL).
function apiDev(env) {
  const routes = [
    [/^\/api\/blog\/?$/, '/api/blog/index.js'],
    [/^\/api\/blog\/[^/]+\/?$/, '/api/blog/[slug].js'],
    [/^\/api\/lead\/?$/, '/api/lead.js'],
    [/^\/api\/sitemap\/?$/, '/api/sitemap.js'],
    [/^\/llms(-full)?\.txt$/, '/api/llms.js'],
  ]
  return {
    name: 'api-dev',
    configureServer(server) {
      Object.assign(process.env, env)
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url || '').split('?')[0]
        // Em dev, o Vite resolve /api para o arquivo físico api/index.js (função da Vercel) e devolve o código JS.
        // Reescrevemos para /index.html para o React montar a página /api normalmente com HMR.
        if (pathname === '/api' || pathname === '/api/') {
          req.url = '/index.html'
          return next()
        }
        const target = pathname === '/sitemap.xml' ? '/api/sitemap.js' : routes.find(([re]) => re.test(pathname))?.[1]
        if (!target) return next()
        try {
          const mod = await server.ssrLoadModule(target)
          await mod.default(req, res)
        } catch (e) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: String(e?.message || e) }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), apiDev(loadEnv(mode, process.cwd(), ''))],
  // Além das VITE_*, só a site key do Turnstile e os três valores do Google Ads vão para o navegador
  // (todos públicos por natureza). Os prefixos são os nomes exatos, então TURNSTILE_SECRET_KEY nunca entra no bundle.
  envPrefix: ['VITE_', 'TURNSTILE_SITE_KEY', 'GOOGLE_ADS_ID', 'GOOGLE_ADS_LEAD_LABEL', 'GOOGLE_ADS_WHATSAPP_LABEL'],
}))
