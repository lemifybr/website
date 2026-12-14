import { useEffect, useRef, useState } from 'react'
import '../product/lemifyPage.css'
import { CASES_SECTION, CLIENT_LOGOS } from '../product/lemifyPageData.js'
import { tr } from './i18n.js'

/* Prova social: logos de clientes, depoimentos e o vídeo. Os números gerais de CASES_SECTION
   (título e texto de apoio) ficam de fora até serem confirmados. */
export default function SocialProof() {
  const section = useRef(null)
  const video = useRef(null)
  const [inView, setInView] = useState(false)
  const [playing, setPlaying] = useState(false)

  // A faixa de logos só anda enquanto a seção está na tela
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    io.observe(section.current)
    return () => io.disconnect()
  }, [])

  const play = () => {
    setPlaying(true)
    video.current?.play()?.catch(() => {})
  }

  return (
    <div className="inst lemifypage">
      <section ref={section} className="lp-section lp-section--panel" id="clientes" aria-labelledby="clientes-titulo">
        <div className="wrap">
          <div className="head head--center" data-reveal>
            <span className="eyebrow">{tr('Clientes')}</span>
            <h2 id="clientes-titulo" className="h2">{tr('Quem já atende com o Lemify.')}</h2>
          </div>
        </div>

        <div className={`lp-clients lp-clients--inline ${inView ? '' : 'is-paused'}`}>
          <div className="lp-clients__view">
            <div className="lp-clients__track">
              {[0, 1].map((dup) =>
                CLIENT_LOGOS.map((logo) => (
                  <img
                    key={`${dup}-${logo.name}`}
                    src={logo.src}
                    alt={dup === 0 ? logo.name : ''}
                    aria-hidden={dup === 1 || undefined}
                    style={{ height: `${logo.h}px` }}
                    loading="lazy"
                  />
                )),
              )}
            </div>
          </div>
        </div>

        <div className="wrap">
          <div className="lp-cases" data-stagger>
            {CASES_SECTION.cards.map((c, idx) => (
              <figure className={`lp-case ${idx === 1 ? 'lp-case--soft' : ''}`} key={c.id}>
                <div className="lp-case__top">
                  <img src={c.logo} alt={c.logoAlt} style={{ height: `${c.logoH}px`, width: 'auto' }} loading="lazy" />
                  {c.metric ? (
                    <div className="lp-case__metric">
                      <strong>{c.metric}</strong>
                      <span>{tr(c.metricLabel)}</span>
                    </div>
                  ) : (
                    <strong className="lp-case__headline">{tr(c.headline)}</strong>
                  )}
                  <blockquote>{tr(c.quote)}</blockquote>
                </div>
                <figcaption>
                  <strong>{c.company}</strong>
                  <span>{tr(c.segment)}</span>
                </figcaption>
              </figure>
            ))}

            <figure className={`lp-video ${playing ? 'is-playing' : ''}`}>
              <video
                ref={video}
                src={CASES_SECTION.video.src}
                poster={CASES_SECTION.video.poster}
                controls={playing}
                playsInline
                preload="none"
                aria-label={tr(CASES_SECTION.video.label)}
                onPlay={() => setPlaying(true)}
              />
              {!playing && (
                <button type="button" className="lp-video__play" onClick={play} aria-label={tr(CASES_SECTION.video.label)}>
                  <span className="lp-video__pill">
                    <i>
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                        <path d="M7 4.5v15l13-7.5z" />
                      </svg>
                    </i>
                    <span>{tr('Assistir depoimento')}</span>
                  </span>
                </button>
              )}
            </figure>
          </div>
        </div>
      </section>
    </div>
  )
}
