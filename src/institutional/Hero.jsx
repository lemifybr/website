import { useEffect, useRef } from 'react'
import { gsap } from './motion.jsx'
import Particles from './Particles.jsx'
import Typewriter from './Typewriter.jsx'
import Rotator from './Rotator.jsx'
import { SITE } from './siteConfig.js'
import { tr } from './i18n.js'
import lemi from './assets/lemi.webp'
import sofia from './assets/sofia.webp'
import theo from './assets/theo.webp'

/* Do que os agentes cuidam: o título passa por estas opções, nesta ordem, e para em "de tudo" */
const CARE = [tr('do atendimento'), tr('do agendamento'), tr('do orçamento'), tr('do CRM'), tr('de tudo')]

/* Barras da semana exibidas no card flutuante de vendas */
const BARS = [46, 32, 82, 54, 68, 96, 40]
const DAYS = tr('D S T Q Q S S').split(' ')

export default function Hero() {
  const stageRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const mm = gsap.matchMedia()

    // No desktop: no topo da página (scrollY === 0), rolar sobe apenas os cards sem mover a página;
    // só depois de os cards aparecerem o scroll normal da página acontece (sem espaço extra após o hero).
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const sales = stage.querySelector('.hcard--sales')
      const agents = stage.querySelector('.hcard--agents')
      const pipeline = stage.querySelector('.hcard--pipeline')
      const bookings = stage.querySelector('.hcard--bookings')

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })

      tl.fromTo(
        sales,
        { y: 220, opacity: 0, rotate: -14, scale: 0.92 },
        { y: 0, opacity: 1, rotate: -7, scale: 1, duration: 0.65 },
        0,
      )
        .fromTo(
          pipeline,
          { y: 220, opacity: 0, rotate: 13, scale: 0.92 },
          { y: 0, opacity: 1, rotate: 6, scale: 1, duration: 0.65 },
          0.08,
        )
        .fromTo(
          agents,
          { y: 160, opacity: 0, rotate: 14, scale: 0.9 },
          { y: 0, opacity: 1, rotate: 7, scale: 1, duration: 0.62 },
          0.18,
        )
        .fromTo(
          bookings,
          { y: 160, opacity: 0, rotate: -13, scale: 0.9 },
          { y: 0, opacity: 1, rotate: -6, scale: 1, duration: 0.62 },
          0.26,
        )

      const TRAVEL = 360
      const hasDeepHash = window.location.hash && window.location.hash !== '#inicio'
      let target = window.scrollY > 4 || hasDeepHash ? 1 : 0
      let releaseAt = 0
      let progressTween = null

      tl.progress(target)

      const animateTo = (next, duration = 0.42) => {
        target = Math.max(0, Math.min(1, next))
        progressTween?.kill()
        progressTween = gsap.to(tl, {
          progress: target,
          duration,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }

      const block = (e) => {
        if (e.cancelable) e.preventDefault()
        e.stopImmediatePropagation()
        e.lenisStopPropagation = true
      }

      const normalizeDeltaY = (e) => {
        if (e.deltaMode === 1) return e.deltaY * 32
        if (e.deltaMode === 2) return e.deltaY * window.innerHeight
        return e.deltaY
      }

      const onWheel = (e) => {
        if (e.ctrlKey || Math.abs(e.deltaY) < 0.5) return
        if (window.scrollY > 2) return
        if (e.target instanceof Element && e.target.closest('[data-lenis-prevent]')) return

        const dy = normalizeDeltaY(e)
        const now = performance.now()

        // Descendo no topo: página imóvel, apenas os cards sobem até 100%
        if (dy > 0) {
          if (target < 1) {
            block(e)
            const next = Math.min(1, target + dy / TRAVEL)
            animateTo(next)
            if (next >= 1) releaseAt = now + 260
            return
          }
          // Absorve a inércia residual da mesma rolada logo após os cards terminarem de subir
          if (now < releaseAt) block(e)
          return
        }

        // Subindo já no topo: recolhe os cards de volta sem mover a página
        if (dy < 0 && target > 0) {
          block(e)
          releaseAt = 0
          animateTo(target + dy / TRAVEL)
        }
      }

      const onKeyDown = (e) => {
        if (window.scrollY > 2 || target >= 1) return
        if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable]')) return
        if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
          e.preventDefault()
          releaseAt = performance.now() + 260
          animateTo(1, 0.65)
        }
      }

      // Se o usuário pular via barra de rolagem ou link de âncora, mostra os cards sem travar
      const onScroll = () => {
        if (window.scrollY > 6 && target < 1) {
          releaseAt = 0
          animateTo(1, 0.35)
        }
      }

      window.addEventListener('wheel', onWheel, { passive: false, capture: true })
      window.addEventListener('keydown', onKeyDown)
      window.addEventListener('scroll', onScroll, { passive: true })

      return () => {
        progressTween?.kill()
        window.removeEventListener('wheel', onWheel, { capture: true })
        window.removeEventListener('keydown', onKeyDown)
        window.removeEventListener('scroll', onScroll)
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <div className="hero-stage" id="inicio" ref={stageRef}>
      <section className="hero panel">
        <Particles />
        <div className="hero__glass" aria-hidden="true" />

        <div className="wrap hero__copy">
          <h1 className="display">
            {tr('Você foca no seu negócio, nossos agentes cuidam')}{' '}
            <Rotator phrases={CARE} />
          </h1>
          <p className="hero__lead">
            <Typewriter text={tr('O Lemify conecta seus canais e dados para responder na hora, agendar, montar orçamentos e organizar o funil, com seu time entrando só quando precisa.')} />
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
        {/* Topo esquerdo: vendas geradas pela IA na semana */}
        <div className="hcard hcard--light hcard--sales">
          <div className="hcard__body">
            <div className="hcard__top">
              <div>
                <span className="hcard__label">{tr('Vendas pela IA')}</span>
                <strong className="hcard__val">{tr('R$ 48.920')}</strong>
              </div>
              <span className="hcard__pill">+38%</span>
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

        {/* Topo direito: agente de vendas + pipeline ativo */}
        <div className="hcard hcard--dark hcard--pipeline">
          <div className="hcard__body">
            <div className="hcard__person">
              <span className="hcard__avatar">
                <img src={theo} alt="" width="40" height="40" />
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

        {/* Inferior direito: agendamentos da semana com curva (na divisão do hero) */}
        <div className="hcard hcard--light hcard--bookings">
          <div className="hcard__body">
            <div className="hcard__top">
              <span className="hcard__label">{tr('Agendamentos')}</span>
              <span className="hcard__pill">+24%</span>
            </div>
            <div className="hcard__numrow">
              <strong className="hcard__val">142</strong>
              <span className="hcard__muted">{tr('esta semana')}</span>
            </div>
            <svg className="hcard__spark" viewBox="0 0 180 46" fill="none" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hero-bookings-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d8fe6a" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#d8fe6a" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M2 38 C24 34, 34 22, 54 25 C76 28, 86 14, 108 16 C130 18, 142 6, 174 8 L174 46 L2 46 Z" fill="url(#hero-bookings-grad)" />
              <path d="M2 38 C24 34, 34 22, 54 25 C76 28, 86 14, 108 16 C130 18, 142 6, 174 8" stroke="#1c403b" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="174" cy="8" r="3.5" fill="#1c403b" stroke="#d8fe6a" strokeWidth="2" />
            </svg>
            <div className="hcard__foot">
              <i />
              <span>{tr('Sofia · confirmados na hora')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
