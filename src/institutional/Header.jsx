import { useEffect, useState } from 'react'
import { SITE } from './siteConfig.js'

/* Dobras observadas na home, na ordem da página. "perguntas" não tem item no menu: ali nada fica marcado. */
const SPY = ['inicio', 'agentes', 'segmentos', 'blog', 'perguntas', 'contato']

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState('inicio')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      // A dobra atual é a última cujo topo já passou de 40% da altura da tela
      const line = window.innerHeight * 0.4
      setSection(SPY.reduce((current, id) => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top <= line ? id : current
      }, 'inicio'))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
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

          <nav className="nav__links" aria-label="Principal">
            <a href="/#inicio" aria-current={here('inicio')}>Início</a>
            <a href="/#agentes" aria-current={here('agentes')}>Agentes de IA</a>
            <a href="/#segmentos" aria-current={here('segmentos')}>Segmentos</a>
            <a href="/blog" aria-current={pathname === '/blog' || pathname.startsWith('/blog/') ? 'page' : here('blog')}>Blog</a>
            <a href="/#contato" aria-current={here('contato')}>Contato</a>
          </nav>

          <div className="nav__actions">
            <a className="btn btn--sm btn--outline btn--still" href={SITE.demo} target="_blank" rel="noopener noreferrer">Demonstração</a>
            <a className="btn btn--sm btn--dark" href={SITE.customerArea}>Login</a>
            <button type="button" className={`burger ${open ? 'is-open' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div data-lenis-prevent className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {[
          ['Início', '/#inicio'], ['Agentes de IA', '/#agentes'],
          ['Segmentos', '/#segmentos'], ['Blog', '/blog'], ['Contato', '/#contato'],
        ].map(([t, h]) => <a key={t} href={h} onClick={close}>{t}</a>)}
        <div className="drawer__auth">
          <a className="btn btn--outline-light" href={SITE.demo} target="_blank" rel="noopener noreferrer">Demonstração</a>
          <a className="btn btn--lime" href={SITE.customerArea}>Login</a>
        </div>
      </div>
    </>
  )
}
