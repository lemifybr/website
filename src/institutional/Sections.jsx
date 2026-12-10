import { Fragment, useEffect, useRef, useState } from 'react'
import { siWhatsapp, siInstagram, siMeta, siMessenger, siTelegram, siTiktok } from 'simple-icons'
import { gsap, ScrollTrigger } from './motion.jsx'
import LemisMark from './LemisMark.jsx'
import LineIcon from './LineIcon.jsx'
import LeadForm from './LeadForm.jsx'
import hubBling from './assets/integrations/hub/bling.png'
import hubContaAzul from './assets/integrations/hub/conta-azul.png'
import hubEmail from './assets/integrations/hub/email.png'
import hubGoogleCalendar from './assets/integrations/hub/google-calendar.png'
import hubMeli from './assets/integrations/hub/meli.png'
import hubOmie from './assets/integrations/hub/omie.png'
import hubPipedrive from './assets/integrations/hub/pipedrive.png'
import hubRd from './assets/integrations/hub/rd.png'
import hubSalesforce from './assets/integrations/hub/salesforce.png'
import hubShopify from './assets/integrations/hub/shopify.png'
import hubTiny from './assets/integrations/hub/tiny.webp'
import { SITE } from './siteConfig.js'
import { FAQ } from './faq.js'
import { tr } from './i18n.js'
import lemi from './assets/lemi.webp'
import sofia from './assets/sofia.webp'
import theo from './assets/theo.webp'
import otto from './assets/otto.webp'
import nico from './assets/nico.webp'
import iris from './assets/iris.webp'
import phVarejo from './assets/segments/photos/varejo.jpg'
import phClinicas from './assets/segments/photos/clinicas.jpg'
import phRestaurantes from './assets/segments/photos/restaurantes.jpg'
import phImobiliarias from './assets/segments/photos/imobiliarias.jpg'
import phBeleza from './assets/segments/photos/beleza.jpg'

/* ───────────── Dobra de Integrações + Canais (hub central) ───────────── */
const BrandIcon = ({ icon, color }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill={color || `#${icon.hex}`} aria-hidden="true">
    <path d={icon.path} />
  </svg>
)

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
  </svg>
)

const ApiCodeIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
    <line x1="14" y1="4" x2="10" y2="20" />
  </svg>
)

const LemifyMark = () => (
  <svg viewBox="-8 -8 278.17 281.01" width="44" height="44" fill="currentColor" aria-hidden="true">
    <path d="M194.65,205.1h-24.62c-7.02,0-11.41-7.58-7.93-13.67l52.68-92.07c3.48-6.09-.91-13.67-7.93-13.67h-82.05c-6.92,0-11.33-7.4-8.03-13.49l28.13-19.38c3.97-3.13,3.85-3.8,8.03-4.78h33.43c3.16,0,6.09,1.63,7.76,4.32l8.79,24.96c1.67,2.68,4.6,4.32,7.76,4.32h42.36c7.06,0,11.45,7.66,7.88,13.75l-59.26,101.14c-1.64,2.8-3.75,8.58-6.99,8.58Z" />
    <path d="M143.38,220.81c1.66-1.14,2.91-2.89,3.1-4.9.48-5.1-3.48-9.99-9.11-9.99h-5.66c-5.5,0-11,.48-16.37,1.61-13.47,2.85-16.32,7.09-19.7,21.48-3.78-16.15-6.92-19.51-25.13-22.48-2.52-.41-5.1-.61-7.66-.61h-7.53c-7.02,0-11.41-7.58-7.93-13.67l52.68-92.07c3.48-6.09-.91-13.67-7.93-13.67h-24.62c-1.22,0-2.34.65-2.96,1.7L1.27,196.24c-3.57,6.09.82,13.75,7.88,13.75h42.36c3.16,0,6.1,1.63,7.76,4.32l8.79,24.96c1.67,2.68,4.6,4.32,7.76,4.32h29.57c3.87,0,7.61-1.32,10.62-3.74Z" />
  </svg>
)

