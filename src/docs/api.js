// Resumo da API pública do Lemify (fonte: https://docs.lemify.com.br/api-docs/).
export const API_BASE = 'https://api.lemify.com.br'
export const API_DOCS_BASE = 'https://docs.lemify.com.br'
export const API_FULL_REFERENCE = `${API_DOCS_BASE}/api-docs/`

export const SERVERS = [
  ['Produção', 'https://api.lemify.com.br'],
]

// Documentação em texto para LLMs e agentes de IA (formato llms.txt), gerada da mesma especificação OpenAPI
// do backend e publicada como arquivo estático do próprio site (public/api-llms/), para o download
// acontecer no mesmo domínio, direto pelo atributo download, sem passar por docs.lemify.com.br.
// Para atualizar após mudar a API, na pasta backend do lemify:
//   npx ts-node --transpile-only src/scripts/exportLlms.ts <site>/public/api-llms https://lemify.com.br/api-llms
const LLMS_BASE = '/api-llms'
export const LLMS = [
  { id: 'index', title: 'Índice (llms.txt)', text: 'Visão geral, autenticação, limites e links para cada módulo.', file: 'lemify-api-llms.txt' },
  { id: 'mensagens', title: 'Mensagens', text: 'Envio de texto e mídia pelo WhatsApp.', file: 'lemify-api-mensagens.md' },
  { id: 'agenda', title: 'Agenda', text: 'Agendamentos, horários livres e conflitos.', file: 'lemify-api-agenda.md' },
  { id: 'crm', title: 'CRM', text: 'Negociações, pipelines, etapas e motivos.', file: 'lemify-api-crm.md' },
  { id: 'catalogo', title: 'Catálogo', text: 'Produtos com variações, fotos e estoque por filial.', file: 'lemify-api-catalogo.md' },
  { id: 'full', title: 'Tudo em um arquivo', text: 'Os três módulos completos (llms-full.txt).', file: 'lemify-api-llms-full.txt' },
].map((l) => ({ ...l, url: `${LLMS_BASE}/${l.file}` }))

export const LIMITS = [
  ['Por empresa', '300 requisições por minuto, somando todas as chaves da empresa.'],
  ['Por chave', '300 requisições por minuto.'],
  ['Por IP', '600 requisições por minuto, antes da autenticação.'],
  ['Envio de mensagens', '10 mensagens por minuto por token ou chave e 60 por IP.'],
  ['Tentativas recusadas', '20 autenticações recusadas em 15 minutos bloqueiam o IP por 15 minutos.'],
]

export const AUTH = [
  {
    name: 'Chave de API da empresa',
    where: 'Agenda, CRM, Catálogo e Mensagens',
    how: 'Gere em Configurações > Chaves de API (começa com lmf_) e escolha as permissões: agenda:read, agenda:write, crm:read, crm:write, catalog:read, catalog:write e messages:send. Envie em Authorization: Bearer ou no cabeçalho X-API-Key. A chave vale para toda a empresa, em todas as filiais, e só é exibida uma vez.',
    sample: 'Authorization: Bearer lmf_SUA_CHAVE',
  },
  {
    name: 'Token do canal',
    where: 'Mensagens',
    how: 'Gere em Conexões > editar a conexão WhatsApp > Token da API (começa com lmf_ch_). O sistema mostra o token uma única vez; o canal é o dono dele. Envie em Authorization: Bearer. Tokens antigos, escolhidos no cadastro da conexão, ainda funcionam por um tempo: gere um novo.',
    sample: 'Authorization: Bearer lmf_ch_SEU_TOKEN',
  },
]

