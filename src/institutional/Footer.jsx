import { SITE } from './siteConfig.js'
import { tr } from './i18n.js'
import { LEGAL_LINKS } from '../legal/common.js'
import { SOCIAL, ICONS } from './socialLinks.jsx'
import metaPartner from './assets/meta-partner.png'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__glass">
        <div className="wrap foot__grid">
          <div className="foot__brand">
            <img src="/logo.png" alt="Lemify" width="139" height="32" loading="lazy" />
            <p>{tr('Tecnologia com inteligência artificial para o negócio brasileiro vender, atender e crescer.')}</p>
            <div className="foot__social">
              {SOCIAL.map(([k, label, href, title]) => (
                <a key={k} href={href} aria-label={tr(label)} title={title} {...(k === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>{ICONS[k]}</a>
              ))}
            </div>
              <a href={SITE.apiPage} className="foot__badge-link" aria-label={tr('O Lemify é Meta Business Partner. Conheça a API de mensageria para API Oficial (Waba), WhatsApp Web, Instagram, TikTok e Telegram')}>
                <img className="foot__badge" src={metaPartner} alt="Meta Business Partner" loading="lazy" />
              </a>
          </div>
          <nav aria-label={tr('Empresa')}>
            <h4>{tr('Empresa')}</h4>
            <a href="/#segmentos">{tr('Segmentos')}</a>
            <a href="/#agentes">{tr('Agentes de IA')}</a>
            <a href="/blog">Blog</a>
            <a href="/#contato">{tr('Contato')}</a>
          </nav>
          <nav aria-label={tr('Produto')}>
            <h4>{tr('Produto')}</h4>
            <a href={SITE.apiPage}>{tr('API de Mensageria (WhatsApp)')}</a>
            <a href="/#planos">{tr('Planos e preços')}</a>
            <a href="/docs">{tr('Documentação')}</a>
            <a href="/docs/api">{tr('Documentação da API')}</a>
          </nav>
          <nav aria-label={tr('Legal')}>
            <h4>{tr('Legal')}</h4>
            {LEGAL_LINKS.map(([href, label]) => <a key={href} href={href}>{tr(label)}</a>)}
          </nav>
        </div>
        <div className="wrap foot__bar">
          <div className="foot__legal">
            <span>Lemify · {new Date().getFullYear()} · {tr('Todos os direitos reservados.')}</span>
            <span>Lemify Tecnologia Ltda. · CNPJ: {SITE.cnpj}</span>
          </div>
          <a className="foot__top" href="/#inicio">{tr('Voltar ao topo ↑')}</a>
        </div>
      </div>
    </footer>
  )
}
