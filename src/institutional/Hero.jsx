import Particles from './Particles.jsx'
import Typewriter from './Typewriter.jsx'
import Rotator from './Rotator.jsx'
import { SITE } from './siteConfig.js'
import { tr } from './i18n.js'

/* Do que os agentes cuidam: o título passa por estas opções, nesta ordem, e para em "de tudo" */
const CARE = [tr('do atendimento'), tr('do agendamento'), tr('do orçamento'), tr('do CRM'), tr('de tudo')]

export default function Hero() {
  return (
    <section className="hero panel" id="inicio">
      <Particles />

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
  )
}
