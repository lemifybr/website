// Perguntas frequentes da home. A mesma lista alimenta a seção visível, o schema FAQPage (gerado no build)
// e o /llms-full.txt, então o que está no schema é sempre o que o visitante lê.
import { SITE } from './siteConfig.js'

export const FAQ = [
  {
    q: 'O que é o Lemify?',
    a: 'O Lemify junta as conversas e os dados da sua empresa e coloca uma equipe de agentes de IA para atender, agendar, vender e organizar no WhatsApp, no Instagram e nos sistemas que você já usa.',
  },
  {
    q: 'Quais são os agentes de IA?',
    a: 'São seis agentes, cada um com uma função: Lemi atende em todos os canais, Sofia cuida da agenda, Theo das vendas e do funil, Otto enriquece e completa cadastros, Nico monta orçamentos na hora e Íris transforma conversas em números para decidir.',
  },
  {
    q: 'Ele se integra aos sistemas que eu já uso?',
    a: 'Sim. Conectamos WhatsApp (API Oficial Waba e QR Code), Instagram, Google Agenda, Bling, Omie, Conta Azul, Tiny ERP, Shopify, Mercado Livre e iFood — além de API aberta para conectar o resto da sua operação.',
  },
  {
    q: 'Como funcionam a implantação e o suporte?',
    a: 'A implantação é feita junto com você, com 30 dias de acompanhamento na operação rodando e suporte por gente de verdade, em português, pelo WhatsApp e dentro da plataforma.',
  },
  {
    q: 'Posso ver funcionando antes de contratar?',
    a: `Sim. Você agenda uma demonstração ao vivo pelo WhatsApp (${SITE.whatsappLabel.replace('WhatsApp ', '')}) e vê os agentes funcionando no cenário da sua empresa antes de assinar.`,
  },
  {
    q: 'Os dados ficam protegidos conforme a LGPD?',
    a: 'Sim. Tudo roda em reais, no Brasil e com respeito à LGPD desde a primeira conversa. Os detalhes estão em lemify.com.br/lgpd.',
  },
]
