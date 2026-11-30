import Particles from './Particles.jsx'
import { SITE } from './siteConfig.js'

export default function Hero() {
  return (
    <section className="hero panel" id="inicio">
      <Particles />

      <div className="wrap hero__copy">
        <h1 className="display">Todo o trabalho do seu atendimento, feito por nós.</h1>
        <p className="hero__lead">
          O Lemify junta as conversas e os dados da sua empresa e coloca uma equipe de agentes de IA para atender, agendar, vender e organizar. Seu time cuida do que importa.
        </p>
        <a
          className="btn btn--dark"
          href={`${SITE.whatsappUrl}?text=${encodeURIComponent('Olá! Vim pelo site e quero conhecer o Lemify.')}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Veja funcionando
        </a>
      </div>
    </section>
  )
}
