import { useState } from 'react'
import LeadForm from './LeadForm.jsx'
import { FAQ } from './faq.js'
import { tr } from './i18n.js'

/* ───────────── Perguntas frequentes ───────────── */
export function Faq() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <section className="faq" id="perguntas" aria-labelledby="faq-titulo">
      <div className="wrap faq__in">
        <div className="faq__head">
          <h2 id="faq-titulo" className="h2">{tr('Perguntas frequentes')}</h2>
        </div>
        <div className="faq__list">
          {FAQ.map((f, idx) => (
            <details
              className="faq__item"
              key={f.q}
              open={openFaq === idx}
              onToggle={(e) => {
                if (e.currentTarget.open && openFaq !== idx) setOpenFaq(idx)
              }}
            >
              <summary
                onClick={(e) => {
                  e.preventDefault()
                  setOpenFaq((cur) => (cur === idx ? null : idx))
                }}
              >
                <span>{tr(f.q)}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p>{tr(f.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── Contato ───────────── */
export function Contact() {
  return (
    <div className="contact-band">
      <section className="contact panel" id="contato" aria-labelledby="contato-titulo">
        <div className="wrap contact__grid">
          <div className="contact__copy">
            <div className="contact__head">
              <h2 id="contato-titulo" className="display display--light">
                {tr('Coloque os Lemis para trabalhar no seu atendimento.')}
              </h2>
              <p className="contact__lead">
                {tr('Um especialista chama você no WhatsApp para marcar a demonstração.')}
              </p>
            </div>
          </div>
          <LeadForm />
        </div>
      </section>
    </div>
  )
}