export const ENDPOINTS = [
  {
    group: 'Mensagens',
    note: 'Envio e recebimento de mensagens.',
    items: [
      {
        id: 'messages-send',
        method: 'POST',
        path: '/v1/messages/send',
        title: 'Enviar mensagem',
        text: 'Envia uma mensagem de WhatsApp a partir de um canal conectado. Com createTicket verdadeiro, a conversa também vira um atendimento.',
        auth: 'Token do canal ou chave de API (messages:send)',
        fields: [
          ['number', 'string', 'obrigatório', 'Telefone com DDI e DDD, só números (ex.: 5511999999999).'],
          ['body', 'string', 'opcional', 'Texto da mensagem.'],
          ['channelId', 'integer', 'opcional', 'Só com chave de API: canal WhatsApp que envia. Sem ele, usa o canal padrão da empresa.'],
          ['createTicket', 'boolean', 'opcional', 'Cria um atendimento para a conversa.'],
          ['medias', 'arquivo[]', 'opcional', 'Imagens, vídeos, documentos ou áudios, como multipart/form-data. Executáveis e scripts são recusados.'],
        ],
        sample: `curl -X POST ${'https://api.lemify.com.br'}/v1/messages/send \\
  -H "Authorization: Bearer lmf_ch_SEU_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "number": "5511999999999",
    "body": "Olá! Seu pedido saiu para entrega.",
    "createTicket": true
  }'`,
      },
    ],
  },
  {
    group: 'Agenda',
    note: 'Agendamentos: consulta, criação, alteração e horários disponíveis.',
    items: [
      {
        id: 'agenda-list',
        method: 'GET',
        path: '/v1/agenda',
        title: 'Listar agendamentos',
        text: 'Retorna os agendamentos da empresa, com filtros e paginação.',
        auth: 'Chave de API',
        fields: [
          ['date', 'query', 'opcional', 'Data (AAAA-MM-DD).'],
          ['status', 'query', 'opcional', 'Status do agendamento.'],
          ['professionalId', 'query', 'opcional', 'Filtra por profissional.'],
          ['userId', 'query', 'opcional', 'Filtra por usuário.'],
          ['searchParam', 'query', 'opcional', 'Busca por texto.'],
          ['pageNumber', 'query', 'opcional', 'Página dos resultados.'],
          ['branchIds', 'query', 'opcional', 'Filtra por filiais.'],
        ],
        sample: `curl "${'https://api.lemify.com.br'}/v1/agenda?date=2026-11-03" \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'agenda-create',
        method: 'POST',
        path: '/v1/agenda',
        title: 'Criar agendamento',
        text: 'Cria um agendamento. Pode gerar link do Google Meet e repetir em uma recorrência.',
        auth: 'Chave de API',
        fields: [
          ['customerName', 'string', 'obrigatório', 'Nome do cliente.'],
          ['date', 'string', 'obrigatório', 'Data (AAAA-MM-DD).'],
          ['time', 'string', 'obrigatório', 'Horário de início (HH:MM).'],
          ['endTime', 'string', 'opcional', 'Horário de término.'],
          ['duration', 'integer', 'opcional', 'Duração em minutos.'],
          ['customerPhone / customerEmail', 'string', 'opcional', 'Contato do cliente.'],
          ['title / service / notes / location', 'string', 'opcional', 'Detalhes do compromisso.'],
          ['professionalId / userId / contactId / branchId', 'integer', 'opcional', 'Vínculos com profissional, usuário, contato e filial.'],
          ['recurrence', 'string', 'opcional', 'none, daily, weekly ou monthly.'],
          ['addGoogleMeet / meetLink', 'boolean / string', 'opcional', 'Gera ou informa o link da videoconferência.'],
          ['force', 'boolean', 'opcional', 'Cria mesmo com conflito de horário.'],
        ],
        sample: `curl -X POST ${'https://api.lemify.com.br'}/v1/agenda \\
  -H "Authorization: Bearer lmf_SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{
    "customerName": "Maria Souza",
    "customerPhone": "5511999999999",
    "date": "2026-11-03",
    "time": "10:00",
    "duration": 30,
    "service": "Consulta",
    "addGoogleMeet": true
  }'`,
      },
      {
        id: 'agenda-slots',
        method: 'GET',
        path: '/v1/agenda/available-slots',
        title: 'Horários disponíveis',
        text: 'Retorna os horários livres em uma data, opcionalmente para um profissional.',
        auth: 'Chave de API',
        fields: [
          ['date', 'query', 'obrigatório', 'Data (AAAA-MM-DD).'],
          ['professionalId', 'query', 'opcional', 'Filtra por profissional.'],
          ['excludeAgendaId', 'query', 'opcional', 'Ignora um agendamento (útil ao remarcar).'],
        ],
        sample: `curl "${'https://api.lemify.com.br'}/v1/agenda/available-slots?date=2026-11-03" \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'agenda-get',
        method: 'GET',
        path: '/v1/agenda/{agendaId}',
        title: 'Consultar agendamento',
        text: 'Retorna os dados de um agendamento.',
        auth: 'Chave de API',
        fields: [['agendaId', 'path', 'obrigatório', 'Identificador do agendamento.']],
        sample: `curl ${'https://api.lemify.com.br'}/v1/agenda/123 \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'agenda-update',
        method: 'PUT',
        path: '/v1/agenda/{agendaId}',
        title: 'Atualizar agendamento',
        text: 'Altera os dados de um agendamento existente.',
        auth: 'Chave de API',
        fields: [['agendaId', 'path', 'obrigatório', 'Identificador do agendamento.']],
        sample: `curl -X PUT ${'https://api.lemify.com.br'}/v1/agenda/123 \\
  -H "Authorization: Bearer lmf_SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{ "time": "11:00" }'`,
      },
      {
        id: 'agenda-delete',
        method: 'DELETE',
        path: '/v1/agenda/{agendaId}',
        title: 'Excluir agendamento',
        text: 'Exclui um agendamento. Em recorrências, pode cancelar também as próximas ocorrências.',
        auth: 'Chave de API',
        fields: [
          ['agendaId', 'path', 'obrigatório', 'Identificador do agendamento.'],
          ['cancelRecurrence', 'query', 'opcional', 'Cancela a recorrência inteira.'],
        ],
        sample: `curl -X DELETE "${'https://api.lemify.com.br'}/v1/agenda/123?cancelRecurrence=true" \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'agenda-conflict',
        method: 'POST',
        path: '/v1/agenda/check-conflict',
        title: 'Verificar conflito',
        text: 'Verifica se um intervalo de horário conflita com outro agendamento.',
        auth: 'Chave de API',
        fields: [
          ['date', 'string', 'obrigatório', 'Data (AAAA-MM-DD).'],
          ['startTime', 'string', 'obrigatório', 'Início do intervalo.'],
          ['endTime', 'string', 'obrigatório', 'Fim do intervalo.'],
          ['professionalId / userId', 'integer', 'opcional', 'Restringe a verificação.'],
          ['excludeAgendaId', 'integer', 'opcional', 'Ignora um agendamento.'],
        ],
        sample: `curl -X POST ${'https://api.lemify.com.br'}/v1/agenda/check-conflict \\
  -H "Authorization: Bearer lmf_SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{ "date": "2026-11-03", "startTime": "10:00", "endTime": "10:30" }'`,
      },
    ],
  },
  {
    group: 'CRM',
    note: 'Negociações (deals), pipelines, etapas e motivos de ganho ou perda. Deals criados ou movidos pela API disparam as automações da etapa e os eventos de conversão do Meta, como no painel.',
    items: [
      {
        id: 'crm-pipelines',
        method: 'GET',
        path: '/v1/pipelines',
        title: 'Listar pipelines e etapas',
        text: 'Retorna os pipelines da empresa com as etapas visíveis. Use para descobrir o stageId de cada etapa.',
        auth: 'Chave de API (crm:read)',
        fields: [],
        sample: `curl ${'https://api.lemify.com.br'}/v1/pipelines \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'crm-reasons',
        method: 'GET',
        path: '/v1/deal-reasons',
        title: 'Listar motivos de ganho e perda',
        text: 'Retorna os motivos cadastrados, para usar em dealReasonId ao fechar um negócio.',
        auth: 'Chave de API (crm:read)',
        fields: [],
        sample: `curl ${'https://api.lemify.com.br'}/v1/deal-reasons \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'crm-list',
        method: 'GET',
        path: '/v1/deals',
        title: 'Listar negociações',
        text: 'Lista paginada, até 100 por página. Para sincronizar, envie updatedSince com o maior updatedAt já recebido: a ordem passa a ser por updatedAt crescente. Sem status, a lixeira fica de fora.',
        auth: 'Chave de API (crm:read)',
        fields: [
          ['updatedSince', 'query', 'opcional', 'Data e hora ISO 8601. Traz só o que mudou desde então.'],
          ['status', 'query', 'opcional', 'open, won ou lost.'],
          ['pipelineId / stageId / contactId', 'query', 'opcional', 'Filtros por pipeline, etapa e contato.'],
          ['source', 'query', 'opcional', 'Plataforma de origem: whatsapp, instagram, facebook, webchat, manual, lead_form ou api.'],
          ['externalSource / externalId', 'query', 'opcional', 'Busca pelo id do seu sistema.'],
          ['pageNumber / limit', 'query', 'opcional', 'Página e tamanho (padrão 50, máximo 100).'],
        ],
        sample: `curl "${'https://api.lemify.com.br'}/v1/deals?updatedSince=2026-11-01T00:00:00Z&limit=100" \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'crm-create',
        method: 'POST',
        path: '/v1/deals',
        title: 'Criar negociação',
        text: 'Cria o negócio na etapa informada. Para o contato, envie contactId (já cadastrado) ou contact com nome, telefone e e-mail: o Lemify procura pelo telefone e pelo e-mail e, se não achar, cria. Ideal para formulários de site. Com externalId, a chamada é idempotente: repetir a criação devolve o negócio que já existe, com status 200.',
        auth: 'Chave de API (crm:write)',
        fields: [
          ['name', 'string', 'obrigatório', 'Nome do negócio.'],
          ['stageId', 'integer', 'obrigatório', 'Etapa onde o negócio entra (veja /v1/pipelines).'],
          ['contact', 'objeto', 'opcional', 'name, number (com DDD; sem DDI assume Brasil) e email. Busca ou cria o contato. Use isto ou contactId.'],
          ['contactId', 'integer', 'opcional', 'Contato já cadastrado na empresa.'],
          ['userId', 'integer', 'opcional', 'Responsável, usuário da empresa.'],
          ['amount', 'number', 'opcional', 'Valor. Com items, vira a soma dos itens.'],
          ['items', 'objeto[]', 'opcional', 'Produtos ou serviços: type (product ou service), id, name, price e quantity.'],
          ['status', 'string', 'opcional', 'open, won ou lost.'],
          ['closingDate / deliveryDate', 'string', 'opcional', 'Datas ISO 8601.'],
          ['description / nextStep / leadSource', 'string', 'opcional', 'Detalhes do negócio.'],
          ['externalSource / externalId', 'string', 'opcional', 'Nome do seu sistema e o id do negócio nele.'],
        ],
        sample: `curl -X POST ${'https://api.lemify.com.br'}/v1/deals \\
  -H "Authorization: Bearer lmf_SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Lead do site - Maria",
    "stageId": 12,
    "leadSource": "Formulário do site",
    "contact": {
      "name": "Maria Souza",
      "number": "5511999999999",
      "email": "maria@exemplo.com"
    },
    "externalSource": "site",
    "externalId": "form-8f3a2c"
  }'`,
      },
      {
        id: 'crm-contact-upsert',
        method: 'POST',
        path: '/v1/contacts',
        title: 'Criar ou atualizar contato',
        text: 'Procura o contato pelo telefone (com e sem o 9º dígito) e depois pelo e-mail. Se existir, devolve com 200 e só preenche nome e e-mail que estejam vazios; se não, cria e devolve 201.',
        auth: 'Chave de API (crm:write)',
        fields: [
          ['name', 'string', 'obrigatório para criar', 'Nome do contato.'],
          ['number', 'string', 'obrigatório para criar', 'Telefone com DDD. Sem DDI, assume Brasil (55).'],
          ['email', 'string', 'opcional', 'E-mail. Sozinho, só encontra contatos que já existem.'],
        ],
        sample: `curl -X POST ${'https://api.lemify.com.br'}/v1/contacts \\
  -H "Authorization: Bearer lmf_SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{ "name": "Maria Souza", "number": "11999999999", "email": "maria@exemplo.com" }'`,
      },
      {
        id: 'crm-contact-find',
        method: 'GET',
        path: '/v1/contacts',
        title: 'Buscar contato',
        text: 'Busca contatos da empresa por telefone ou e-mail. Devolve uma lista, vazia se não houver nenhum.',
        auth: 'Chave de API (crm:read)',
        fields: [
          ['number', 'query', 'opcional', 'Telefone com DDD.'],
          ['email', 'query', 'opcional', 'E-mail.'],
        ],
        sample: `curl "${'https://api.lemify.com.br'}/v1/contacts?number=5511999999999" \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'crm-get',
        method: 'GET',
        path: '/v1/deals/{dealId}',
        title: 'Consultar negociação',
        text: 'Retorna um negócio com contato, responsável, pipeline, etapa e motivo.',
        auth: 'Chave de API (crm:read)',
        fields: [['dealId', 'path', 'obrigatório', 'Identificador do negócio.']],
        sample: `curl ${'https://api.lemify.com.br'}/v1/deals/123 \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'crm-update',
        method: 'PUT',
        path: '/v1/deals/{dealId}',
        title: 'Atualizar negociação',
        text: 'Altera só os campos enviados. Para fechar o negócio, envie status won ou lost e, se quiser, dealReasonId.',
        auth: 'Chave de API (crm:write)',
        fields: [
          ['dealId', 'path', 'obrigatório', 'Identificador do negócio.'],
          ['…', 'body', 'opcional', 'Os mesmos campos da criação, mais dealReasonId e lostReason.'],
        ],
        sample: `curl -X PUT ${'https://api.lemify.com.br'}/v1/deals/123 \\
  -H "Authorization: Bearer lmf_SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{ "status": "won", "dealReasonId": 4 }'`,
      },
      {
        id: 'crm-stage',
        method: 'PATCH',
        path: '/v1/deals/{dealId}/stage',
        title: 'Mover de etapa',
        text: 'Move o negócio para outra etapa (e para o pipeline dela). Etapas de fechamento marcam o negócio como ganho ou perdido.',
        auth: 'Chave de API (crm:write)',
        fields: [
          ['dealId', 'path', 'obrigatório', 'Identificador do negócio.'],
          ['stageId', 'integer', 'obrigatório', 'Etapa de destino.'],
        ],
        sample: `curl -X PATCH ${'https://api.lemify.com.br'}/v1/deals/123/stage \\
  -H "Authorization: Bearer lmf_SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{ "stageId": 13 }'`,
      },
      {
        id: 'crm-delete',
        method: 'DELETE',
        path: '/v1/deals/{dealId}',
        title: 'Excluir negociação',
        text: 'Envia o negócio para a lixeira, como no painel. A restauração é feita pelo painel.',
        auth: 'Chave de API (crm:write)',
        fields: [['dealId', 'path', 'obrigatório', 'Identificador do negócio.']],
        sample: `curl -X DELETE ${'https://api.lemify.com.br'}/v1/deals/123 \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
    ],
  },
  {
    group: 'Catálogo',
    note: 'Produtos com variações (grade de cor, tamanho...), ficha técnica, categorias, fotos e estoque por filial. Categorias, características e opções são criadas pelo nome quando não existem.',
    items: [
      {
        id: 'catalog-upsert',
        method: 'PUT',
        path: '/v1/products/external/{externalId}',
        title: 'Criar ou atualizar produto',
        text: 'Envia o produto inteiro, identificado pelo id dele no seu sistema. Reenviar o mesmo corpo não duplica nada. Produto simples tem uma variação sem options; com grade, uma variação por combinação. Fotos por URL https são baixadas e guardadas pelo Lemify.',
        auth: 'Chave de API (catalog:write)',
        fields: [
          ['externalId', 'path', 'obrigatório', 'Id do produto no seu sistema.'],
          ['name', 'string', 'obrigatório', 'Nome do produto.'],
          ['variants', 'objeto[]', 'obrigatório', 'sku, price, promoPrice, gtin, peso e medidas, options ({ "Cor": "Azul" }), stock por filial e images.'],
          ['category', 'string', 'opcional', 'Caminho da categoria, ex.: Roupas > Camisetas.'],
          ['specs', 'objeto[]', 'opcional', 'Ficha técnica: name e value.'],
          ['images', 'objeto[]', 'opcional', 'Fotos do produto: url e alt.'],
          ['description / brand / unit / ncm / status', 'string', 'opcional', 'Dados gerais e fiscais.'],
        ],
        sample: `curl -X PUT ${'https://api.lemify.com.br'}/v1/products/external/CAM-001 \\
  -H "Authorization: Bearer lmf_SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Camiseta Básica",
    "category": "Roupas > Camisetas",
    "specs": [{ "name": "Material", "value": "Algodão" }],
    "images": [{ "url": "https://cdn.seusite.com/camiseta.jpg" }],
    "variants": [
      { "sku": "CAM-001-AZ-M", "price": 79.9, "options": { "Cor": "Azul", "Tamanho": "M" }, "stock": [{ "quantity": 12 }] },
      { "sku": "CAM-001-AZ-G", "price": 79.9, "options": { "Cor": "Azul", "Tamanho": "G" }, "stock": [{ "quantity": 5 }] }
    ]
  }'`,
      },
      {
        id: 'catalog-stock',
        method: 'PUT',
        path: '/v1/stock',
        title: 'Atualizar estoque em lote',
        text: 'Define o saldo de até 500 variações por chamada, pelo SKU e filial. Cada item volta com seu resultado: ok, not_found, ambiguous ou invalid_branch.',
        auth: 'Chave de API (catalog:write)',
        fields: [['items', 'objeto[]', 'obrigatório', 'sku, quantity e branchId (opcional; veja /v1/branches).']],
        sample: `curl -X PUT ${'https://api.lemify.com.br'}/v1/stock \\
  -H "Authorization: Bearer lmf_SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{ "items": [{ "sku": "CAM-001-AZ-M", "quantity": 40 }] }'`,
      },
      {
        id: 'catalog-list',
        method: 'GET',
        path: '/v1/products',
        title: 'Listar produtos',
        text: 'Produtos com variações, estoque e fotos, até 100 por página. Para sincronizar, envie updatedSince.',
        auth: 'Chave de API (catalog:read)',
        fields: [
          ['updatedSince', 'query', 'opcional', 'Data e hora ISO 8601.'],
          ['externalId / sku / categoryId / status', 'query', 'opcional', 'Filtros.'],
          ['pageNumber / limit', 'query', 'opcional', 'Página e tamanho (máximo 100).'],
        ],
        sample: `curl "${'https://api.lemify.com.br'}/v1/products?sku=CAM-001-AZ-M" \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'catalog-delete',
        method: 'DELETE',
        path: '/v1/products/external/{externalId}',
        title: 'Desativar produto',
        text: 'O produto e as variações ficam inativos (não são apagados). Reative com um PUT com status active.',
        auth: 'Chave de API (catalog:write)',
        fields: [['externalId', 'path', 'obrigatório', 'Id do produto no seu sistema.']],
        sample: `curl -X DELETE ${'https://api.lemify.com.br'}/v1/products/external/CAM-001 \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
      {
        id: 'catalog-taxonomy',
        method: 'GET',
        path: '/v1/product-categories',
        title: 'Categorias, características e filiais',
        text: 'Consulte também GET /v1/product-attributes (características e opções) e GET /v1/branches (ids para o estoque por filial).',
        auth: 'Chave de API (catalog:read)',
        fields: [],
        sample: `curl ${'https://api.lemify.com.br'}/v1/product-categories \\
  -H "Authorization: Bearer lmf_SUA_CHAVE"`,
      },
    ],
  },
]

export const STATUS = [
  ['200 / 201', 'Sucesso. 204 em exclusões.'],
  ['400', 'Requisição inválida: parâmetro faltando, formato errado ou id de outra empresa.'],
  ['401', 'Chave de API ou token ausente, inválido ou revogado.'],
  ['403', 'Chave sem a permissão (escopo) do recurso ou plano sem acesso à API.'],
  ['404', 'Recurso não encontrado.'],
  ['409', 'externalSource e externalId já usados por outro negócio.'],
  ['429', 'Limite de requisições atingido. Aguarde o tempo do cabeçalho Retry-After.'],
]
