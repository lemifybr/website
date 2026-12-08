import { useEffect, useRef, useState } from 'react'
import { SITE } from './siteConfig.js'
import { LANG, LANGUAGES, tr } from './i18n.js'
import flagPt from './assets/flags/pt.png'
import flagEn from './assets/flags/en.png'
import flagEs from './assets/flags/es.png'

const FLAGS = { pt: flagPt, en: flagEn, es: flagEs }

/* Dobras observadas na home, na ordem da página. "perguntas" não tem item no menu: ali nada fica marcado. */
const SPY = ['inicio', 'canais', 'agentes', 'segmentos', 'integracoes', 'blog', 'perguntas', 'contato']

/* Dropdown de idioma: cada opção recarrega a home já no idioma escolhido. */
function LangMenu({ className }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const current = LANGUAGES.find((l) => l.code === LANG)

  // Aberto, fecha ao clicar fora ou apertar Esc
  useEffect(() => {
    if (!open) return
    const outside = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    const escape = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <div className={`lang ${className}`} ref={box}>
      <button type="button" className="lang__btn" aria-expanded={open} aria-label={`${tr('Idioma')}: ${current.name}`} onClick={() => setOpen(!open)}>
        <img className="lang__flag" src={FLAGS[current.code]} alt="" aria-hidden="true" width="24" height="24" />
        <i aria-hidden="true" />
      </button>
      {open && (
        <ul className="lang__menu">
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <a href={`/?lang=${l.code}`} hrefLang={l.locale} lang={l.locale} aria-current={l.code === LANG ? 'true' : undefined}>
                <img className="lang__flag" src={FLAGS[l.code]} alt="" aria-hidden="true" width="20" height="20" />
                {l.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState('inicio')

  useEffect(() => {
    let raf = 0
    const measure = () => {
      raf = 0
      const nextScrolled = window.scrollY > 24
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled))
      // A dobra atual é a última cujo topo já passou de 40% da altura da tela
      const line = window.innerHeight * 0.4
      const nextSection = SPY.reduce((current, id) => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top <= line ? id : current
      }, 'inicio')
      setSection((prev) => (prev === nextSection ? prev : nextSection))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)
  const pathname = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') || '/' : '/'
  const here = (id) => (pathname === '/' && section === id ? 'location' : undefined)

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav__inner">
          <a href="/#inicio" className="nav__logo" aria-label="Lemify" onClick={close}>
            <img src="/logo.png" alt="Lemify" width="130" height="30" />
          </a>

          <nav className="nav__links" aria-label={tr('Principal')}>
            <a href="/#inicio" aria-current={here('inicio')}>{tr('Início')}</a>
            <a href="/#canais" aria-current={here('canais')}>{tr('Canais')}</a>
            <a href="/#agentes" aria-current={here('agentes')}>{tr('Agentes de IA')}</a>
            <a href="/#segmentos" aria-current={here('segmentos')}>{tr('Segmentos')}</a>
            <a href="/#integracoes" aria-current={here('integracoes')}>{tr('Integrações')}</a>
            <a href="/blog" aria-current={pathname === '/blog' || pathname.startsWith('/blog/') ? 'page' : here('blog')}>Blog</a>
            <a href="/#contato" aria-current={here('contato')}>{tr('Contato')}</a>
          </nav>

          <div className="nav__actions">
            {pathname === '/' && <LangMenu className="lang--bar" />}
            <a className="btn btn--sm btn--outline btn--still" href={SITE.demo} target="_blank" rel="noopener noreferrer">{tr('Demonstração')}</a>
            <a className="btn btn--sm btn--dark" href={SITE.customerArea}>{tr('Login')}</a>
            <button type="button" className={`burger ${open ? 'is-open' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div data-lenis-prevent className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {[
          ['Início', '/#inicio'], ['Canais', '/#canais'], ['Agentes de IA', '/#agentes'],
          ['Segmentos', '/#segmentos'], ['Integrações', '/#integracoes'], ['Blog', '/blog'], ['Contato', '/#contato'],
        ].map(([label, href]) => <a key={href} href={href} onClick={close}>{tr(label)}</a>)}
        {pathname === '/' && <LangMenu className="lang--drawer" />}
        <div className="drawer__auth">
          <a className="btn btn--outline-light" href={SITE.demo} target="_blank" rel="noopener noreferrer">{tr('Demonstração')}</a>
          <a className="btn btn--lime" href={SITE.customerArea}>{tr('Login')}</a>
        </div>
      </div>
    </>
  )
}
