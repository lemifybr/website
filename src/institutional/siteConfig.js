// Links e contatos centralizados. Itens marcados com TODO ainda são placeholders do conteúdo original.
import { tr } from './i18n.js'

const demoText = tr('Olá! Quero agendar uma demonstração do Lemify.')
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
  demo: whatsapp(demoText), // demonstração pelo WhatsApp
  demoFor: (extra) => whatsapp(`${demoText} ${tr(extra)}`),
  customerArea: 'https://app.lemify.com.br/login',
  cnpj: '69.768.422/0001-08',
  productPage: '/lemify',
  apiPage: '/api',
  apiContact: 'https://wa.me/551148635054?text=Ol%C3%A1!%20Quero%20falar%20com%20o%20time%20sobre%20a%20API%20de%20mensageria%20do%20Lemify%20(WhatsApp%20Web%20e%20API%20Oficial%20Waba).',
  apiFor: (extra) => `https://wa.me/551148635054?text=${encodeURIComponent('Olá! Quero falar sobre a API de mensageria do Lemify. ' + extra)}`,
}

export const STEPS = [
  { k: 'Etapa 1', t: 'Implantação guiada', d: 'A gente configura junto com você, a partir de modelos prontos para o seu segmento.' },
  { k: 'Etapa 2', t: 'Treinamento da equipe', d: 'Todo mundo aprende a usar dentro da própria rotina, sem depender de manual.' },
  { k: 'Etapa 3', t: '30 dias de acompanhamento', d: 'Ajustes finos com a operação já rodando, até tudo estar redondo.' },
]
