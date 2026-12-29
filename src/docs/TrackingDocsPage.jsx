import { useEffect, useMemo, useRef, useState } from 'react'
import '../institutional/site.css'
import './docs.css'
import Footer from '../institutional/Footer.jsx'
import { TRACKING_PAGE, TRACKING_SECTIONS } from './rastreio.js'
import { DocsHeader } from './DocsShared.jsx'
import { norm, useSearchShortcut } from './docsUtils.js'

const TABS = [
  ['comece', 'Comece aqui', '/docs'],
  ['modulos', 'Módulos', '/docs#modulos'],
  ['api', 'API', '/docs/api'],
  ['mensageria', 'API Oficial (Waba) & Canais', '/api'],
]

const textOf = (b) => (typeof b === 'string' ? b : (b.list || b.steps || b.table.flat()).join(' '))

function Block({ block }) {
  if (typeof block === 'string') return <p>{block}</p>
  if (block.list) return <ul>{block.list.map((i) => <li key={i}>{i}</li>)}</ul>
  if (block.steps) return <ol>{block.steps.map((i) => <li key={i}>{i}</li>)}</ol>
  return (
    <dl className="dterms">
      {block.table.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
    </dl>
  )
}

export default function TrackingDocsPage() {
  const [query, setQuery] = useState('')
  const [current, setCurrent] = useState('')
  const lock = useRef(0)
  const search = useRef(null)
  const q = norm(query.trim())

  useSearchShortcut(search)

  const sections = useMemo(
    () => TRACKING_SECTIONS.filter((s) => !q || norm(`${s.title} ${s.blocks.map(textOf).join(' ')}`).includes(q)),
    [q],
  )

  // Destaca no menu lateral a seção que está na tela.
  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < lock.current) return
      let cur = ''
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.55) cur = s.id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = sections.at(-1)?.id || ''
      setCurrent(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sections])

  const pick = (id) => { lock.current = Date.now() + 1200; setCurrent(id) }

  return (
    <div className="inst docs">
      <DocsHeader query={query} setQuery={setQuery} searchRef={search} placeholder="Buscar no guia…" tabs={TABS} active="modulos" />

      <main>
        <section className="docs__hero" aria-labelledby="docs-titulo">
          <h1 id="docs-titulo">{TRACKING_PAGE.title}</h1>
          <p>{TRACKING_PAGE.intro}</p>
        </section>

        <div className="docs__layout">
          <aside className="docs__side" aria-label="Navegação">
            <div className="docs__group">
              <h3>Rastreio</h3>
              {sections.map((s) => <a key={s.id} href={`#${s.id}`} onClick={() => pick(s.id)} className={current === s.id ? 'is-on' : ''} aria-current={current === s.id ? 'true' : undefined}>{s.title}</a>)}
            </div>
            <div className="docs__group">
              <h3>Documentação</h3>
              <a href="/docs">← Todos os módulos</a>
            </div>
          </aside>

          <div className="docs__content">
            {sections.length === 0 && <p className="docs__empty">Nada encontrado para “{query}”.</p>}
            {sections.map((s) => (
              <article className="dmod" id={s.id} key={s.id} aria-labelledby={`${s.id}-t`}>
                <h3 id={`${s.id}-t`}>{s.title}</h3>
                {s.blocks.map((b, i) => <Block key={i} block={b} />)}
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
