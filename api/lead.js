/* global process, Buffer */
// POST /api/lead
// Recebe o formulário de demonstração do site, valida o honeypot e o Cloudflare Turnstile
// e cria a negociação + contato no CRM do Lemify (https://docs.lemify.com.br/api-docs/#/CRM).
//
// Variáveis de ambiente (Vercel):
// - LEMIFY_CRM_TOKEN        (obrigatória) Chave de API da empresa (lmf_..., escopos crm:write e crm:read)
// - TURNSTILE_SECRET_KEY    (obrigatória) Secret key do Cloudflare Turnstile
// - LEMIFY_CRM_STAGE_ID     (opcional)    ID numérico da etapa no funil; sem ela, usa a 1ª etapa do funil padrão
// - LEMIFY_API_URL          (opcional)    Padrão: https://api.lemify.com.br

const API_BASE = () => (process.env.LEMIFY_API_URL || 'https://api.lemify.com.br').trim().replace(/\/+$/, '')
const CRM_TOKEN = () => (process.env.LEMIFY_CRM_TOKEN || '').trim()
const STAGE_ID_ENV = () => {
  const raw = (process.env.LEMIFY_CRM_STAGE_ID || '').trim()
  if (!raw) return null
  const n = Number(raw)
  return Number.isInteger(n) && n > 0 ? n : null
}
const TURNSTILE_SECRET = () => (process.env.TURNSTILE_SECRET_KEY || '').trim()

const ALLOWED_TEAM = new Set(['1', '2 a 4', '5 a 15', 'Mais de 15'])
const ALLOWED_TIMELINE = new Set(['Agora', 'Este mês', 'Próximo mês', 'Sem prazo definido'])

const MAX_BODY_BYTES = 16 * 1024
let cachedDefaultStageId = null

function send(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body) } catch { return null }
  }
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) throw new Error('BODY_TOO_LARGE')
    chunks.push(chunk)
  }
  if (!chunks.length) return null
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    return null
  }
}

function cleanText(val, max = 255) {
  return typeof val === 'string' ? val.trim().slice(0, max) : ''
}

function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) return ''
  // Sem DDI, assume Brasil (55) — conforme documentação do CRM Lemify
  return digits.length <= 11 ? `55${digits}` : digits
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
}

function getClientIp(req) {
  const fwd = req.headers?.['x-forwarded-for']
  if (typeof fwd === 'string' && fwd.trim()) return fwd.split(',')[0].trim()
  return req.socket?.remoteAddress || ''
}

async function verifyTurnstile(token, remoteip) {
  const secret = TURNSTILE_SECRET()
  if (!secret) return { ok: false, misconfigured: true }
  if (!token) return { ok: false }

  const form = new URLSearchParams({ secret, response: token })
  if (remoteip) form.set('remoteip', remoteip)

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) return { ok: false }
  const data = await res.json().catch(() => null)
  return { ok: Boolean(data?.success), codes: data?.['error-codes'] }
}

