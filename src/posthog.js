// PostHog do site institucional: mesmo projeto do Lemify (app.lemify.com.br), para medir a jornada
// do visitante até o cadastro. A chave "phc_" é pública por definição (só envia eventos).
// A biblioteca é carregada depois da página pronta, fora do caminho crítico, e só para quem aceitou
// os cookies: sem o "Aceitar", nada é baixado nem enviado.
import { getConsent } from './consent.js'

const KEY = import.meta.env.VITE_POSTHOG_KEY || 'phc_tTB8AGnT5ZuVJHDrSgEaBLh2ZwAfw9pVECMLo64nytFT'
const HOST = import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com'

const isLocal = () => ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname) || window.location.hostname.endsWith('.local')

// Eventos disparados antes de a biblioteca carregar esperam aqui.
let client = null
const pending = []

export function track(event, props) {
  if (getConsent() !== 'aceito') return
  if (client) client.capture(event, props)
  else if (pending.length < 20) pending.push([event, props])
}

// Chamado ao abrir a página (quem já aceitou) e no clique em "Aceitar".
export function initPostHog() {
  if (typeof window === 'undefined' || !KEY || getConsent() !== 'aceito') return
  // Não suja os dados com acessos de desenvolvimento.
  if (isLocal() && import.meta.env.VITE_POSTHOG_FORCE_LOCAL !== 'true') return

  const start = async () => {
    try {
      const { default: posthog } = await import('posthog-js')
      posthog.init(KEY, {
        api_host: HOST,
        // Mesma identidade do visitante em lemify.com.br e app.lemify.com.br: o cookie fica no domínio
        // principal (.lemify.com.br) e o app, com a mesma chave, o reaproveita. Assim o funil
        // site -> cadastro -> login aparece como uma pessoa só.
        persistence: 'localStorage+cookie',
        cross_subdomain_cookie: true,
        autocapture: true, // cliques e interações (heatmaps)
        capture_pageview: true, // cada página do site é um carregamento completo
        capture_pageleave: true,
        capture_exceptions: true,
        session_recording: { maskAllInputs: true }, // LGPD: campos digitados nunca são gravados
        loaded: (ph) => ph.register({ site: 'institucional' }), // separa estes eventos dos do app
      })
      client = posthog
      pending.splice(0).forEach(([event, props]) => client.capture(event, props))
    } catch {
      // análise é opcional: se falhar, o site segue normalmente
    }
  }

  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500))
  if (document.readyState === 'complete') idle(start)
  else window.addEventListener('load', () => idle(start), { once: true })
}
