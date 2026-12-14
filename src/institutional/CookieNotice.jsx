import { useState } from 'react'
import './cookies.css'
import LineIcon from './LineIcon.jsx'
import { tr } from './i18n.js'
import { getConsent, setConsent } from '../consent.js'
import { initPostHog } from '../posthog.js'
import { saveAttribution } from '../tracking.js'

/* Aviso de cookies: aparece até a pessoa responder. A medição só começa com o "Aceitar". */
export default function CookieNotice() {
  const [open, setOpen] = useState(() => !getConsent())
  if (!open) return null

  const answer = (value) => {
    setConsent(value)
    setOpen(false)
    if (value !== 'aceito') return
    initPostHog()
    window.loadGoogleTag?.()
    saveAttribution()
  }

  return (
    <aside className="cookies" aria-labelledby="cookies-titulo">
      <span className="cookies__icon">
        <LineIcon name="biscoito" />
      </span>
      <div className="cookies__text">
        <h2 id="cookies-titulo">{tr('Cookies por aqui')}</h2>
        <p>
          {tr('Usamos cookies para medir o uso do site e dos anúncios.')}{' '}
          <a href="/privacidade">{tr('Política de privacidade')}</a>
        </p>
      </div>
      <div className="cookies__actions">
        <button type="button" className="cookies__btn" onClick={() => answer('recusado')}>{tr('Recusar')}</button>
        <button type="button" className="cookies__btn cookies__btn--dark" onClick={() => answer('aceito')}>{tr('Aceitar')}</button>
      </div>
    </aside>
  )
}
