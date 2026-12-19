import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import './site.css'
import './home.css'
import { tr } from './i18n.js'
import { useScrollMotion, useSmoothScroll, ScrollTrigger } from './motion.jsx'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import { IntegrationsHub, Problem, Turn, Products, Agents } from './Sections.jsx'
import { Faq, Contact } from './ContactFaq.jsx'
import Footer from './Footer.jsx'
import SocialProof from './SocialProof.jsx'
import LatestPosts from '../blog/LatestPosts.jsx'
import { PlansSection } from '../product/PlansSection.jsx'
import { useLivePlans } from '../product/useLivePlans.js'

function HomePlans() {
  const plans = useLivePlans()
  const [billing, setBilling] = useState('annual')
  const [compareOpen, setCompareOpen] = useState(false)
  // Escopo `lemifypage` só para estilizar a seção reaproveitada da página /lemify
  return (
    <div className="inst lemifypage">
      <PlansSection
        plans={plans}
        billing={billing}
        onBillingChange={setBilling}
        compareOpen={compareOpen}
        onToggleCompare={() => setCompareOpen((v) => !v)}
      />
    </div>
  )
}

const ChannelsFlow = lazy(() => import('./ChannelsFlow.jsx'))

export default function DesktopSite() {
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
        <Suspense fallback={<section className="cflow" id="canais" style={{ minHeight: '620px' }} aria-hidden="true" />}>
          <ChannelsFlow />
        </Suspense>
        <Problem />
        <Agents />
        <Turn />
        <Products />
        <SocialProof />
        <IntegrationsHub />
        <HomePlans />
        <LatestPosts />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
