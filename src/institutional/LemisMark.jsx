/* Título "Lemis" com a mesma fonte (Jersey 10) e as mesmas cores da página /ai da plataforma. */
const LETTERS = [
  ['L', '#C097DD'],
  ['e', '#89AFE0'],
  ['m', '#F7A57D'],
  ['i', '#F9A2AA'],
  ['s', '#B0BC8E'],
]

export default function LemisMark() {
  return (
    <p className="lemis-mark">
      <span className="sr">Lemis</span>
      {LETTERS.map(([char, color]) => <span key={char} style={{ color }} aria-hidden="true">{char}</span>)}
    </p>
  )
}
