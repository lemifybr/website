import { lazy, Suspense, useEffect } from 'react'

import Site from './institutional/Site.jsx'
import termos from './legal/termos.js'
import privacidade from './legal/privacidade.js'
import reembolso from './legal/reembolso.js'
import termosIa from './legal/termosIa.js'
import google from './legal/google.js'
import lgpd from './legal/lgpd.js'
import { applySeo, SEO } from './seo.js'
import { tr } from './institutional/i18n.js'

// Só a home vai no pacote inicial; as demais páginas são baixadas quando a rota é aberta
const BlingManual = lazy(() => import('./components/Terms/BlingManual.jsx'))
const LegalPage = lazy(() => import('./legal/LegalPage.jsx'))
const DocsPage = lazy(() => import('./docs/DocsPage.jsx'))
const ApiDocsPage = lazy(() => import('./docs/ApiDocsPage.jsx'))
const TrackingDocsPage = lazy(() => import('./docs/TrackingDocsPage.jsx'))
const BlogList = lazy(() => import('./blog/BlogList.jsx'))
const BlogPost = lazy(() => import('./blog/BlogPost.jsx'))
const ApiPage = lazy(() => import('./api-page/ApiPage.jsx'))

const LEGAL_DOCS = [termos, privacidade, reembolso, termosIa, google, lgpd]

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const doc = LEGAL_DOCS.find((d) => d.path === path)
  const post = path.match(/^\/blog\/([^/]+)$/)
  const known = !!doc || path === '/manual/bling' || path === '/docs' || path === '/docs/api' || path === '/docs/rastreio' || path === '/blog' || path === '/api' || !!post

  useEffect(() => {
    const home = { title: tr(SEO['/'].title), description: tr(SEO['/'].description) }
    applySeo(known ? SEO[path.startsWith('/blog/') ? '/blog' : path] : home, known ? path : '/')
    // Páginas com useSmoothScroll (/, /api) já cuidam da âncora; nas demais, rola até o #hash montado.
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }
    const usesSmoothScroll = !known || path === '/api'
    if (usesSmoothScroll) return
    let id
    try {
      id = decodeURIComponent(window.location.hash.slice(1))
    } catch {
      id = window.location.hash.slice(1)
    }
    const raf = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto' })
    })
    return () => cancelAnimationFrame(raf)
  }, [known, path])

  const page = (() => {
    if (doc) return <LegalPage doc={doc} />
    if (path === '/manual/bling') return <BlingManual />
    if (path === '/docs') return <DocsPage />
    if (path === '/docs/api') return <ApiDocsPage />
    if (path === '/docs/rastreio') return <TrackingDocsPage />
    if (path === '/api') return <ApiPage />
    if (path === '/blog') return <BlogList />
    if (post) return <BlogPost slug={decodeURIComponent(post[1])} />
    return null
  })()

  if (!page) return <Site />
  return <Suspense fallback={null}>{page}</Suspense>
}

export default App
