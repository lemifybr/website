import { SITE } from './siteConfig.js'
import { tr } from './i18n.js'
import { LEGAL_LINKS } from '../legal/common.js'
import metaPartner from './assets/meta-partner.png'

const ICONS = {
  email: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7.5l8 5.5 8-5.5" /></svg>,
  whatsapp: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>,
  instagram: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.1" /><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" /></svg>,
  linkedin: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
  facebook: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" /></svg>,
}

const SOCIAL = [
  ['email', 'E-mail', `mailto:${SITE.email}`, SITE.email],
  ['whatsapp', 'WhatsApp', SITE.whatsappUrl, SITE.whatsappLabel],
  ['instagram', 'Instagram', SITE.instagramUrl, SITE.instagram],
  ['linkedin', 'LinkedIn', SITE.linkedinUrl, 'LinkedIn · lemify'],
  ['facebook', 'Facebook', SITE.facebookUrl, 'Facebook · lemify'],
]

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
            <a href={SITE.productPage}>{tr('Lemify · Atendimento e CRM')}</a>
            <a href={SITE.apiPage}>{tr('API de Mensageria (WhatsApp)')}</a>
            <a href={`${SITE.productPage}#planos`}>{tr('Planos e preços')}</a>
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
