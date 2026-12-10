import { Fragment, useEffect, useMemo, useState } from 'react'
import '../institutional/site.css'
import './lemifyPage.css'
import { SITE } from '../institutional/siteConfig.js'
import { PLANS_API_URL, PLANS_CACHE_KEY, PLANS_CACHE_TTL, DEFAULT_RAW_PLANS, buildPlansView } from './lemifyPageData.js'

export const Check = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.2 4.2L19 7" />
  </svg>
)

const readCachedPlans = () => {
  try {
    const cached = JSON.parse(sessionStorage.getItem(PLANS_CACHE_KEY) || 'null')
    if (cached && Date.now() - cached.t < PLANS_CACHE_TTL && Array.isArray(cached.d)) {
      return { data: cached.d, fresh: true }
    }
  } catch {
    /* sessionStorage indisponível */
  }
  return { data: DEFAULT_RAW_PLANS, fresh: false }
}

/** Busca planos ao vivo com cache de 15 minutos e fallback estático para prerender/offline. */
// eslint-disable-next-line react-refresh/only-export-components
export function useLivePlans() {
  const [rawPlans, setRawPlans] = useState(() => readCachedPlans().data)

  useEffect(() => {
    if (readCachedPlans().fresh) return undefined
    let cancelled = false
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null
    const timer = ctl ? setTimeout(() => ctl.abort(), 10000) : null

    fetch(PLANS_API_URL, ctl ? { signal: ctl.signal } : {})
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (timer) clearTimeout(timer)
        if (cancelled || !Array.isArray(data)) return
        setRawPlans(data)
        try {
          sessionStorage.setItem(PLANS_CACHE_KEY, JSON.stringify({ t: Date.now(), d: data }))
        } catch {
          /* ignora erro de quota */
        }
      })
      .catch(() => {
        if (timer) clearTimeout(timer)
      })

    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
      if (ctl) ctl.abort()
    }
  }, [])

  return useMemo(() => buildPlansView(rawPlans), [rawPlans])
}

export function PlansSection({ plans, billing, onBillingChange, compareOpen, onToggleCompare }) {
  return (
    <section className="lp-section lp-section--white" id="planos" aria-labelledby="lp-planos-titulo">
      <div className="wrap">
        <div className="lp-plans-head">
          <div className="head head--center">
            <span className="eyebrow">Planos</span>
            <h2 id="lp-planos-titulo" className="h2">Escolha o plano pelo volume do seu atendimento.</h2>
            <p className="head__p">Quer ver como o agente de IA atenderia na sua empresa antes de decidir? A gente mostra ao vivo.</p>
          </div>

          <div className="lp-bill" role="group" aria-label="Periodicidade de cobrança">
            <button
              type="button"
              className={billing === 'monthly' ? 'is-on' : undefined}
              aria-pressed={billing === 'monthly'}
              onClick={() => onBillingChange('monthly')}
            >
              Mensal
            </button>
            <button
              type="button"
              className={billing === 'annual' ? 'is-on' : undefined}
              aria-pressed={billing === 'annual'}
              onClick={() => onBillingChange('annual')}
            >
              Anual <em>30% OFF</em>
            </button>
          </div>
        </div>

        <div className="lp-plan-grid" data-stagger>
          {plans.mainPlans.map((plan) => (
            <article className={`lp-plan ${plan.featured ? 'lp-plan--featured' : ''}`} key={plan.code}>
              <div className="lp-plan__top">
                <h3>{plan.title}</h3>
                {plan.featured && <span className="lp-plan__badge">Recomendado</span>}
              </div>
              <p className="lp-plan__desc">{plan.description}</p>
              <div className="lp-plan__price">
                <small>R$</small>
                <strong>{billing === 'annual' ? plan.annual : plan.monthly}</strong>
                <span>/mês</span>
              </div>
              <span className="lp-plan__note">
                {billing === 'annual' ? 'no plano anual, com 30% de desconto' : `ou R$ ${plan.annual}/mês no anual`}
              </span>

              <a
                className={`btn lp-plan__cta ${plan.featured ? 'btn--lime' : 'btn--dark'}`}
                href={SITE.demoFor(`Tenho interesse no plano ${plan.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar demonstração
              </a>

              <div className="lp-plan__agents">
                <span className="lp-avstack" aria-hidden="true">
                  {plan.agents.map((ag) => (
                    <img key={ag.slug} src={ag.avatar} alt="" style={{ background: ag.bg }} loading="lazy" />
                  ))}
                </span>
                <span>{plan.agentsText}</span>
              </div>

              <ul className="lp-checks">
                {plan.bullets.map((b) => (
                  <li key={b}><Check /><span>{b}</span></li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className={`lp-compare ${compareOpen ? 'is-open' : ''}`} id="comparar-planos">
          <button
            type="button"
            className="lp-compare__toggle"
            aria-expanded={compareOpen}
            aria-controls="lp-compare-panel"
            onClick={onToggleCompare}
          >
            <span className="lp-compare__label">
              <strong>Comparar todos os recursos lado a lado</strong>
              <span>Veja limites, agentes de IA e módulos incluídos em cada plano</span>
            </span>
            <span className="lp-compare__icon" aria-hidden="true" />
          </button>

          {compareOpen && (
            <div className="lp-compare__panel" id="lp-compare-panel">
              <div className="lp-cmp-wrap">
                <table className="lp-cmp-table">
                  <thead>
                    <tr>
                      <th scope="col">Recurso</th>
                      {plans.mainPlans.map((p) => (
                        <th key={p.code} scope="col" className={p.featured ? 'is-featured' : undefined}>
                          {p.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {plans.comparisonGroups.map((section, sIdx) => (
                      <Fragment key={section.group || sIdx}>
                        {section.group && (
                          <tr className="lp-cmp-group">
                            <th scope="rowgroup" colSpan={plans.mainPlans.length + 1}>
                              {section.group}
                            </th>
                          </tr>
                        )}
                        {section.rows.map((row) => (
                          <tr key={`${section.group || 'base'}-${row.label}`}>
                            <th scope="row">{row.label}</th>
                            {row.values.map((val, cIdx) => {
                              const featured = plans.mainPlans[cIdx]?.featured
                              return (
                                <td key={cIdx} className={featured ? 'is-featured' : undefined}>
                                  {typeof val === 'boolean' ? (
                                    val ? (
                                      <span className="lp-cmp-yes" aria-label="Incluído">
                                        <Check />
                                      </span>
                                    ) : (
                                      <span className="lp-cmp-no" aria-label="Não incluído">–</span>
                                    )
                                  ) : (
                                    val
                                  )}
                                </td>
                              )
                            })}
                          </tr>
                        ))}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