const HUB_ROWS = [
  {
    dur: '56s',
    reverse: false,
    items: [
      { name: 'WhatsApp Business', svg: <BrandIcon icon={siWhatsapp} /> },
      { name: 'Instagram', svg: <BrandIcon icon={siInstagram} color="#E1306C" /> },
      { name: 'Meta', svg: <BrandIcon icon={siMeta} /> },
      { name: 'Messenger', svg: <BrandIcon icon={siMessenger} /> },
      { name: 'Telegram', svg: <BrandIcon icon={siTelegram} /> },
      { name: 'TikTok', svg: <BrandIcon icon={siTiktok} /> },
      { name: 'Chat do site', svg: <ChatIcon /> },
    ],
  },
  {
    dur: '62s',
    reverse: true,
    items: [
      { name: 'E-mail', img: hubEmail },
      { name: 'Google Agenda', img: hubGoogleCalendar },
      { name: 'Mercado Livre', img: hubMeli, square: true },
      { name: 'Shopify', img: hubShopify },
      { name: 'Pipedrive', img: hubPipedrive, square: true },
      { name: 'RD Station', img: hubRd, square: true },
    ],
  },
  {
    dur: '58s',
    reverse: false,
    items: [
      { name: 'Conta Azul', img: hubContaAzul, square: true },
      { name: 'Bling', img: hubBling, square: true },
      { name: 'Omie', img: hubOmie, square: true },
      { name: 'Tiny ERP', img: hubTiny, square: true },
      { name: 'Salesforce', img: hubSalesforce },
      { name: 'Integração aberta (API)', svg: <ApiCodeIcon /> },
    ],
  },
]

