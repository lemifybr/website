// Links e contatos centralizados. Itens marcados com TODO ainda são placeholders do conteúdo original.
import { tr } from './i18n.js'

// Mensagem de gatilho do rastreio no Lemify (Marketing > Rastreios). Não traduzir: a conversa é reconhecida por ela.
export const WHATSAPP_TEXT = 'Olá! Vim pelo Google e quero conhecer o Lemify'
const whatsapp = (text) => `https://wa.me/551148635054?text=${encodeURIComponent(text)}`

export const SITE = {
  email: 'contato@lemify.com.br',
  whatsappLabel: 'WhatsApp (11) 4863-5054',
  whatsappUrl: 'https://wa.me/551148635054',
  instagram: '@lemifybr',
  instagramUrl: 'https://instagram.com/lemifybr',
  linkedinUrl: 'https://www.linkedin.com/company/lemify',
  facebookUrl: 'https://www.facebook.com/lemify',
  signup: 'https://app.lemify.com.br/signup',
  demo: whatsapp(WHATSAPP_TEXT), // demonstração pelo WhatsApp
  demoFor: (extra) => whatsapp(`${WHATSAPP_TEXT}. ${tr(extra)}`),
  customerArea: 'https://app.lemify.com.br/login',
  cnpj: '69.768.422/0001-08',
  apiPage: '/api',
  apiContact: whatsapp(WHATSAPP_TEXT),
  apiFor: (extra) => whatsapp(`${WHATSAPP_TEXT}. ${extra}`),
}
