import { useEffect, useId, useRef, useState } from 'react'
import { LANG, LOCALE, tr } from './i18n.js'
import { SITE } from './siteConfig.js'

const TEAM_OPTIONS = ['1', '2 a 4', '5 a 15', 'Mais de 15']
const TIMELINE_OPTIONS = ['Agora', 'Este mês', 'Próximo mês', 'Sem prazo definido']

const TURNSTILE_SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY || '').trim()
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

let turnstileLoader = null
function loadTurnstile() {
  if (typeof window === 'undefined') return Promise.reject(new Error('no-window'))
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (turnstileLoader) return turnstileLoader

  turnstileLoader = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${TURNSTILE_SRC}"]`)
    const finish = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile-unavailable')))
    if (existing) {
      existing.addEventListener('load', finish, { once: true })
      existing.addEventListener('error', reject, { once: true })
      return
    }
    const script = document.createElement('script')
    script.src = TURNSTILE_SRC
    script.async = true
    script.defer = true
    script.onload = finish
    script.onerror = reject
    document.head.appendChild(script)
  }).catch((err) => {
    turnstileLoader = null
    throw err
  })

  return turnstileLoader
}

function formatPhone(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 15)
  if (!digits) return ''
  // Formatação brasileira para até 11 dígitos; acima disso mantém internacional com +
  if (digits.length > 11) return `+${digits}`
  if (digits.length <= 2) return `(${digits}`
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

function newSubmissionId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function readUtms() {
  if (typeof window === 'undefined') return {}
  const qs = new URLSearchParams(window.location.search)
  return {
    utmSource: qs.get('utm_source') || '',
    utmMedium: qs.get('utm_medium') || '',
    utmCampaign: qs.get('utm_campaign') || '',
  }
}

