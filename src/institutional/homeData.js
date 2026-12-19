import lemi from './assets/lemi.webp'
import sofia from './assets/sofia.webp'
import theo from './assets/theo.webp'
import otto from './assets/otto.webp'
import nico from './assets/nico.webp'
import iris from './assets/iris.webp'
import phVarejo from './assets/segments/photos/varejo.jpg'
import phClinicas from './assets/segments/photos/clinicas.jpg'
import phRestaurantes from './assets/segments/photos/restaurantes.jpg'
import phImobiliarias from './assets/segments/photos/imobiliarias.jpg'
import phBeleza from './assets/segments/photos/beleza.jpg'

/* Conteúdo da home compartilhado entre o site desktop (Sections.jsx) e o mobile (MobileSite.jsx). */
export const PAIN_POINTS = [
  { icon: 'mensagem', text: 'A mensagem que chega fora do horário.' },
  { icon: 'demora', text: 'O orçamento que demora.' },
  { icon: 'consulta', text: 'O paciente que esquece a consulta.' },
  { icon: 'metade', text: 'O cadastro pela metade.' },
  { icon: 'silencio', text: 'O cliente que parou de responder.' },
  { icon: 'fila', text: 'A fila no horário de pico.' },
  { icon: 'vago', text: 'O horário que ficou vago na agenda.' },
  { icon: 'numeros', text: 'A decisão tomada sem números.' },
]

export const PHOTOS = { clinicas: phClinicas, varejo: phVarejo, restaurantes: phRestaurantes, imobiliarias: phImobiliarias, beleza: phBeleza }

export const SEGMENTS = [
  { n: 'Clínicas', ic: 'clinicas', alt: 'Profissional de saúde com uniforme verde e estetoscópio', t: 'Agenda cheia sem a recepção parar', d: 'A IA agenda, confirma e remarca consultas pelo WhatsApp, e a sua equipe cuida de quem está na sala de espera.' },
  { n: 'Varejo', ic: 'varejo', alt: 'Vendedora de avental verde atendendo numa floricultura', t: 'Responda na hora e feche mais vendas', d: 'A IA responde dúvidas de estoque, preço e entrega e leva o cliente até a compra, mesmo quando a loja está cheia ou fechada.' },
  { n: 'Restaurantes', ic: 'restaurantes', alt: 'Chef de cozinha preparando prato em restaurante', t: 'Pedidos e dúvidas sem fila, no horário de pico', d: 'A IA atende dúvidas de cardápio, anota pedidos e avisa a cozinha, enquanto você cuida do balcão e das entregas.' },
  { n: 'Imobiliárias', ic: 'imobiliarias', alt: 'Corretor de imóveis de terno entregando as chaves de uma casa', t: 'Cada interessado atendido, cada visita marcada', d: 'A IA responde quem pergunta sobre um imóvel, entende o que a pessoa procura e marca a visita na sua agenda.' },
  { n: 'Beleza e estética', ic: 'beleza', alt: 'Esteticista realizando procedimento facial em clínica de estética', t: 'Agenda preenchida e clientes de volta', d: 'A IA preenche os horários, lembra o cliente do atendimento e chama de volta quem sumiu.' },
]

export const AGENTS = [
  { n: 'Lemi', r: 'Atendimento', d: 'Atende na hora, em todos os canais.', img: lemi, alt: 'Lemi, mascote amarelo de moletom verde, acenando', c: '#ecfccb', b: '#ecfccb' },
  { n: 'Sofia', r: 'Agendamento', d: 'Agenda, confirma e remarca.', img: sofia, alt: 'Sofia, mascote azul de laço lima, piscando', c: '#dcf0fe', b: '#dcf0fe' },
  { n: 'Theo', r: 'Vendas', d: 'Cuida das vendas e do funil.', img: theo, alt: 'Theo, mascote verde-sálvia de gravata', c: '#e6fbf0', b: '#e6fbf0' },
  { n: 'Otto', r: 'Enriquecimento', d: 'Completa o cadastro de cada cliente.', img: otto, alt: 'Otto, mascote rosa com as mãos no rosto', c: '#fce7f3', b: '#fce7f3' },
  { n: 'Nico', r: 'Orçamentos', d: 'Monta orçamentos na hora, direto na conversa.', img: nico, alt: 'Nico, mascote laranja de jaqueta verde, sorrindo', c: '#fff2e0', b: '#fff2e0' },
  { n: 'Íris', r: 'Relatórios', d: 'Transforma conversas em números para decidir.', img: iris, alt: 'Íris, mascote lilás de óculos, pensativa', c: '#f3f0fe', b: '#f3f0fe' },
]

