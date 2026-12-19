import { useEffect, useRef, useState } from 'react'

/**
 * Carrossel horizontal com encaixe (scroll-snap) e pontinhos. Os filhos são os cartões.
 * O cartão ativo é o que está mais perto do início da área visível.
 */
export default function MobileCarousel({ label, children, className = '' }) {
  const track = useRef(null)
  const [on, setOn] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const el = track.current
    let raf = 0
    const measure = () => {
      raf = 0
      const cards = [...el.children]
      setCount(cards.length)
      if (!cards.length) return
      const left = el.scrollLeft + el.clientWidth / 2
      let best = 0
      let dist = Infinity
      cards.forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - left)
        if (d < dist) { dist = d; best = i }
      })
      setOn((prev) => (prev === best ? prev : best))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure) }
    measure()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const goTo = (i) => {
    const el = track.current
    const card = el.children[i]
    if (!card) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className={`m-car ${className}`}>
      <div className="m-car__track" ref={track} role="group" aria-label={label}>{children}</div>
      {count > 1 && (
        <div className="m-car__dots" role="group" aria-label={label}>
          {Array.from({ length: count }, (_, i) => (
            <button key={i} type="button" className={i === on ? 'is-on' : ''} aria-label={`${i + 1} / ${count}`} aria-current={i === on || undefined} onClick={() => goTo(i)} />
          ))}
        </div>
      )}
    </div>
  )
}
