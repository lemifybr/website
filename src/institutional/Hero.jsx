import { useEffect, useRef } from 'react'
import { gsap } from './motion.jsx'
import Particles from './Particles.jsx'
import Typewriter from './Typewriter.jsx'
import { SITE } from './siteConfig.js'
import { tr } from './i18n.js'
import lemi from './assets/lemi.webp'
import sofia from './assets/sofia.webp'
import theo from './assets/theo.webp'
import iris from './assets/iris.webp'

/* Barras da semana exibidas no card flutuante de vendas */
const BARS = [46, 32, 82, 54, 68, 96, 40]
const DAYS = tr('D S T Q Q S S').split(' ')

/* Palavras e ícones monocromáticos (Icons8) exibidos no mini carrossel vertical acima do título */
const PILL_ITEMS = [
  { label: tr('Atendimento'), icon: 'https://img.icons8.com/fluency-systems-regular/48/0e2421/chat.png' },
  { label: tr('Canais'), icon: 'https://img.icons8.com/fluency-systems-regular/48/0e2421/communication.png' },
  { label: tr('Setores'), icon: 'https://img.icons8.com/fluency-systems-regular/48/0e2421/company.png' },
  { label: tr('CRM'), icon: 'https://img.icons8.com/fluency-systems-regular/48/0e2421/combo-chart.png' },
  { label: tr('Agenda'), icon: 'https://img.icons8.com/fluency-systems-regular/48/0e2421/calendar.png' },
  { label: tr('Agentes de IA'), icon: 'https://img.icons8.com/fluency-systems-regular/48/0e2421/artificial-intelligence.png' },
]

