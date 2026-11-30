import { useEffect, useState } from 'react'

const HOLD = 2000 // tempo com a frase completa na tela
const TYPE = 70
const ERASE = 35

/* Até onde duas frases começam igual: esse trecho (o "do ") fica na tela durante a troca. */
function sharedStart(a, b) {
  let i = 0
  while (i < a.length && a[i] === b[i]) i += 1
  return i
}

/* Final do título que troca de palavra, apagando e digitando, com o cursor piscando no lugar do ponto.
   Passa pelas opções uma única vez e para na última. */
export default function Rotator({ phrases }) {
  const [{ index, count, erasing }, setState] = useState({ index: 0, count: phrases[0].length, erasing: false })

  useEffect(() => {
    const phrase = phrases[index]
    // Última frase completa: não há mais o que fazer
    if (!erasing && index === phrases.length - 1 && count >= phrase.length) return
    let wait = TYPE
    let change = { count: count + 1 }
    if (erasing) {
      const keep = sharedStart(phrase, phrases[index + 1])
      wait = ERASE
      change = count > keep ? { count: count - 1 } : { index: index + 1, erasing: false }
    } else if (count >= phrase.length) {
      wait = HOLD
      change = { erasing: true }
    }
    const timer = setTimeout(() => setState((state) => ({ ...state, ...change })), wait)
    return () => clearTimeout(timer)
  }, [phrases, index, count, erasing])

  const typed = phrases[index].slice(0, count)
  const cut = typed.lastIndexOf(' ') + 1

  return (
    <span className="rotator">
      {/* Leitores de tela recebem todas as opções de uma vez, sem o efeito */}
      <span className="sr">{phrases.join(', ')}.</span>
      {/* Cópias invisíveis reservam o espaço da maior frase, para a página não pular */}
      {phrases.map((phrase) => <span key={phrase} className="rotator__ghost" data-text={phrase} aria-hidden="true" />)}
      <span aria-hidden="true">
        {typed.slice(0, cut)}
        {/* A última palavra e o cursor não se separam na quebra de linha */}
        <span className="title-end">{typed.slice(cut)}<span className="title-cursor" /></span>
      </span>
    </span>
  )
}
