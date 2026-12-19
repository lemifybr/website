/* Dados da faixa de integrações; os ícones são só JSX de apoio, não componentes exportados (por isso o fast refresh não se aplica). */
/* eslint-disable react-refresh/only-export-components */
import { siWhatsapp, siInstagram, siMeta, siMessenger, siTelegram, siTiktok } from 'simple-icons'
import hubBling from './assets/integrations/hub/bling.png'
import hubContaAzul from './assets/integrations/hub/conta-azul.png'
import hubEmail from './assets/integrations/hub/email.png'
import hubGoogleCalendar from './assets/integrations/hub/google-calendar.png'
import hubMeli from './assets/integrations/hub/meli.png'
import hubOmie from './assets/integrations/hub/omie.png'
import hubPipedrive from './assets/integrations/hub/pipedrive.png'
import hubRd from './assets/integrations/hub/rd.png'
import hubSalesforce from './assets/integrations/hub/salesforce.png'
import hubShopify from './assets/integrations/hub/shopify.png'
import hubTiny from './assets/integrations/hub/tiny.webp'

const BrandIcon = ({ icon, color }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill={color || `#${icon.hex}`} aria-hidden="true">
    <path d={icon.path} />
  </svg>
)

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
  </svg>
)

const ApiCodeIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
    <line x1="14" y1="4" x2="10" y2="20" />
  </svg>
)

export const HUB_ROWS = [
  {
    dur: '56s',
    reverse: false,
    items: [
      { name: 'WhatsApp Business', svg: <BrandIcon icon={siWhatsapp} /> },
      { name: 'Instagram', svg: <BrandIcon icon={siInstagram} color="#E1306C" /> },
      { name: 'Meta', svg: <BrandIcon icon={siMeta} /> },
      { name: 'Messenger', svg: <BrandIcon icon={siMessenger} /> },
      { name: 'Telegram', svg: <BrandIcon icon={siTelegram} /> },
      { name: 'TikTok', svg: <BrandIcon icon={siTiktok} /> },
      { name: 'Chat do site', svg: <ChatIcon /> },
    ],
  },
  {
    dur: '62s',
    reverse: true,
    items: [
      { name: 'E-mail', img: hubEmail },
      { name: 'Google Agenda', img: hubGoogleCalendar },
      { name: 'Mercado Livre', img: hubMeli, square: true },
      { name: 'Shopify', img: hubShopify },
      { name: 'Pipedrive', img: hubPipedrive, square: true },
      { name: 'RD Station', img: hubRd, square: true },
    ],
  },
  {
    dur: '58s',
    reverse: false,
    items: [
      { name: 'Conta Azul', img: hubContaAzul, square: true },
      { name: 'Bling', img: hubBling, square: true },
      { name: 'Omie', img: hubOmie, square: true },
      { name: 'Tiny ERP', img: hubTiny, square: true },
      { name: 'Salesforce', img: hubSalesforce },
      { name: 'Integração aberta (API)', svg: <ApiCodeIcon /> },
    ],
  },
]

