import { useEffect, useRef, useState } from 'react'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import './site.css'
import './home.css'
import './mobile.css'
import { LANG, LANGUAGES, tr } from './i18n.js'
import { SITE } from './siteConfig.js'
import LineIcon from './LineIcon.jsx'
import MobileCarousel from './MobileCarousel.jsx'
import { Faq, Contact } from './ContactFaq.jsx'
import { AGENTS, PAIN_POINTS, PHOTOS, SEGMENTS } from './homeData.js'
import { HUB_ROWS } from './hubData.jsx'
import { SOCIAL, ICONS } from './socialLinks.jsx'
import LatestPosts from '../blog/LatestPosts.jsx'
import { useLivePlans } from '../product/useLivePlans.js'
import { CASES_SECTION, CLIENT_LOGOS } from '../product/lemifyPageData.js'
import { LEGAL_LINKS } from '../legal/common.js'
import flagPt from './assets/flags/pt.png'
import flagEn from './assets/flags/en.png'
import flagEs from './assets/flags/es.png'
import metaPartner from './assets/meta-partner.png'

const FLAGS = { pt: flagPt, en: flagEn, es: flagEs }
const MENU = [
  ['Início', '#inicio'], ['Canais', '#canais'], ['Agentes de IA', '#agentes'],
  ['Segmentos', '#segmentos'], ['Preços', '#planos'], ['Contato', '#contato'],
]
const WA_ICON = ICONS.whatsapp

/* ───────────── Topo e menu ───────────── */
function MobileHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`m-nav ${scrolled || open ? 'is-solid' : ''}`}>
        <a href="#inicio" className="m-nav__logo" aria-label="Lemify" onClick={close}>
          <img src="/logo.png" alt="Lemify" width="112" height="26" />
        </a>
        <a className="m-nav__login" href={SITE.customerArea}>{tr('Login')}</a>
        <button type="button" className={`m-burger ${open ? 'is-open' : ''}`} aria-label={tr('Menu')} aria-expanded={open} aria-controls="m-sheet" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </header>

      <div className={`m-sheet ${open ? 'is-open' : ''}`} id="m-sheet" aria-hidden={!open} inert={!open || undefined}>
        <nav aria-label={tr('Principal')}>
          {MENU.map(([label, href]) => <a key={href} href={href} onClick={close}>{tr(label)}</a>)}
        </nav>
        <div className="m-sheet__lang" role="group" aria-label={tr('Idioma')}>
          {LANGUAGES.map((l) => (
            <a key={l.code} href={`/?lang=${l.code}`} hrefLang={l.locale} lang={l.locale} aria-current={l.code === LANG ? 'true' : undefined}>
              <img src={FLAGS[l.code]} alt="" width="20" height="20" />
              {l.name}
            </a>
          ))}
        </div>
        <div className="m-sheet__cta">
          <a className="btn btn--lime btn--lg" href={SITE.demo} target="_blank" rel="noopener noreferrer">{tr('Demonstração')}</a>
          <a className="btn btn--outline-light btn--lg" href={SITE.customerArea}>{tr('Login')}</a>
        </div>
      </div>
    </>
  )
}

/* Botão fixo de demonstração: aparece depois do topo e some quando os planos, o formulário de contato ou o rodapé estão na tela, ou o aviso de cookies está aberto */
function MobileDock() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const seen = new Set()
    const update = () => setShow(window.scrollY > 420 && seen.size === 0 && !document.querySelector('.cookies'))
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      update()
    })
    document.querySelectorAll('#planos, #contato, .m-foot').forEach((el) => io.observe(el))
    update()
    window.addEventListener('scroll', update, { passive: true })
    document.addEventListener('click', update)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', update)
      document.removeEventListener('click', update)
    }
  }, [])

  return (
    <div className={`m-dock ${show ? 'is-on' : ''}`} aria-hidden={!show} inert={!show || undefined}>
      <a className="btn btn--dark btn--lg" href={SITE.demo} target="_blank" rel="noopener noreferrer">
        <span className="m-dock__ic">{WA_ICON}</span>
        {tr('Agendar demonstração')}
      </a>
    </div>
  )
}