export default function LeadForm() {
  const uid = useId()
  const [step, setStep] = useState(1)
  const [teamSize, setTeamSize] = useState('')
  const [timeline, setTimeline] = useState('')
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const [captchaError, setCaptchaError] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle') // idle | submitting | success

  const widgetBoxRef = useRef(null)
  const widgetIdRef = useRef(null)
  const advanceTimerRef = useRef(0)
  const submissionIdRef = useRef(newSubmissionId())

  useEffect(() => () => clearTimeout(advanceTimerRef.current), [])

  // Renderiza o Cloudflare Turnstile quando o usuário chega ao passo de contato
  useEffect(() => {
    if (step !== 3 || !TURNSTILE_SITE_KEY || status === 'success') return undefined
    let active = true

    loadTurnstile()
      .then((api) => {
        if (!active || !widgetBoxRef.current) return
        widgetBoxRef.current.innerHTML = ''
        widgetIdRef.current = api.render(widgetBoxRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: 'light',
          language: LANG === 'pt' ? 'pt-br' : LANG,
          callback: (token) => {
            setTurnstileToken(token)
            setCaptchaError(false)
            setError('')
          },
          'expired-callback': () => setTurnstileToken(''),
          'error-callback': () => {
            setTurnstileToken('')
            setCaptchaError(true)
          },
        })
      })
      .catch(() => {
        if (active) setCaptchaError(true)
      })

    return () => {
      active = false
      setTurnstileToken('')
      if (widgetIdRef.current !== null && window.turnstile) {
        try { window.turnstile.remove(widgetIdRef.current) } catch { /* ignore */ }
        widgetIdRef.current = null
      }
    }
  }, [step, status])

  const resetCaptcha = () => {
    setTurnstileToken('')
    if (widgetIdRef.current !== null && window.turnstile) {
      try { window.turnstile.reset(widgetIdRef.current) } catch { /* ignore */ }
    }
  }

  const pickTeam = (opt) => {
    setTeamSize(opt)
    setError('')
    clearTimeout(advanceTimerRef.current)
    advanceTimerRef.current = setTimeout(() => setStep(2), 200)
  }

  const pickTimeline = (opt) => {
    setTimeline(opt)
    setError('')
    clearTimeout(advanceTimerRef.current)
    advanceTimerRef.current = setTimeout(() => setStep(3), 200)
  }

  const goBack = () => {
    clearTimeout(advanceTimerRef.current)
    setError('')
    setStep((s) => Math.max(1, s - 1))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return
    setError('')

    if (step === 1) {
      if (!teamSize) return setError(tr('Selecione quantas pessoas atendem ao mesmo tempo.'))
      setStep(2)
      return
    }

    if (step === 2) {
      if (!timeline) return setError(tr('Selecione quando quer começar a usar o Lemify.'))
      setStep(3)
      return
    }

    if (!teamSize) return setError(tr('Selecione quantas pessoas atendem ao mesmo tempo.'))
    if (!timeline) return setError(tr('Selecione quando quer começar a usar o Lemify.'))
    if (name.trim().length < 2) return setError(tr('Informe seu nome.'))
    const digits = whatsapp.replace(/\D/g, '')
    if (digits.length < 10) return setError(tr('Informe um WhatsApp válido com DDD.'))
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setError(tr('Informe um e-mail válido.'))
    if (!TURNSTILE_SITE_KEY) return setError(tr('Verificação de segurança não configurada neste ambiente.'))
    if (!turnstileToken) return setError(tr('Complete a verificação de segurança antes de enviar.'))

    setStatus('submitting')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          teamSize,
          timeline,
          name: name.trim(),
          whatsapp: digits,
          email: email.trim(),
          website,
          turnstileToken,
          submissionId: submissionIdRef.current,
          locale: LOCALE,
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          ...readUtms(),
        }),
      })

      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setStatus('idle')
        resetCaptcha()
        setError(data?.error || tr('Não foi possível enviar agora. Tente novamente ou chame no WhatsApp.'))
        return
      }

      setStatus('success')
    } catch {
      setStatus('idle')
      resetCaptcha()
      setError(tr('Falha de conexão ao enviar. Tente novamente ou chame no WhatsApp.'))
    }
  }

  if (status === 'success') {
    return (
      <div className="lead-card lead-card--done" role="status" aria-live="polite">
        <span className="lead-card__check" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        <h3>{tr('Demonstração solicitada!')}</h3>
        <p>{tr('Um especialista chama você no WhatsApp para marcar a demonstração.')}</p>
        <a className="lead-card__wa" href={SITE.demo} target="_blank" rel="noopener noreferrer">
          {tr('Ou se preferir, chame agora no WhatsApp')}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    )
  }

  return (
    <form className="lead-card" onSubmit={handleSubmit} noValidate>
      {step > 1 && (
        <div className="lead-top">
          <button type="button" className="lead-back" onClick={goBack}>
            <span aria-hidden="true">←</span>
            <span>{tr('Voltar')}</span>
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="lead-step" key="step-1">
          <fieldset className="lead-group">
            <legend className="lead-question">{tr('Quantas pessoas atendem ao mesmo tempo na sua empresa?')}</legend>
            <div className="lead-pills lead-pills--grid" role="group" aria-label={tr('Quantas pessoas atendem ao mesmo tempo na sua empresa?')}>
              {TEAM_OPTIONS.map((opt) => {
                const active = teamSize === opt
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`lead-pill ${active ? 'is-on' : ''}`}
                    aria-pressed={active}
                    onClick={() => pickTeam(opt)}
                  >
                    {tr(opt)}
                  </button>
                )
              })}
            </div>
          </fieldset>

          {error && <p className="lead-error" role="alert">{error}</p>}

          {teamSize && (
            <div className="lead-nav lead-nav--end">
              <button type="submit" className="lead-next">
                {tr('Continuar')}
              </button>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="lead-step" key="step-2">
          <fieldset className="lead-group">
            <legend className="lead-question">{tr('Quando quer começar a usar o Lemify?')}</legend>
            <div className="lead-pills lead-pills--grid" role="group" aria-label={tr('Quando quer começar a usar o Lemify?')}>
              {TIMELINE_OPTIONS.map((opt) => {
                const active = timeline === opt
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`lead-pill ${active ? 'is-on' : ''}`}
                    aria-pressed={active}
                    onClick={() => pickTimeline(opt)}
                  >
                    {tr(opt)}
                  </button>
                )
              })}
            </div>
          </fieldset>

          {error && <p className="lead-error" role="alert">{error}</p>}

          {timeline && (
            <div className="lead-nav lead-nav--end">
              <button type="submit" className="lead-next">
                {tr('Continuar')}
              </button>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="lead-step" key="step-3">
          <p className="lead-question">{tr('Falta só o seu contato')}</p>

          <div className="lead-grid">
            <div className="lead-field">
              <label htmlFor={`${uid}-name`}>{tr('Nome')}</label>
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                autoComplete="name"
                placeholder={tr('Seu nome')}
                value={name}
                onChange={(e) => { setName(e.target.value); setError('') }}
                required
              />
            </div>

            <div className="lead-field">
              <label htmlFor={`${uid}-wa`}>WhatsApp</label>
              <input
                id={`${uid}-wa`}
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(11) 99999-9999"
                value={whatsapp}
                onChange={(e) => { setWhatsapp(formatPhone(e.target.value)); setError('') }}
                required
              />
            </div>

            <div className="lead-field lead-field--full">
              <label htmlFor={`${uid}-email`}>{tr('E-mail')}</label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                autoComplete="email"
                placeholder={tr('voce@empresa.com.br')}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                required
              />
            </div>
          </div>

          {/* Honeypot invisível para bloquear preenchimento automático de bots */}
          <div className="lead-hp" aria-hidden="true">
            <label htmlFor={`${uid}-hp`}>{tr('Não preencha este campo')}</label>
            <input
              id={`${uid}-hp`}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="lead-captcha">
            {TURNSTILE_SITE_KEY ? (
              <div ref={widgetBoxRef} />
            ) : (
              <p className="lead-captcha__note">{tr('Configure VITE_TURNSTILE_SITE_KEY para exibir o captcha da Cloudflare.')}</p>
            )}
            {captchaError && (
              <p className="lead-error" role="alert">{tr('Não foi possível carregar o captcha. Recarregue a página e tente novamente.')}</p>
            )}
          </div>

          <p className="lead-consent">
            {tr('Ao enviar, você concorda que seus dados serão utilizados para contato comercial, conforme a')}{' '}
            <a href="/privacidade" target="_blank" rel="noopener noreferrer">{tr('Política de Privacidade')}</a>.
          </p>

          {error && <p className="lead-error" role="alert">{error}</p>}

          <button type="submit" className="lead-btn" disabled={status === 'submitting'}>
            <span>{status === 'submitting' ? tr('Enviando...') : tr('Agendar demonstração')}</span>
            <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4.5 11.5L11.5 4.5" />
              <path d="M5.5 4.5H11.5V10.5" />
            </svg>
          </button>
        </div>
      )}
    </form>
  )
}
