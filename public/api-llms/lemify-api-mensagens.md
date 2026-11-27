# Lemify API — Mensagens (WhatsApp)

> Envio de mensagens de texto e mídia pelo WhatsApp para qualquer número.

Base URL: https://api.lemify.com.br

## Autenticação

Token do canal `lmf_ch_...` em `Authorization: Bearer <TOKEN_DO_CANAL>` (Conexões > editar conexão WhatsApp > API; gerado pelo sistema e mostrado uma vez), ou a chave de API da empresa `lmf_...` com o escopo `messages:send`, escolhendo o canal pelo campo `channelId` (sem ele, vale o canal WhatsApp padrão). Mais de 20 autenticações recusadas em 15 minutos bloqueiam o IP por 15 minutos.

Erros vêm como JSON `{ "error": "mensagem" }`. 401 = credencial ausente/inválida, 403 = sem permissão/escopo ou plano sem acesso à API, 429 = limite de requisições (respeite `Retry-After`).

## Endpoints

### POST /v1/messages/send

**Envia mensagem via API externa**

Endpoint para integração externa. Permite enviar mensagens de texto ou mídia
para qualquer número de WhatsApp sem necessidade de um ticket existente.

**Autenticação** (header `Authorization: Bearer ...`), uma das duas:
- **Token do canal** `lmf_ch_...`: gerado em Conexões > editar conexão WhatsApp > API. Aparece
  uma vez só; o canal é o dono do token.
- **Chave de API da empresa** `lmf_...` com o escopo `messages:send` (Configurações > Chaves de API).
  Escolha o canal com `channelId`; sem ele, vale o canal WhatsApp padrão.

Tokens antigos escolhidos no cadastro da conexão ainda funcionam por um tempo (resposta com
header `Deprecation: true`). Gere um token novo para continuar usando.

Mais de 20 autenticações recusadas em 15 minutos bloqueiam o IP por 15 minutos (429).
Arquivos executáveis (.exe, .bat, .sh, .js, .apk...) são recusados.

**Importante:** O número deve ter WhatsApp ativo e a conexão deve estar CONNECTED.

Corpo (application/json):
- `number` (string, obrigatório): Número do WhatsApp com DDD (apenas números); ex.: "5511999999999"
- `body` (string): Texto da mensagem; ex.: "Olá! Esta é uma mensagem de teste via API."
- `channelId` (integer): Só com chave de API (lmf_). ID do canal WhatsApp que vai enviar; sem ele, usa o canal WhatsApp padrão da empresa. Com token de canal é ignorado.; ex.: 12
- `createTicket` (boolean): Se true, cria um ticket e salva a mensagem no histórico do chat. Se false (padrão), apenas envia a notificação sem criar ticket.; padrão: false

Também aceita multipart/form-data:
- `number` (string, obrigatório): Número do WhatsApp com DDD (apenas números, sem formatação); ex.: "5511999999999"
- `body` (string): Texto da mensagem; ex.: "Olá! Esta é uma mensagem de teste via API."
- `medias` (string (binary)[]): Arquivos de mídia para envio (imagens, vídeos, documentos, áudios)
- `channelId` (integer): Só com chave de API (lmf_). ID do canal WhatsApp que vai enviar; sem ele, usa o canal WhatsApp padrão da empresa. Com token de canal é ignorado.; ex.: 12
- `createTicket` (boolean): Se true, cria um ticket e salva a mensagem no histórico do chat. Se false (padrão), apenas envia a notificação sem criar ticket.; padrão: false

Respostas:
- 200: Mensagem enviada com sucesso
- 400: Erro de validação ou envio
- 401: Token de autenticação ausente ou inválido
- 404: Conexão WhatsApp não encontrada
- 429: Limite de envio excedido (rate limit)
- 500: Erro interno no envio

Resposta 200 (objeto com):
- `mensagem` (string): ex.: "Mensagem enviada com sucesso"

```bash
curl -X POST "https://api.lemify.com.br/v1/messages/send" \
  -H "Authorization: Bearer $LEMIFY_CHANNEL_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"number":"5511999999999"}'
```

