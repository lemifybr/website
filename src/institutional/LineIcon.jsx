/* Ícones da home: sólidos geométricos em linha fina, sem preenchimento. */
const DRAWINGS = {
  /* Dobra do problema */
  // mensagem fora do horário: balão de conversa com volume
  mensagem: (
    <>
      <path d="M5 16h29v19H19l-9 8v-8H5z" />
      <path d="M5 16l8-8h29l-8 8M42 8v19l-8 8" />
      <path d="M11 23h17M11 28h11" />
    </>
  ),
  // orçamento que demora: ampulheta
  demora: (
    <>
      <ellipse cx="24" cy="8" rx="14" ry="4.5" />
      <ellipse cx="24" cy="40" rx="14" ry="4.5" />
      <path d="M10 8c0 9 11 11 14 16 3-5 14-7 14-16M10 40c0-9 11-11 14-16 3 5 14 7 14 16" />
    </>
  ),
  // consulta esquecida: calendário em perspectiva
  consulta: (
    <>
      <path d="M8 11l26 15v18L8 29zM8 11l6-3.5 26 15-6 3.5M40 22.500v18L34 44" />
      <path d="M8 17l26 15M8 23l26 15M16.700 22v12M25.300 27v12" />
      <path d="M17 12.500v-8M31 20.500v-8" />
    </>
  ),
  // cadastro pela metade: cubo com um lado só tracejado
  metade: (
    <>
      <path d="M24 4L7 14v20l17 10V24L7 14M24 4v20" />
      <path d="M24 4l17 10v20L24 44M24 24l17-10" strokeDasharray="2.2 2.6" />
    </>
  ),
  // cliente que parou de responder: avião de papel enviado, sem volta
  silencio: (
    <>
      <path d="M4 22L44 6 34 40 22 30zM44 6L22 30v12l6-7" />
    </>
  ),
  // fila no pico: camadas empilhadas
  fila: (
    <>
      <path d="M24 7l19 9-19 9-19-9z" />
      <path d="M5 24l19 9 19-9M5 32l19 9 19-9" />
    </>
  ),
  // horário vago: relógio com volume
  vago: (
    <>
      <circle cx="21" cy="24" r="17" />
      <path d="M21 7h6c9.400 0 17 7.600 17 17s-7.600 17-17 17h-6" />
      <path d="M21 13v11l8 5" />
    </>
  ),
  // decisão sem números: colunas em perspectiva
  numeros: (
    <>
      <path d="M3 31h8v12H3zM18 22h8v21h-8zM33 12h8v31h-8z" />
      <path d="M3 31l4-4h8l-4 4M15 27v12l-4 4M18 22l4-4h8l-4 4M30 18v21l-4 4M33 12l4-4h8l-4 4M45 8v31l-4 4" />
    </>
  ),

  /* Aviso de cookies */
  // biscoito com espessura, uma mordida e gotas de chocolate
  biscoito: (
    <>
      <path d="M25.400 7.600a4.200 4.200 0 0 0 3.600 6.400 4.200 4.200 0 0 0 4.600 5 4 4 0 0 0 4.100 2.050A17 17 0 1 1 25.400 7.600z" />
      <path d="M25.400 7.600c1.700-.5 3.400-.5 5 0M37.700 21.050c1.700.6 3.400.7 5 .4.200.8.300 1.650.3 2.550a17 17 0 0 1-17 17h-5" />
      <circle cx="15" cy="17.500" r="2.400" />
      <circle cx="16.500" cy="31" r="3" />
      <circle cx="28" cy="28.500" r="2.200" />
      <circle cx="22" cy="22.500" r="1.100" />
    </>
  ),

  /* Segmentos */
  // cruz com volume
  clinicas: (
    <>
      <path d="M15 13h10v10h10v10H25v10H15V33H5V23h10z" />
      <path d="M15 13l7-7h10v10h10v10l-7 7M25 13l7-7M25 23l7-7M35 23l7-7M25 43l7-7v-3M5 23l7-7h3" />
    </>
  ),
  // sacola de compras: frente, lateral e alça presa na frente
  varejo: (
    <>
      <path d="M7 16h27v28H7zM34 16l8 4v20l-8 4" />
      <path d="M14 22v-9a6.500 6.500 0 0 1 13 0v9" />
      <circle cx="14" cy="22" r="1.500" />
      <circle cx="27" cy="22" r="1.500" />
    </>
  ),
  // cloche sobre a bandeja
  restaurantes: (
    <>
      <ellipse cx="24" cy="35" rx="19" ry="6" />
      <path d="M5 35v3c0 3.300 8.500 6 19 6s19-2.700 19-6v-3" />
      <path d="M9 35c0-11 6.700-19 15-19s15 8 15 19M24 16c-5 3-8 11-8 21" />
      <circle cx="24" cy="12" r="4" />
    </>
  ),
  // casa em perspectiva
  imobiliarias: (
    <>
      <path d="M6 23l11-13 11 13v20H6zM17 10l15-5 11 13v20l-15 5M28 23l15-5" />
      <path d="M13 43V31h8v12" />
    </>
  ),
  // secador de cabelo: bocal, motor com entrada de ar e cabo
  beleza: (
    <>
      <ellipse cx="7" cy="18" rx="2.500" ry="7" />
      <path d="M7 11L30 6a12 12 0 1 1 0 24L7 25" />
      <circle cx="30" cy="18" r="5" />
      <path d="M27 29.700L30.500 43h7.500L36 28.400" />
    </>
  ),
}

export default function LineIcon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {DRAWINGS[name]}
    </svg>
  )
}