async function resolveStageId(token) {
  const configured = STAGE_ID_ENV()
  if (configured) return configured
  if (cachedDefaultStageId) return cachedDefaultStageId

  const res = await fetch(`${API_BASE()}/v1/pipelines`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) return null
  const pipelines = await res.json().catch(() => null)
  if (!Array.isArray(pipelines) || !pipelines.length) return null

  const sorted = [...pipelines].sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
  const chosen = sorted.find((p) => p.isDefault) || sorted[0]
  const stages = [...(chosen?.stages || [])].sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
  const firstOpen = stages.find((s) => !s.closureType) || stages[0]
  if (!firstOpen?.id) return null

  cachedDefaultStageId = firstOpen.id
  return cachedDefaultStageId
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return send(res, 405, { error: 'Método não permitido.' })
  }

  let body
  try {
    body = await readJsonBody(req)
  } catch (err) {
    if (err?.message === 'BODY_TOO_LARGE') return send(res, 413, { error: 'Requisição muito grande.' })
    return send(res, 400, { error: 'Corpo inválido.' })
  }
  if (!body || typeof body !== 'object') return send(res, 400, { error: 'Dados inválidos.' })

  // Honeypot preenchido: responde sucesso silencioso para não alertar bots
  if (cleanText(body.website, 200)) {
    return send(res, 200, { ok: true })
  }

  const teamSize = cleanText(body.teamSize, 40)
  const timeline = cleanText(body.timeline, 40)
  const name = cleanText(body.name, 160)
  const phone = normalizePhone(body.whatsapp)
  const email = cleanText(body.email, 200).toLowerCase()
  const turnstileToken = cleanText(body.turnstileToken, 2048)
  const submissionId = cleanText(body.submissionId, 100)
  const pageUrl = cleanText(body.pageUrl, 400)
  const locale = cleanText(body.locale, 20)
  const utmSource = cleanText(body.utmSource, 120)
  const utmMedium = cleanText(body.utmMedium, 120)
  const utmCampaign = cleanText(body.utmCampaign, 120)
  const utmTerm = cleanText(body.utmTerm, 120)
  const gclid = cleanText(body.gclid, 200)

  if (!ALLOWED_TEAM.has(teamSize)) {
    return send(res, 400, { error: 'Selecione quantas pessoas atendem ao mesmo tempo.' })
  }
  if (!ALLOWED_TIMELINE.has(timeline)) {
    return send(res, 400, { error: 'Selecione quando pretende começar a usar o Lemify.' })
  }
  if (name.length < 2) {
    return send(res, 400, { error: 'Informe seu nome.' })
  }
  if (!phone) {
    return send(res, 400, { error: 'Informe um WhatsApp válido com DDD.' })
  }
  if (!isValidEmail(email)) {
    return send(res, 400, { error: 'Informe um e-mail válido.' })
  }

  const crmToken = CRM_TOKEN()
  if (!crmToken || !TURNSTILE_SECRET()) {
    return send(res, 503, { error: 'Formulário temporariamente indisponível. Fale conosco pelo WhatsApp.' })
  }

  try {
    const captcha = await verifyTurnstile(turnstileToken, getClientIp(req))
    if (captcha.misconfigured) {
      return send(res, 503, { error: 'Verificação de segurança não configurada.' })
    }
    if (!captcha.ok) {
      return send(res, 400, { error: 'Não foi possível validar o captcha. Tente novamente.' })
    }

    const stageId = await resolveStageId(crmToken)
    if (!stageId) {
      return send(res, 502, { error: 'Não foi possível localizar o funil do CRM. Tente novamente ou fale pelo WhatsApp.' })
    }

    const descLines = [
      `Atendentes simultâneos: ${teamSize}`,
      `Quando quer começar: ${timeline}`,
    ]
    if (locale) descLines.push(`Idioma: ${locale}`)
    if (utmSource || utmMedium || utmCampaign) {
      descLines.push(`UTM: ${[utmSource, utmMedium, utmCampaign].filter(Boolean).join(' / ')}`)
    }
    if (utmTerm) descLines.push(`Termo buscado: ${utmTerm}`)
    if (gclid) descLines.push(`GCLID: ${gclid}`)
    if (pageUrl) descLines.push(`Página: ${pageUrl}`)

    const payload = {
      name: `Demonstração - ${name}`.slice(0, 255),
      stageId,
      leadSource: (utmSource || 'Formulário do site').slice(0, 255),
      description: descLines.join('\n'),
      nextStep: 'Chamar no WhatsApp para marcar demonstração',
      contact: {
        name,
        number: phone,
        email,
      },
      externalSource: 'site',
      ...(submissionId ? { externalId: `demo-${submissionId}`.slice(0, 128) } : {}),
    }

    const crmRes = await fetch(`${API_BASE()}/v1/deals`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${crmToken}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    })

    if (!crmRes.ok) {
      return send(res, 502, { error: 'Não foi possível enviar sua solicitação agora. Tente novamente ou chame no WhatsApp.' })
    }

    return send(res, 201, { ok: true })
  } catch {
    return send(res, 502, { error: 'Falha de conexão ao enviar. Tente novamente em instantes.' })
  }
}