export default function Hero() {
  const stageRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const mm = gsap.matchMedia()

    // No desktop: no topo da página, rolar para baixo revela os 4 cards primeiro antes de liberar a rolagem.
    // O listener não-passivo de wheel fica ativo apenas enquanto a página está no topo, sendo removido ao rolar
    // para não impactar a fluidez do restante da página.
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const sales = stage.querySelector('.hcard--sales')
      const agents = stage.querySelector('.hcard--agents')
      const pipeline = stage.querySelector('.hcard--pipeline')
      const bookings = stage.querySelector('.hcard--bookings')

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      tl.fromTo(
        sales,
        { y: 180, opacity: 0, rotate: -14, scale: 0.92 },
        { y: 0, opacity: 1, rotate: -7, scale: 1, duration: 0.58 },
        0,
      )
        .fromTo(
          pipeline,
          { y: 180, opacity: 0, rotate: 13, scale: 0.92 },
          { y: 0, opacity: 1, rotate: 6, scale: 1, duration: 0.58 },
          0.07,
        )
        .fromTo(
          agents,
          { y: 130, opacity: 0, rotate: 14, scale: 0.9 },
          { y: 0, opacity: 1, rotate: 7, scale: 1, duration: 0.54 },
          0.14,
        )
        .fromTo(
          bookings,
          { y: 130, opacity: 0, rotate: -13, scale: 0.9 },
          { y: 0, opacity: 1, rotate: -6, scale: 1, duration: 0.54 },
          0.2,
        )

      const TRAVEL = 280
      const hasDeepHash = window.location.hash && window.location.hash !== '#inicio'
      let target = window.scrollY > 4 || hasDeepHash ? 1 : 0
      let releaseAt = 0
      let progressTween = null
      let wheelAttached = false

      tl.progress(target)

      const animateTo = (next, duration = 0.36) => {
        target = Math.max(0, Math.min(1, next))
        progressTween?.kill()
        progressTween = gsap.to(tl, {
          progress: target,
          duration,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }

      const normalizeDeltaY = (e) => {
        if (e.deltaMode === 1) return e.deltaY * 32
        if (e.deltaMode === 2) return e.deltaY * window.innerHeight
        return e.deltaY
      }

      const detachWheel = () => {
        if (!wheelAttached) return
        wheelAttached = false
        window.removeEventListener('wheel', onWheel, { capture: true })
      }

      const attachWheel = () => {
        if (wheelAttached) return
        wheelAttached = true
        window.addEventListener('wheel', onWheel, { passive: false, capture: true })
      }

      function onWheel(e) {
        if (e.ctrlKey || Math.abs(e.deltaY) < 0.5) return
        if (window.scrollY > 2) {
          detachWheel()
          return
        }
        if (e.target instanceof Element && e.target.closest('[data-lenis-prevent]')) return

        const dy = normalizeDeltaY(e)
        const now = performance.now()

        if (dy > 0) {
          if (target < 1) {
            if (e.cancelable) e.preventDefault()
            const next = Math.min(1, target + dy / TRAVEL)
            animateTo(next)
            if (next >= 1) releaseAt = now + 180
            return
          }
          if (now < releaseAt) {
            if (e.cancelable) e.preventDefault()
            return
          }
          // Cards já apareceram e a inércia passou: libera o scroll nativo imediatamente
          detachWheel()
          return
        }

        if (dy < 0 && target > 0) {
          if (e.cancelable) e.preventDefault()
          releaseAt = 0
          animateTo(target + dy / TRAVEL)
        }
      }

      const onKeyDown = (e) => {
        if (window.scrollY > 2 || target >= 1) return
        if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable]')) return
        if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
          e.preventDefault()
          releaseAt = performance.now() + 180
          animateTo(1, 0.55)
        }
      }

      const onScroll = () => {
        if (window.scrollY > 6) {
          detachWheel()
          if (target < 1) {
            releaseAt = 0
            animateTo(1, 0.3)
          }
        } else if (window.scrollY <= 2) {
          attachWheel()
        }
      }

      if (window.scrollY <= 2) attachWheel()
      window.addEventListener('keydown', onKeyDown)
      window.addEventListener('scroll', onScroll, { passive: true })

      return () => {
        progressTween?.kill()
        detachWheel()
        window.removeEventListener('keydown', onKeyDown)
        window.removeEventListener('scroll', onScroll)
      }
    })

    // Pausa o balanço contínuo dos cards quando o hero sai da tela
    const io = new IntersectionObserver(([entry]) => {
      stage.classList.toggle('is-offscreen', !entry.isIntersecting)
    })
    io.observe(stage)

    return () => {
      io.disconnect()
      mm.revert()
    }
  }, [])

  return (
    <div className="hero-stage" id="inicio" ref={stageRef}>
      <section className="hero panel">
        <Particles />
        <div className="hero__glass" aria-hidden="true" />

        <div className="wrap hero__copy">
          <div className="hero-ticker" aria-label={PILL_ITEMS.map((item) => item.label).join(', ')}>
            <div className="hero-ticker__window" aria-hidden="true">
              <div className="hero-ticker__track">
                {[...PILL_ITEMS, PILL_ITEMS[0]].map((item, idx) => (
                  <span className="hero-ticker__item" key={`${item.label}-${idx}`}>
                    <img src={item.icon} alt="" width="20" height="20" decoding="async" />
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <h1 className="display">
            {tr('Organize seu atendimento e venda mais sem aumentar o time.')}
          </h1>
          <p className="hero__lead">
            <Typewriter text={tr('Centralize WhatsApp, Instagram e outros canais em uma única caixa, distribua conversas por setor e conte com agentes de IA no ritmo da sua equipe.')} />
          </p>
          <a
            className="btn btn--dark"
            href={`${SITE.whatsappUrl}?text=${encodeURIComponent(tr('Olá! Vim pelo site e quero conhecer o Lemify.'))}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {tr('Veja funcionando')}
          </a>
        </div>
      </section>

      {/* Fora do overflow:hidden do painel para os cards inferiores poderem pousar na divisão do hero */}
      <div className="hero__cards" aria-hidden="true">
        {/* Topo esquerdo: card da Íris com relatório de vendas da semana */}
        <div className="hcard hcard--iris hcard--sales">
          <div className="hcard__body">
            <div className="hcard__top hcard__top--center">
              <div className="hcard__person hcard__person--iris">
                <span className="hcard__avatar hcard__avatar--iris">
                  <img src={iris} alt="" width="36" height="36" />
                  <i className="hcard__dot" />
                </span>
                <div>
                  <strong>Íris</strong>
                  <span>{tr('Relatórios')}</span>
                </div>
              </div>
              <span className="hcard__pill hcard__pill--iris">+38%</span>
            </div>
            <div className="hcard__metric">
              <span className="hcard__label">{tr('Vendas pela IA')}</span>
              <strong className="hcard__val">{tr('R$ 48.920')}</strong>
            </div>
            <div className="hcard__bars">
              {BARS.map((h, i) => (
                <div className="hcard__col" key={i}>
                  <span className="hcard__bar" style={{ '--h': `${h}%` }} />
                  <small>{DAYS[i]}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Inferior esquerdo: equipe de agentes ativa 24/7 (na divisão do hero) */}
        <div className="hcard hcard--dark hcard--agents">
          <div className="hcard__body">
            <div className="hcard__avatars">
              <img src={lemi} alt="" width="34" height="34" style={{ background: '#d8fe6a' }} />
              <img src={sofia} alt="" width="34" height="34" style={{ background: '#bcd8ff' }} />
              <img src={theo} alt="" width="34" height="34" style={{ background: '#c9dbb8' }} />
            </div>
            <strong className="hcard__stat">{tr('6 agentes')}</strong>
            <span className="hcard__sub">{tr('Trabalhando 24/7')}</span>
          </div>
        </div>

        {/* Topo direito: card do Theo (vendas + pipeline ativo) */}
        <div className="hcard hcard--theo hcard--pipeline">
          <div className="hcard__body">
            <div className="hcard__person hcard__person--theo">
              <span className="hcard__avatar hcard__avatar--theo">
                <img src={theo} alt="" width="38" height="38" />
                <i className="hcard__dot" />
              </span>
              <div>
                <strong>Theo</strong>
                <span>{tr('Agente de vendas')}</span>
              </div>
            </div>
            <div className="hcard__metric">
              <span className="hcard__label">{tr('Pipeline ativo')}</span>
              <strong className="hcard__big">{tr('R$ 124.800')}</strong>
            </div>
          </div>
        </div>

        {/* Inferior direito: card da Sofia com agendamentos da semana (na divisão do hero) */}
        <div className="hcard hcard--sofia hcard--bookings">
          <div className="hcard__body">
            <div className="hcard__top hcard__top--center">
              <div className="hcard__person hcard__person--light">
                <span className="hcard__avatar hcard__avatar--sofia">
                  <img src={sofia} alt="" width="36" height="36" />
                  <i className="hcard__dot" />
                </span>
                <div>
                  <strong>Sofia</strong>
                  <span>{tr('Agendamento')}</span>
                </div>
              </div>
              <span className="hcard__pill hcard__pill--sofia">+24%</span>
            </div>
            <div className="hcard__numrow">
              <strong className="hcard__val">142</strong>
              <span className="hcard__muted">{tr('esta semana')}</span>
            </div>
            <svg className="hcard__spark" viewBox="0 0 180 44" fill="none" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hero-bookings-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#89AFE0" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#89AFE0" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M2 36 C24 32, 34 21, 54 24 C76 27, 86 13, 108 15 C130 17, 142 6, 174 8 L174 44 L2 44 Z" fill="url(#hero-bookings-grad)" />
              <path d="M2 36 C24 32, 34 21, 54 24 C76 27, 86 13, 108 15 C130 17, 142 6, 174 8" stroke="#1e497a" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="174" cy="8" r="3.5" fill="#1e497a" stroke="#d8fe6a" strokeWidth="2" />
            </svg>
            <div className="hcard__foot">
              <i />
              <span>{tr('Confirmados na hora')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
