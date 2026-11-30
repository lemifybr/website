import { useEffect, useState } from 'react'

/* Texto "digitado" ao carregar. A parte que falta já ocupa o lugar dela, invisível,
   para o parágrafo não mudar de tamanho nem o botão pular. */
export default function Typewriter({ text, delay = 500, speed = 24 }) {
  const [count, setCount] = useState(0)
  const done = count >= text.length

  useEffect(() => {
    let timer = 0
    let typed = 0
    const type = () => {
      typed += 1
      setCount(typed)
      if (typed < text.length) timer = setTimeout(type, speed)
    }
    timer = setTimeout(type, delay)
    return () => clearTimeout(timer)
  }, [text, delay, speed])

  return (
    <>
      {/* Leitores de tela recebem a frase inteira de uma vez */}
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        <span className={`caret ${done ? 'is-done' : ''}`} />
        <span className="caret__rest">{text.slice(count)}</span>
      </span>
    </>
  )
}
