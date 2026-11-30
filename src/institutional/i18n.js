// Idiomas da home. O texto em português continua escrito nos componentes e serve de chave:
// tr('Início') devolve a tradução do idioma atual, ou o próprio português se ela não existir.
// Ao mudar uma frase em português, atualize a linha dela em translations.js.
import { TRANSLATIONS } from './translations.js'

export const LANGUAGES = [
  { code: 'pt', label: 'PT', name: 'Português', locale: 'pt-BR' },
  { code: 'en', label: 'EN', name: 'English', locale: 'en-US' },
  { code: 'es', label: 'ES', name: 'Español', locale: 'es-419' },
]

const STORE = 'lemify:lang'
const known = (code) => LANGUAGES.some((l) => l.code === code)

// Só a home é traduzida. A escolha vem de ?lang= (link compartilhável) ou da última visita.
function detect() {
  if (typeof window === 'undefined' || window.location.pathname !== '/') return 'pt'
  const asked = new URLSearchParams(window.location.search).get('lang')
  try {
    if (known(asked)) {
      window.localStorage.setItem(STORE, asked)
      return asked
    }
    const saved = window.localStorage.getItem(STORE)
    return known(saved) ? saved : 'pt'
  } catch {
    return known(asked) ? asked : 'pt'
  }
}

export const LANG = detect()
export const { locale: LOCALE } = LANGUAGES.find((l) => l.code === LANG)

if (typeof document !== 'undefined') document.documentElement.lang = LOCALE

const column = { en: 1, es: 2 }[LANG]
const dictionary = new Map(column ? TRANSLATIONS.map((row) => [row[0], row[column]]) : [])

export const tr = (text) => dictionary.get(text) ?? text
