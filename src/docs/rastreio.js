// Guia de rastreio (/docs/rastreio). Só dados: também é lido pelo pré-render e pelo llms.txt, que rodam em Node.
// Bloco: texto (parágrafo), { list }, { steps } ou { table: [[termo, explicação]] }.
export const TRACKING_PAGE = {
  path: '/docs/rastreio',
  title: 'Como funciona o rastreio no Lemify',
  intro: 'Do clique no anúncio até a venda: como o Lemify descobre de onde veio cada conversa do WhatsApp e devolve o resultado para o Google Ads e a Meta.',
}

export const TRACKING_SECTIONS = [
  {
    id: 'visao-geral',
    title: 'Visão geral',
    blocks: [
      'Uma pessoa clica num anúncio, num link ou num botão do seu site, cai no WhatsApp e manda mensagem. O Lemify registra de onde ela veio, liga a origem à conversa e ao negócio no CRM e, quando há venda, mostra a receita no relatório. Se você quiser, também avisa o Google Ads ou a Meta.',
      { steps: ['Você cria um rastreio em Marketing → Rastreios.', 'Coloca o código no site, ou usa o link rastreável ou o QR Code.', 'A conversa chega ao Atendimento já com a origem.', 'A venda é marcada como ganha no CRM e aparece no relatório.'] },
    ],
  },
  {
    id: 'origem',
    title: 'Como a origem é identificada',
    blocks: [
      'São três caminhos, e eles se complementam.',
      { table: [
        ['Link rastreável', 'Quem clica leva um código junto com a mensagem pronta. É ele que diz de qual clique veio a conversa. O código pode ser invisível ou visível, como (ref ABC234).'],
        ['Anúncio da Meta para WhatsApp', 'Anúncios do Facebook e do Instagram que abrem o WhatsApp já chegam identificados, sem precisar de link.'],
        ['Mensagem de gatilho', 'Para quem não usou o link: se a primeira mensagem do cliente bater com a frase do rastreio, a conversa é ligada a ele.'],
      ] },
      'Quando a mesma conversa tem o código do link e bate com uma frase de gatilho, vale o link.',
    ],
  },
  {
    id: 'criar',
    title: 'Criar um rastreio',
    blocks: [
      'Em Marketing → Rastreios, crie um novo rastreio e preencha:',
      { table: [
        ['Nome', 'Só a sua equipe vê. Ex.: Black Friday.'],
        ['Plataforma', 'De onde vem a maior parte dos cliques (Google Ads, Meta, site e outras).'],
        ['Meta de leads', 'Quantos leads você quer alcançar.'],
        ['Mensagem de gatilho', 'Vai pronta no WhatsApp de quem clica no link.'],
        ['Comparação', '“Contém a frase” ou “É exatamente o texto”.'],
        ['Número do link', 'Canal de WhatsApp que recebe as conversas. Sem número não há link rastreável.'],
        ['Código na mensagem', 'Invisível ou visível.'],
      ] },
      'O código do site e o link só passam a funcionar depois de o rastreio ser criado.',
    ],
  },
  {
    id: 'instalar',
    title: 'Instalar no site, link e QR Code',
    blocks: [
      { table: [
        ['Código no site', 'Cole antes de </body> em todas as páginas. Os botões de WhatsApp que já existem passam a ser rastreados. Se o site não tem botão, o Lemify pode criar um flutuante.'],
        ['Link direto', 'Para a bio do Instagram e para botões que não são um link de wa.me.'],
        ['QR Code', 'Para material impresso: panfleto, balcão, vitrine, embalagem.'],
      ] },
      'O código no site guarda as informações da campanha (UTMs e identificadores de anúncio) por até 90 dias, então a origem não se perde se a pessoa navegar antes de chamar.',
      'No Google Ads, três cuidados:',
      { list: [
        'Deixe a marcação automática ligada nas configurações da conta. Sem ela a venda não volta para o anúncio.',
        'No anúncio, use o endereço do seu site com o código instalado, e não o link direto.',
        'Opcional: cole o sufixo de URL final que o Lemify mostra para saber a campanha e a palavra-chave.',
      ] },
    ],
  },
  {
    id: 'gatilho',
    title: 'Mensagem de gatilho',
    blocks: [
      'A frase de gatilho identifica quem chamou sem passar pelo link.',
      { list: [
        'Vale a primeira mensagem do cliente.',
        'Maiúsculas, acentos, pontuação e espaços a mais não fazem diferença.',
        'Em “Contém a frase”, a comparação é por palavras inteiras: “oi” não casa com “foi”.',
        'Se mais de um rastreio casar, vence a frase mais longa, que é a mais específica.',
        'Dois rastreios não podem ter a mesma frase.',
      ] },
      'Use uma frase específica, como “Quero um orçamento pelo site”. Frases curtas, como “oi”, pegam conversas que não vieram da campanha.',
    ],
  },
  {
    id: 'relatorio',
    title: 'Relatório do rastreio',
    blocks: [
      'Clique no card do rastreio para abrir o relatório. Ele mostra cliques, receita e o caminho do clique à venda, separando o que veio de anúncio do restante.',
      { table: [
        ['Cliques', 'Aberturas do link. Robôs e prévias não contam.'],
        ['Conversas', 'Pessoas que clicaram no link e mandaram mensagem.'],
        ['Com negócio', 'Dessas pessoas, as que têm um negócio no CRM.'],
        ['Compraram', 'As que têm negócio ganho.'],
      ] },
      'As quatro etapas partem dos cliques do período escolhido. A tela se atualiza sozinha quando chega um clique, uma conversa ou uma mudança no negócio. Se um negócio ganho voltar para uma etapa aberta, a venda sai da conta.',
      'Cada conversa da lista tem “Espiar”, que abre o chat só para leitura, e “Conversar”, que leva ao atendimento.',
    ],
  },
  {
    id: 'google-ads',
    title: 'Enviar vendas ao Google Ads',
    blocks: [
      'Em Integrações → Google Ads, conecte a conta, informe o ID da conta de anúncios e o ID da ação de conversão (do tipo importação de cliques) e ligue o envio.',
      'Uma venda é enviada quando:',
      { list: [
        'o negócio foi ganho depois de o envio ser ligado;',
        'o negócio tem valor;',
        'o contato clicou num anúncio do Google, pelo seu rastreio, nos 90 dias antes do ganho.',
      ] },
      'O Lemify espera 24 horas depois do ganho antes de enviar (você pode mudar, até 168 horas). Se o negócio deixar de estar ganho nesse intervalo, nada é enviado.',
      { table: [
        ['Aguardando', 'A venda está no período de espera.'],
        ['Recebida pelo Google', 'O Google aceitou o envio. Isso não garante que a venda foi atribuída a um anúncio: confira no próprio Google Ads.'],
        ['Com erro', 'O envio falhou. O motivo aparece na lista.'],
        ['Não enviada', 'A venda deixou de valer antes do envio. O motivo aparece na lista.'],
      ] },
      'Atenção: uma conversão enviada não pode ser apagada no Google, e mudar o valor depois não a corrige. Se você trocar a conta ou a ação de conversão, o envio recomeça dali: o que estava aguardando é descartado.',
    ],
  },
  {
    id: 'meta',
    title: 'Enviar conversões para a Meta',
    blocks: [
      'As conversões da Meta são configuradas por etapa do funil, no CRM: edite o funil, escolha a etapa, abra “Conversão Meta” e selecione o evento, como Lead qualificado ou Compra.',
      'O evento é enviado quando o negócio entra nessa etapa e o contato veio de um anúncio da Meta que abre o WhatsApp.',
      { list: [
        'Com a API oficial do WhatsApp e o canal autorizado a enviar conversões, basta escolher o evento. A própria tela mostra se o canal está pronto ou precisa ser reconectado.',
        'Sem isso, preencha a configuração manual com os dados do Gerenciador de Eventos da Meta.',
        'O evento Compra exige o valor do negócio.',
        'Cada negócio envia cada tipo de evento uma única vez. Mudar o valor ou trocar de funil não reenvia.',
        'Voltar o negócio de etapa não apaga o que já foi enviado à Meta.',
      ] },
    ],
  },
  {
    id: 'duvidas',
    title: 'Dúvidas comuns',
    blocks: [
      { table: [
        ['Cliquei no link e a conversa não apareceu no relatório', 'O clique só vira conversa quando a mensagem é enviada. Confira também se o rastreio tem número e se o período escolhido inclui o dia do clique.'],
        ['O cliente apagou o texto pronto', 'O código vai junto com o texto. Sem ele, a conversa só é identificada se a mensagem bater com a frase de gatilho ou se veio de um anúncio da Meta.'],
        ['A venda não foi para o Google', 'Confira se o envio estava ligado antes do ganho, se o negócio tem valor, se houve clique em anúncio do Google e se o período de espera já passou.'],
        ['O evento não foi para a Meta', 'Confira se a etapa tem o evento configurado, se o lead veio de anúncio e, para Compra, se o negócio tem valor.'],
      ] },
    ],
  },
]
