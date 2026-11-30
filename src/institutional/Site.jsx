import { useEffect, useRef } from 'react'
import './site.css'
import './home.css'
import { tr } from './i18n.js'
import { useScrollMotion, useSmoothScroll, ScrollTrigger } from './motion.jsx'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import { IntegrationsHub, Problem, Turn, Products, Agents, Faq, Contact } from './Sections.jsx'
import Footer from './Footer.jsx'
import LatestPosts from '../blog/LatestPosts.jsx'

export default function Site() {
  const root = useRef(null)
  useScrollMotion(root)
  useSmoothScroll()

  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="inst home" ref={root}>
      <a className="skip" href="#conteudo">{tr('Ir para o conteúdo')}</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Problem />
        <Turn />
        <Agents />
        <Products />
        <IntegrationsHub />
        <LatestPosts />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
