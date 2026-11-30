// Escolha do visitante sobre cookies de medição: 'aceito', 'recusado' ou nada (ainda não respondeu).
// A mesma chave é lida no index.html, antes do Google tag.
const STORE = 'lemify:cookies'

export function getConsent() {
  try {
    return window.localStorage.getItem(STORE)
  } catch {
    return null
  }
}

export function setConsent(value) {
  try {
    window.localStorage.setItem(STORE, value)
  } catch {
    // sem armazenamento (modo privado restrito): a escolha vale só até recarregar
  }
}
