// Conversões do site (formulário e cliques no WhatsApp) e origem da visita (UTMs e gclid).
// Nada é enviado ao Google Ads nem ao PostHog sem o "Aceitar" do aviso de cookies. A origem da visita segue
// no link rastreável do Lemify (legítimo interesse) para quem não tiver clicado em "Recusar".
import { getConsent } from './consent.js'
import { track } from './posthog.js'

// Link rastreável do Lemify (Marketing > Rastreios): registra o clique e abre o WhatsApp com a mensagem de gatilho.
// Usa /public/t porque é o caminho que o app entrega em produção.
const TRACKED_LINK = 'https://app.lemify.com.br/public/t/yeyilseg7zo'
const WHATSAPP_LINKS = `a[href^="https://wa.me/"], a[href^="${TRACKED_LINK}"]`

// ID da tag (AW-...). Vazio ou fora do formato: nada vai para o Google Ads.
const ADS_ID = /^AW-\d+$/.test(import.meta.env.GOOGLE_ADS_ID) ? import.meta.env.GOOGLE_ADS_ID : ''
// Rótulos das ações de conversão do Google Ads (Metas > Conversões > Configurar a tag).
// Sem eles, só os eventos genéricos são enviados e o Ads não conta a conversão.
const ADS_LABELS = {
  lead: import.meta.env.GOOGLE_ADS_LEAD_LABEL || '',
  whatsapp: import.meta.env.GOOGLE_ADS_WHATSAPP_LABEL || '',
}

const STORE = 'lemify:origem'
const PARAMS = {
  utm_source: 'utmSource',
  utm_medium: 'utmMedium',
  utm_campaign: 'utmCampaign',
  utm_term: 'utmTerm',
  gclid: 'gclid',
  gbraid: 'gbraid',
  wbraid: 'wbraid',
}

function fromUrl() {
  const qs = new URLSearchParams(window.location.search)
  return Object.fromEntries(Object.entries(PARAMS).filter(([param]) => qs.get(param)).map(([param, key]) => [key, qs.get(param)]))
}

// Origem da página que abriu a visita; fica em memória até a pessoa responder ao aviso de cookies.
const landing = typeof window === 'undefined' ? {} : fromUrl()

/** Guarda a origem para sobreviver à troca de página (só na aba atual e só com o "Aceitar"). */
export function saveAttribution() {
  if (getConsent() !== 'aceito' || !Object.keys(landing).length) return
  try {
    window.sessionStorage.setItem(STORE, JSON.stringify(landing))
  } catch {
    // sem armazenamento: vale a URL da página atual
  }
}

export function getAttribution() {
  if (Object.keys(landing).length) return landing
  try {
    return JSON.parse(window.sessionStorage.getItem(STORE)) || {}
  } catch {
    return {}
  }
}

function send(kind, gaEvent, posthogEvent, props = {}) {
  if (getConsent() !== 'aceito') return
  if (ADS_ID) {
    window.gtag?.('event', gaEvent, props)
    if (ADS_LABELS[kind]) window.gtag?.('event', 'conversion', { send_to: `${ADS_ID}/${ADS_LABELS[kind]}` })
  }
  track(posthogEvent, { ...props, ...getAttribution() })
}

export const trackLead = () => send('lead', 'generate_lead', 'lead_enviado')

/** Link rastreável com a origem da visita; quem recusou o aviso de cookies não leva os identificadores. */
function trackedUrl() {
  const url = new URL(TRACKED_LINK)
  if (getConsent() !== 'recusado') {
    const origin = getAttribution()
    for (const [param, key] of Object.entries(PARAMS)) {
      if (origin[key]) url.searchParams.set(param, origin[key])
    }
  }
  return url.toString()
}

/** Um único ouvinte cobre todos os links de WhatsApp do site, inclusive os criados depois. */
export function initTracking() {
  saveAttribution()
  document.addEventListener(
    'click',
    (e) => {
      const link = e.target instanceof Element && e.target.closest(WHATSAPP_LINKS)
      if (!link) return
      // Ajustado na hora do clique: o navegador já abre o endereço novo
      link.href = trackedUrl()
      // #inicio é o invólucro do hero: a <section> de dentro dele não tem id
      const place = link.closest('section[id], #inicio, header, footer')
      send('whatsapp', 'contact', 'whatsapp_clicado', {
        method: 'whatsapp',
        section: place?.id || place?.tagName.toLowerCase() || '',
      })
    },
    true,
  )
}