export function IntegrationsHub() {
  const sectionRef = useRef(null)
  const [paused, setPaused] = useState(true)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      setPaused(!entry.isIntersecting)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className={`ihub panel ${paused ? 'is-paused' : ''}`} id="integracoes" aria-labelledby="integracoes-titulo">
      <div className="wrap">
        <div className="head ihub__head">
          <span className="eyebrow">{tr('Integrações')}</span>
          <h2 id="integracoes-titulo" className="h2">{tr('Conectado aos canais e sistemas que você já usa.')}</h2>
          <p className="head__p">
            {tr('WhatsApp, redes sociais, agenda, e-commerce, CRM e ERP trabalhando juntos com os agentes de IA, além de API aberta para conectar o resto da sua operação.')}
          </p>
        </div>
      </div>

      <div className="ihub__stage">
        <div className="ihub__rows">
          {HUB_ROWS.map((row, rowIdx) => {
            const half = [...row.items, ...row.items]
            return (
              <div className="ihub__row" key={rowIdx}>
                <div
                  className={`ihub__track ${row.reverse ? 'is-rev' : ''}`}
                  style={{ '--dur': row.dur }}
                >
                  {[...half, ...half].map((item, i) => {
                    const isDup = i >= row.items.length
                    return (
                      <span
                        className="ihub__pill"
                        key={`${rowIdx}-${i}`}
                        aria-hidden={isDup || undefined}
                      >
                        <span className={`ihub__icon ${item.square ? 'is-sq' : ''}`}>
                          {item.img ? (
                            <img src={item.img} alt={isDup ? '' : tr(item.name)} loading="lazy" decoding="async" />
                          ) : (
                            item.svg
                          )}
                        </span>
                        <span>{tr(item.name)}</span>
                      </span>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        <div className="ihub__core" aria-hidden="true">
          <LemifyMark />
        </div>
      </div>

      <div className="wrap ihub__foot">
        <a
          className="btn btn--lime"
          href={SITE.demoFor('Quero ver as integrações do Lemify funcionando ao vivo.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          {tr('Agendar uma demonstração')}
        </a>
      </div>
    </section>
  )
}

/* ───────────── O problema ───────────── */
const PAIN_POINTS = [
  { icon: 'mensagem', text: 'A mensagem que chega fora do horário.' },
  { icon: 'demora', text: 'O orçamento que demora.' },
  { icon: 'consulta', text: 'O paciente que esquece a consulta.' },
  { icon: 'metade', text: 'O cadastro pela metade.' },
  { icon: 'silencio', text: 'O cliente que parou de responder.' },
  { icon: 'fila', text: 'A fila no horário de pico.' },
  { icon: 'vago', text: 'O horário que ficou vago na agenda.' },
  { icon: 'numeros', text: 'A decisão tomada sem números.' },
]

/* Laço desenhado à mão em volta do trecho, traçado quando ele aparece na tela */
function Lasso({ children }) {
  const ref = useRef(null)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setDrawn(true)
      io.disconnect()
    }, { threshold: 1, rootMargin: '0px 0px -25% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <span ref={ref} className={`lasso ${drawn ? 'is-drawn' : ''}`}>
      {children}
      <svg viewBox="0 0 340 100" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M262 18C200 3 84 3 34 24C-4 40 4 72 54 85C122 102 260 98 312 75C350 56 340 26 280 13C232 3 170 6 116 17" />
      </svg>
    </span>
  )
}

export function Problem() {
  return (
    <section className="problem" id="problema" aria-labelledby="problema-titulo">
      <div className="wrap">
        <div className="head head--center" data-reveal>
          <span className="eyebrow">{tr('O problema')}</span>
          <h2 id="problema-titulo" className="h2">{tr('Todo negócio perde cliente no mesmo lugar:')} <Lasso>{tr('na espera.')}</Lasso></h2>
        </div>

        <ul className="problem__grid" data-stagger>
          {PAIN_POINTS.map((item) => (
            <li className="problem__card" key={item.icon}>
              <LineIcon name={item.icon} className="problem__icon" />
              <p>{tr(item.text)}</p>
            </li>
          ))}
        </ul>

        <p className="problem__punch" data-reveal>
          <span>{tr('Seu time não precisa correr mais.')}</span> <strong>{tr('Precisa de reforço.')}</strong>
        </p>
      </div>
    </section>
  )
}

/* ───────────── A virada: entrada suave palavra por palavra ───────────── */
const TURN_TITLE = tr('Não é mais um sistema para operar. É o trabalho já feito!')
const [TURN_HEAD, TURN_HIGHLIGHT] = (() => {
  const idx = TURN_TITLE.indexOf('. ')
  return idx >= 0 ? [TURN_TITLE.slice(0, idx + 1), TURN_TITLE.slice(idx + 2)] : [TURN_TITLE, '']
})()

export function Turn() {
  const section = useRef(null)
  const title = useRef(null)
  const lead = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const words = title.current.querySelectorAll('.turn__word')
      const arcs = title.current.querySelectorAll('.turn__underline path')
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: 'top 76%',
          once: true,
          invalidateOnRefresh: true,
        },
      })
      // As palavras sobem já com a cor cheia: a máscara faz a entrada, sem esmaecer o texto.
      tl.fromTo(
        words,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.68,
          ease: 'power3.out',
          stagger: 0.045,
          clearProps: 'transform',
        },
      )
      // O risco é "desenhado" da esquerda para a direita, como uma caneta passando sob a frase.
      if (arcs.length) {
        tl.fromTo(
          arcs,
          { clipPath: 'inset(-12px 100% -12px -12px)' },
          {
            clipPath: 'inset(-12px -12px -12px -12px)',
            duration: 0.85,
            stagger: 0.28,
            ease: 'power2.inOut',
          },
          '-=0.1',
        )
      }
      tl.fromTo(
        lead.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
        '-=0.45',
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="turn panel" id="virada" ref={section} aria-labelledby="virada-titulo">
      <div className="wrap turn__in">
        <h2 id="virada-titulo" className="turn__title" ref={title} aria-label={TURN_TITLE}>
          {TURN_HEAD.split(' ').map((word, i) => (
            <Fragment key={i}>
              <span className="turn__mask" aria-hidden="true">
                <span className="turn__word">{word}</span>
              </span>{' '}
            </Fragment>
          ))}
          {TURN_HIGHLIGHT && (
            <>
              <br />
              <span className="turn__underline" aria-hidden="true">
                {TURN_HIGHLIGHT.split(' ').map((word, i, arr) => (
                  <Fragment key={i}>
                    <span className="turn__mask">
                      <span className="turn__word">{word}</span>
                    </span>
                    {i < arr.length - 1 ? ' ' : ''}
                  </Fragment>
                ))}
                <svg viewBox="0 0 420 34" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    className="turn__arc-a"
                    pathLength="1"
                    vectorEffect="non-scaling-stroke"
                    d="M4 22C112 5 294 3 416 14"
                  />
                  <path
                    className="turn__arc-b"
                    pathLength="1"
                    vectorEffect="non-scaling-stroke"
                    d="M44 30C156 16 296 14 392 22"
                  />
                </svg>
              </span>
            </>
          )}
        </h2>
        <p className="turn__lead" ref={lead}>
          {tr('O Lemify cuida da sua agenda, dos seus produtos e dos seus clientes. Responde mensagens, marca horários, faz orçamentos, completa cadastros e chama de volta quem sumiu, sem esperar que alguém da sua equipe comece.')}
        </p>
      </div>
    </section>
  )
}

/* ───────────── Segmentos: grade de cartões ───────────── */
const PHOTOS = { clinicas: phClinicas, varejo: phVarejo, restaurantes: phRestaurantes, imobiliarias: phImobiliarias, beleza: phBeleza }

const SEGMENTS = [
  { n: 'Clínicas', ic: 'clinicas', alt: 'Profissional de saúde com uniforme verde e estetoscópio', t: 'Agenda cheia sem a recepção parar', d: 'A IA agenda, confirma e remarca consultas pelo WhatsApp, e a sua equipe cuida de quem está na sala de espera.' },
  { n: 'Varejo', ic: 'varejo', alt: 'Vendedora de avental verde atendendo numa floricultura', t: 'Responda na hora e feche mais vendas', d: 'A IA responde dúvidas de estoque, preço e entrega e leva o cliente até a compra, mesmo quando a loja está cheia ou fechada.' },
  { n: 'Restaurantes', ic: 'restaurantes', alt: 'Chef de cozinha preparando prato em restaurante', t: 'Pedidos e dúvidas sem fila, no horário de pico', d: 'A IA atende dúvidas de cardápio, anota pedidos e avisa a cozinha, enquanto você cuida do balcão e das entregas.' },
  { n: 'Imobiliárias', ic: 'imobiliarias', alt: 'Corretor de imóveis de terno entregando as chaves de uma casa', t: 'Cada interessado atendido, cada visita marcada', d: 'A IA responde quem pergunta sobre um imóvel, entende o que a pessoa procura e marca a visita na sua agenda.' },
  { n: 'Beleza e estética', ic: 'beleza', alt: 'Esteticista realizando procedimento facial em clínica de estética', t: 'Agenda preenchida e clientes de volta', d: 'A IA preenche os horários, lembra o cliente do atendimento e chama de volta quem sumiu.' },
]

const SegArrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

/**
 * Segmentos atendidos: no desktop a seção fixa e os cartões andam para a esquerda com o scroll enquanto
 * o painel ao lado mostra o segmento em foco. No celular vira um carrossel com encaixe.
 */
export function Products() {
  const root = useRef(null)
  const track = useRef(null)
  const st = useRef(null)
  const onRef = useRef(0)
  const settled = useRef(0)
  const [on, setOn] = useState(0)
  const [pinned, setPinned] = useState(false)
  const N = SEGMENTS.length
  const s = SEGMENTS[on]

  useEffect(() => {
    const mm = gsap.matchMedia()
    // O movimento acompanha a rolagem da própria pessoa, então vale também com "reduzir movimento".
    mm.add('(min-width: 901px)', () => {
      // A classe entra já no DOM para as medidas abaixo usarem o layout fixado (o React repete no próximo render).
      const stage = root.current.querySelector('.segs__stage')
      stage.classList.add('is-pinned')
      setPinned(true)
      // Sanfona: os cartões ficam lado a lado e o scroll só troca qual deles está aberto.
      // Um por vez: cada gesto de rolagem anda um passo na direção em que a pessoa rolou, a partir do
      // último passo escolhido, e o encaixe leva a rolagem até ele mesmo num giro rápido da roda.
      const show = (i) => { if (i !== onRef.current) { onRef.current = i; setOn(i) } }
      const step = (p) => {
        const i = Math.round(p * (N - 1))
        return Math.max(settled.current - 1, Math.min(settled.current + 1, i))
      }
      const next = (p) => {
        const d = p * (N - 1) - settled.current
        // O passo é decidido já aqui: se o encaixe for interrompido por mais rolagem, o próximo parte dele.
        if (Math.abs(d) > 0.04) settled.current = Math.max(0, Math.min(N - 1, settled.current + Math.sign(d)))
        return settled.current / (N - 1)
      }
      const trigger = ScrollTrigger.create({
        trigger: stage, pin: true, start: 'center center+=35', end: () => `+=${window.innerHeight * 0.8 * (N - 1)}`,
        // Remede antes das animações abaixo dela, que dependem do espaço extra que o pin cria.
        invalidateOnRefresh: true, refreshPriority: 1,
        snap: {
          snapTo: next,
          duration: { min: 0.25, max: 0.6 }, delay: 0.06, ease: 'power2.inOut',
          onComplete: () => show(settled.current),
        },
        onUpdate: (self) => show(step(self.progress)),
        // Ao entrar ou sair pelas pontas, o passo de partida é o da ponta.
        onEnter: () => { settled.current = 0 },
        onEnterBack: () => { settled.current = N - 1 },
        onLeave: () => { settled.current = N - 1; show(N - 1) },
        onLeaveBack: () => { settled.current = 0; show(0) },
      })
      st.current = trigger
      // Remede depois que fontes e layout assentarem.
      const t = setTimeout(() => ScrollTrigger.refresh(), 300)
      return () => { clearTimeout(t); st.current = null; stage.classList.remove('is-pinned'); setPinned(false) }
    })
    return () => mm.revert()
  }, [N])

  // No carrossel (celular), o cartão mais visível vira o ativo.
  useEffect(() => {
    if (pinned) return undefined
    const view = track.current.parentElement
    const cards = [...track.current.children]
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { const i = cards.indexOf(e.target); onRef.current = i; setOn(i) } })
    }, { root: view, threshold: 0.6 })
    cards.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [pinned])

  const goTo = (k) => {
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (st.current) {
      const t = st.current
      // Clique nos pontos ou numa tira pode pular vários passos de uma vez.
      settled.current = k
      window.scrollTo({ top: t.start + (t.end - t.start) * (k / (N - 1)) + 2, behavior: reduced ? 'auto' : 'smooth' })
    } else {
      const card = track.current.children[k]
      card?.parentElement.parentElement.scrollTo({ left: card.offsetLeft - 16, behavior: reduced ? 'auto' : 'smooth' })
    }
  }

  return (
    <section className="segs" id="segmentos" ref={root} aria-labelledby="produtos-titulo">
      <div className="wrap">
        <div className="head head--center segs__head" data-reveal>
          <span className="eyebrow">{tr('Para quem')}</span>
          <h2 id="produtos-titulo" className="h2">{tr('Negócios que vivem de atender bem.')}</h2>
          <p className="head__p">{tr('Em cada segmento, os agentes assumem as tarefas que mais tomam o tempo da sua equipe.')}</p>
        </div>
      </div>

      <div className={`segs__stage ${pinned ? 'is-pinned' : ''}`}>
        <div className="segs__info">
          <div className="segs__copy" key={on} aria-live="polite">
            <span className="segs__tag"><LineIcon name={s.ic} className="seg__icon" />{tr(s.n)}</span>
            <h3>{tr(s.t)}</h3>
            <p>{tr(s.d)}</p>
          </div>
          <div className="segs__nav">
            <div className="segs__dots" role="group" aria-label={tr('Para quem')}>
              {SEGMENTS.map((x, k) => (
                <button
                  key={x.n}
                  type="button"
                  className={k === on ? 'is-on' : ''}
                  aria-label={tr(x.n)}
                  aria-current={k === on || undefined}
                  onClick={() => goTo(k)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="segs__view">
          <div className="segs__track" ref={track}>
            {SEGMENTS.map((x, k) => (
              <article
                className={`seg ${k === on ? 'is-on' : ''}`}
                key={x.n}
                aria-label={tr(x.n)}
                onClick={pinned && k !== on ? () => goTo(k) : undefined}
              >
                <div className="seg__media">
                  <img src={PHOTOS[x.ic]} alt={tr(x.alt)} loading="lazy" decoding="async" />
                  <span className="seg__label" aria-hidden="true">{tr(x.n)}</span>
                  <a
                    className="seg__cta"
                    href={SITE.demoFor(`Meu negócio é do segmento ${x.n.toLowerCase()}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={pinned && k !== on ? -1 : 0}
                    aria-label={`${tr('Agendar demonstração')} - ${tr(x.n)}`}
                  >
                    <span>{tr('Agendar demonstração')}</span>
                    <span className="seg__cta-arrow" aria-hidden="true"><SegArrow /></span>
                  </a>
                </div>
                <div className="seg__cap">
                  <span className="segs__tag"><LineIcon name={x.ic} className="seg__icon" />{tr(x.n)}</span>
                  <h3>{tr(x.t)}</h3>
                  <p>{tr(x.d)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────── Agentes: painel sticky troca com o scroll ───────────── */
const AGENTS = [
  { n: 'Lemi', r: 'Atendimento', d: 'Atende na hora, em todos os canais.', img: lemi, alt: 'Lemi, mascote amarelo de moletom verde, acenando', c: '#ecfccb', b: '#ecfccb' },
  { n: 'Sofia', r: 'Agendamento', d: 'Agenda, confirma e remarca.', img: sofia, alt: 'Sofia, mascote azul de laço lima, piscando', c: '#dcf0fe', b: '#dcf0fe' },
  { n: 'Theo', r: 'Vendas', d: 'Cuida das vendas e do funil.', img: theo, alt: 'Theo, mascote verde-sálvia de gravata', c: '#e6fbf0', b: '#e6fbf0' },
  { n: 'Otto', r: 'Enriquecimento', d: 'Completa o cadastro de cada cliente.', img: otto, alt: 'Otto, mascote rosa com as mãos no rosto', c: '#fce7f3', b: '#fce7f3' },
  { n: 'Nico', r: 'Orçamentos', d: 'Monta orçamentos na hora, direto na conversa.', img: nico, alt: 'Nico, mascote laranja de jaqueta verde, sorrindo', c: '#fff2e0', b: '#fff2e0' },
  { n: 'Íris', r: 'Relatórios', d: 'Transforma conversas em números para decidir.', img: iris, alt: 'Íris, mascote lilás de óculos, pensativa', c: '#f3f0fe', b: '#f3f0fe' },
]

export function Agents() {
  const root = useRef(null)
  const [on, setOn] = useState(0)
  // O agente ativo é o da linha que cruza a altura de 55% da tela. Medido a cada rolagem, não depende de
  // posições calculadas antes (que mudam quando imagens carregam ou quando a seção de segmentos fixa).
  useEffect(() => {
    const rows = [...root.current.querySelectorAll('.agent')]
    let raf = 0
    const pick = () => {
      raf = 0
      const line = window.innerHeight * 0.55
      let k = rows.findIndex((r) => { const b = r.getBoundingClientRect(); return b.top <= line && b.bottom > line })
      if (k < 0) k = rows[0].getBoundingClientRect().top > line ? 0 : rows.length - 1
      setOn((prev) => (prev === k ? prev : k))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    pick()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  return (
    <section className="agents" id="agentes" ref={root} aria-labelledby="agentes-titulo" style={{ '--ac': AGENTS[on].c }}>
      <div className="wrap agents__grid">
        <div className="agents__stick">
          <LemisMark />
          <h2 id="agentes-titulo" className="h2">{tr('Cada agente com uma função.')}</h2>
        </div>
        <ul className="agents__list">
          {AGENTS.map((a, k) => (
            <li key={a.n} className={`agent ${k === on ? 'is-on' : ''}`} onMouseEnter={() => setOn(k)} style={{ '--c': a.c, '--badge': a.b }}>
              <div className="agent__row">
                <img src={a.img} alt={tr(a.alt)} className="agent__img" loading="lazy" decoding="async" />
                <div>
                  <h3>{a.n}</h3>
                  <b>{tr(a.r)}</b>
                  <p>{tr(a.d)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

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