/* ───────────── Hero ───────────── */
function MobileHero() {
  return (
    <section className="m-hero" id="inicio">
      <div className="m-wrap">
        <h1 className="m-h1">{tr('Agente de IA no WhatsApp que atende, agenda e vende.')}</h1>
        <p className="m-lead">{tr('Centralize WhatsApp, Instagram e outros canais em uma única caixa, distribua conversas por setor e conte com agentes de IA no ritmo da sua equipe.')}</p>
        <div className="m-hero__cta">
          <a className="btn btn--dark btn--lg" href={`${SITE.whatsappUrl}?text=${encodeURIComponent(tr('Olá! Vim pelo site e quero conhecer o Lemify.'))}`} target="_blank" rel="noopener noreferrer">
            {tr('Veja funcionando')}
          </a>
          <a className="btn btn--still btn--lg" href="#planos">{tr('Planos e preços')}</a>
        </div>
        <ul className="m-avatars" aria-label={AGENTS.map((a) => a.n).join(', ')}>
          {AGENTS.map((a) => (
            <li key={a.n} style={{ background: a.c }}><img src={a.img} alt="" width="52" height="52" /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ───────────── Canais ───────────── */
function MobileChannels() {
  const channels = [...HUB_ROWS[0].items, HUB_ROWS[1].items[0]]
  return (
    <section className="m-sec m-sec--tight" id="canais" aria-labelledby="m-canais-t">
      <div className="m-wrap">
        <span className="eyebrow">{tr('Centralização de canais')}</span>
        <h2 className="h2 m-h2" id="m-canais-t">{tr('Seus canais de atendimento em um único lugar')} <mark>{tr('zero caos')}</mark></h2>
        <p className="m-p">{tr('Chega de abas abertas, mensagens perdidas e clientes esperando.')} {tr('O Lemify organiza tudo para você!')}</p>
      </div>
      <ul className="m-chips m-chips--scroll" aria-label={tr('Canais')}>
        {channels.map((c) => (
          <li className="m-chip" key={c.name}>
            <span className="m-chip__ic">{c.img ? <img src={c.img} alt="" loading="lazy" /> : c.svg}</span>
            {tr(c.name)}
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ───────────── Problema ───────────── */
function MobileProblem() {
  return (
    <section className="m-sec m-sec--panel" id="problema" aria-labelledby="m-problema-t">
      <div className="m-wrap">
        <span className="eyebrow">{tr('O problema')}</span>
        <h2 className="h2 m-h2" id="m-problema-t">{tr('Todo negócio perde cliente no mesmo lugar:')} <mark>{tr('na espera.')}</mark></h2>
        <ul className="m-pains">
          {PAIN_POINTS.map((p) => (
            <li key={p.icon}>
              <LineIcon name={p.icon} className="m-pains__ic" />
              <span>{tr(p.text)}</span>
            </li>
          ))}
        </ul>
        <p className="m-punch">{tr('Seu time não precisa correr mais.')} <strong>{tr('Precisa de reforço.')}</strong></p>
      </div>
    </section>
  )
}

/* ───────────── Agentes ───────────── */
function MobileAgents() {
  return (
    <section className="m-sec" id="agentes" aria-labelledby="m-agentes-t">
      <div className="m-wrap">
        <span className="eyebrow">{tr('Agentes de IA')}</span>
        <h2 className="h2 m-h2" id="m-agentes-t">{tr('Cada agente com uma função.')}</h2>
      </div>
      <MobileCarousel label={tr('Agentes de IA')}>
        {AGENTS.map((a) => (
          <article className="m-agent" key={a.n} style={{ '--c': a.c }}>
            <img src={a.img} alt={tr(a.alt)} width="132" height="132" loading="lazy" decoding="async" />
            <h3>{a.n}</h3>
            <b>{tr(a.r)}</b>
            <p>{tr(a.d)}</p>
          </article>
        ))}
      </MobileCarousel>
    </section>
  )
}

/* ───────────── A virada ───────────── */
function MobileTurn() {
  const title = tr('A IA já está trabalhando nas grandes empresas. Na sua, ainda não.')
  const cut = title.indexOf('. ')
  const [head, mark] = cut >= 0 ? [title.slice(0, cut + 1), title.slice(cut + 2)] : [title, '']
  return (
    <section className="m-turn" id="virada" aria-labelledby="m-virada-t">
      <div className="m-wrap">
        <h2 id="m-virada-t">{head} {mark && <mark>{mark}</mark>}</h2>
        <p>{tr('O Lemify cuida da sua agenda, dos seus produtos e dos seus clientes. Responde mensagens, marca horários, faz orçamentos, completa cadastros e chama de volta quem sumiu, sem esperar que alguém da sua equipe comece.')}</p>
        <a className="btn btn--lime btn--lg" href={SITE.demo} target="_blank" rel="noopener noreferrer">{tr('Agendar demonstração')}</a>
      </div>
    </section>
  )
}

/* ───────────── Segmentos ───────────── */
function MobileSegments() {
  return (
    <section className="m-sec" id="segmentos" aria-labelledby="m-seg-t">
      <div className="m-wrap">
        <span className="eyebrow">{tr('Para quem')}</span>
        <h2 className="h2 m-h2" id="m-seg-t">{tr('Negócios que vivem de atender bem.')}</h2>
        <p className="m-p">{tr('Em cada segmento, os agentes assumem as tarefas que mais tomam o tempo da sua equipe.')}</p>
      </div>
      <MobileCarousel label={tr('Para quem')}>
        {SEGMENTS.map((x) => (
          <article className="m-seg" key={x.n}>
            <div className="m-seg__img">
              <img src={PHOTOS[x.ic]} alt={tr(x.alt)} loading="lazy" decoding="async" />
              <span><LineIcon name={x.ic} className="m-seg__ic" />{tr(x.n)}</span>
            </div>
            <h3>{tr(x.t)}</h3>
            <p>{tr(x.d)}</p>
            <a className="m-link" href={SITE.demoFor(`Meu negócio é do segmento ${x.n.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" aria-label={`${tr('Agendar demonstração')} - ${tr(x.n)}`}>
              {tr('Agendar demonstração')} <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </MobileCarousel>
    </section>
  )
}

/* ───────────── Clientes ───────────── */
function MobileProof() {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  const play = () => {
    setPlaying(true)
    video.current?.play()?.catch(() => {})
  }
  return (
    <section className="m-sec m-sec--panel" id="clientes" aria-labelledby="m-clientes-t">
      <div className="m-wrap">
        <span className="eyebrow">{tr('Clientes')}</span>
        <h2 className="h2 m-h2" id="m-clientes-t">{tr('Quem já atende com o Lemify.')}</h2>
      </div>

      <div className="m-logos" aria-label={tr('Clientes')}>
        <div className="m-logos__track">
          {[0, 1].map((dup) => CLIENT_LOGOS.map((l) => (
            <img key={`${dup}-${l.name}`} src={l.src} alt={dup === 0 ? l.name : ''} aria-hidden={dup === 1 || undefined} style={{ height: `${Math.round(l.h * 0.85)}px` }} loading="lazy" />
          )))}
        </div>
      </div>

      <MobileCarousel label={tr('Clientes')}>
        {CASES_SECTION.cards.map((c) => (
          <figure className="m-case" key={c.id}>
            <img src={c.logo} alt={c.logoAlt} style={{ height: `${Math.round(c.logoH * 0.85)}px` }} loading="lazy" />
            {c.metric ? (
              <div className="m-case__metric"><strong>{c.metric}</strong><span>{tr(c.metricLabel)}</span></div>
            ) : (
              <strong className="m-case__head">{tr(c.headline)}</strong>
            )}
            <blockquote>{tr(c.quote)}</blockquote>
            <figcaption><strong>{c.company}</strong><span>{tr(c.segment)}</span></figcaption>
          </figure>
        ))}
        <figure className={`m-video ${playing ? 'is-playing' : ''}`}>
          <video ref={video} src={CASES_SECTION.video.src} poster={CASES_SECTION.video.poster} controls={playing} playsInline preload="none" aria-label={tr(CASES_SECTION.video.label)} onPlay={() => setPlaying(true)} />
          {!playing && (
            <button type="button" className="m-video__play" onClick={play} aria-label={tr(CASES_SECTION.video.label)}>
              <span>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
                {tr('Assistir depoimento')}
              </span>
            </button>
          )}
        </figure>
      </MobileCarousel>
    </section>
  )
}

/* ───────────── Integrações ───────────── */
function MobileIntegrations() {
  return (
    <section className="m-sec" id="integracoes" aria-labelledby="m-int-t">
      <div className="m-wrap">
        <span className="eyebrow">{tr('Integrações')}</span>
        <h2 className="h2 m-h2" id="m-int-t">{tr('Conectado aos canais e sistemas que você já usa.')}</h2>
        <p className="m-p">{tr('WhatsApp, redes sociais, agenda, e-commerce, CRM e ERP trabalhando juntos com os agentes de IA, além de API aberta para conectar o resto da sua operação.')}</p>
      </div>

      {/* Três faixas que rolam sozinhas, em sentidos alternados; com movimento reduzido viram faixas roláveis com o dedo */}
      <div className="m-rows">
        {HUB_ROWS.map((row, r) => (
          <div className="m-row" key={r}>
            <ul className={`m-row__track ${row.reverse ? 'is-rev' : ''}`} style={{ '--dur': `${Math.round(parseFloat(row.dur) * 0.55)}s` }}>
              {[...row.items, ...row.items, ...row.items, ...row.items].map((c, i) => {
                const dup = i >= row.items.length
                return (
                  <li className="m-chip" key={i} aria-hidden={dup || undefined}>
                    <span className="m-chip__ic">{c.img ? <img src={c.img} alt={dup ? '' : tr(c.name)} loading="lazy" /> : c.svg}</span>
                    {tr(c.name)}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="m-wrap">
        <a className="btn btn--dark btn--lg m-full" href={SITE.demoFor('Quero ver as integrações do Lemify funcionando ao vivo.')} target="_blank" rel="noopener noreferrer">{tr('Agendar uma demonstração')}</a>
      </div>
    </section>
  )
}

/* ───────────── Planos ───────────── */
const Check = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
)
const PRICE_ROWS = ['Preço mensal', 'No plano anual (30% OFF)']

function PlanDetails({ plans, index }) {
  return (
    <details className="m-plan__more">
      <summary>{tr('Ver todos os recursos')}<i aria-hidden="true" /></summary>
      {plans.comparisonGroups.map((g, gi) => {
        const rows = g.rows.filter((r) => !PRICE_ROWS.includes(r.label) && r.values[index] !== false)
        if (!rows.length) return null
        return (
          <div key={g.group || gi}>
            {g.group && <h4>{g.group}</h4>}
            <ul>
              {rows.map((r) => {
                const v = r.values[index]
                return v === true
                  ? <li key={r.label}><Check /><span>{r.label}</span></li>
                  : <li key={r.label}><Check /><span>{r.label}: <b>{v}</b></span></li>
              })}
            </ul>
          </div>
        )
      })}
    </details>
  )
}

function MobilePlans() {
  const plans = useLivePlans()
  const [billing, setBilling] = useState('annual')
  return (
    <section className="m-sec m-sec--panel" id="planos" aria-labelledby="m-planos-t">
      <div className="m-wrap">
        <span className="eyebrow">{tr('Planos e preços')}</span>
        <h2 className="h2 m-h2" id="m-planos-t">Escolha o plano pelo volume do seu atendimento.</h2>
        <p className="m-p">Quer ver como o agente de IA atenderia na sua empresa antes de decidir? A gente mostra ao vivo.</p>
        <div className="m-bill" role="group" aria-label="Periodicidade de cobrança">
          <button type="button" className={billing === 'monthly' ? 'is-on' : undefined} aria-pressed={billing === 'monthly'} onClick={() => setBilling('monthly')}>Mensal</button>
          <button type="button" className={billing === 'annual' ? 'is-on' : undefined} aria-pressed={billing === 'annual'} onClick={() => setBilling('annual')}>Anual {plans.annualDiscount > 0 && <em>{plans.annualDiscount}% OFF</em>}</button>
        </div>
      </div>
      <MobileCarousel label={tr('Planos e preços')} className="m-car--plans">
        {plans.mainPlans.map((plan, i) => (
          <article className={`m-plan ${plan.featured ? 'is-featured' : ''}`} key={plan.code}>
            <div className="m-plan__top">
              <h3>{plan.title}</h3>
              {plan.featured && <span>Recomendado</span>}
            </div>
            <p className="m-plan__desc">{plan.description}</p>
            <div className="m-plan__price"><small>R$</small><strong>{billing === 'annual' ? plan.annual : plan.monthly}</strong><span>/mês</span></div>
            <p className="m-plan__note">{billing === 'annual' ? (plans.annualDiscount > 0 ? `no plano anual, com ${plans.annualDiscount}% de desconto` : 'no plano anual') : `ou R$ ${plan.annual}/mês no anual`}</p>
            <a className={`btn btn--lg m-full ${plan.featured ? 'btn--lime' : 'btn--dark'}`} href={SITE.demoFor(`Tenho interesse no plano ${plan.title}.`)} target="_blank" rel="noopener noreferrer">{tr('Agendar demonstração')}</a>
            <div className="m-plan__agents">
              <span aria-hidden="true">{plan.agents.map((ag) => <img key={ag.slug} src={ag.avatar} alt="" style={{ background: ag.bg }} loading="lazy" />)}</span>
              {plan.agentsText}
            </div>
            <ul className="m-plan__list">
              {plan.bullets.map((b) => <li key={b}><Check /><span>{b}</span></li>)}
            </ul>
            <PlanDetails plans={plans} index={i} />
          </article>
        ))}
      </MobileCarousel>
    </section>
  )
}

/* ───────────── Rodapé ───────────── */
function MobileFooter() {
  const groups = [
    ['Empresa', [['/#segmentos', tr('Segmentos')], ['/#agentes', tr('Agentes de IA')], ['/blog', 'Blog'], ['/#contato', tr('Contato')]]],
    ['Produto', [[SITE.apiPage, tr('API de Mensageria (WhatsApp)')], ['/#planos', tr('Planos e preços')], ['/docs', tr('Documentação')], ['/docs/api', tr('Documentação da API')]]],
    ['Legal', LEGAL_LINKS.map(([href, label]) => [href, tr(label)])],
  ]
  return (
    <footer className="m-foot">
      <div className="m-wrap">
        <img src="/logo.png" alt="Lemify" width="120" height="28" loading="lazy" />
        <p>{tr('Tecnologia com inteligência artificial para o negócio brasileiro vender, atender e crescer.')}</p>
        <div className="m-foot__social">
          {SOCIAL.map(([k, label, href, title]) => (
            <a key={k} href={href} aria-label={tr(label)} title={title} {...(k === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>{ICONS[k]}</a>
          ))}
        </div>
        <div className="m-foot__groups">
          {groups.map(([name, links]) => (
            <details key={name}>
              <summary>{tr(name)}<i aria-hidden="true" /></summary>
              <nav aria-label={tr(name)}>{links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
            </details>
          ))}
        </div>
        <a href={SITE.apiPage} className="m-foot__badge" aria-label={tr('O Lemify é Meta Business Partner. Conheça a API de mensageria para API Oficial (Waba), WhatsApp Web, Instagram, TikTok e Telegram')}>
          <img src={metaPartner} alt="Meta Business Partner" loading="lazy" />
        </a>
        <small>Lemify · {new Date().getFullYear()} · {tr('Todos os direitos reservados.')}<br />Lemify Tecnologia Ltda. · CNPJ: {SITE.cnpj}</small>
      </div>
    </footer>
  )
}

/* ───────────── Página ───────────── */
export default function MobileSite() {
  // O useSmoothScroll do desktop é quem leva até a âncora; aqui o navegador faz isso depois de montar.
  useEffect(() => {
    const raw = window.location.hash.slice(1)
    if (!raw) return
    let id = raw
    try { id = decodeURIComponent(raw) } catch { /* mantém o texto cru */ }
    const raf = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'auto' }))
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="inst msite">
      <a className="skip" href="#conteudo">{tr('Ir para o conteúdo')}</a>
      <MobileHeader />
      <main id="conteudo">
        <MobileHero />
        <MobileChannels />
        <MobileProblem />
        <MobileAgents />
        <MobileTurn />
        <MobileSegments />
        <MobileProof />
        <MobileIntegrations />
        <MobilePlans />
        <div className="m-posts"><LatestPosts /></div>
        <Faq />
        <Contact />
      </main>
      <MobileFooter />
      <MobileDock />
    </div>
  )
}
