import { useEffect, useRef } from 'react'

/* Campo de pontos do hero: um anel de traços que acompanha o mouse. */
const STOPS = [[93, 128, 114], [112, 148, 130], [149, 184, 128], [196, 222, 135], [149, 184, 128], [112, 148, 130]]
const COLORS = Array.from({ length: 24 }, (_, i) => {
  const p = (i / 24) * STOPS.length
  const from = STOPS[Math.floor(p)]
  const to = STOPS[(Math.floor(p) + 1) % STOPS.length]
  return `rgb(${from.map((v, k) => Math.round(v + (to[k] - v) * (p % 1))).join(',')})`
})
// Intensidade em degraus, para desenhar os traços de mesma cor e força de uma vez só
const LEVELS = [
  { alpha: 0.2, width: 1.4 },
  { alpha: 0.36, width: 1.9 },
  { alpha: 0.54, width: 2.4 },
  { alpha: 0.72, width: 2.9 },
]
const GAP = 24

export default function Particles() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas.parentElement
    const ctx = canvas.getContext('2d')
    // Com "reduzir movimento" o anel segue o mouse, mas ondula bem mais devagar
    const pace = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.35 : 1
    const center = { x: 0, y: 0 }
    let width = 0
    let height = 0
    let dots = []
    let pointer = null
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = host.clientWidth
      height = host.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          dots.push({
            x: x + (Math.random() - 0.5) * GAP * 0.8,
            y: y + (Math.random() - 0.5) * GAP * 0.8,
            phase: Math.random() * Math.PI * 2,
          })
        }
      }
      center.x = width / 2
      center.y = height / 2
    }

    const draw = (ms) => {
      const t = (ms / 1000) * pace
      // Sem mouse em cima, o anel passeia sozinho em volta do meio
      const goalX = pointer ? pointer.x : width / 2 + Math.sin(t * 0.35) * width * 0.12
      const goalY = pointer ? pointer.y : height / 2 + Math.cos(t * 0.27) * height * 0.1
      center.x += (goalX - center.x) * 0.06
      center.y += (goalY - center.y) * 0.06

      // Raio grande e faixa estreita deixam um vazio amplo em volta do cursor
      const radius = Math.max(260, Math.min(width, height) * 0.62)
      const band = radius * 0.24
      const dust = new Path2D()
      const strokes = new Map()

      for (const dot of dots) {
        const dx = dot.x - center.x
        const dy = dot.y - center.y
        const dist = Math.hypot(dx, dy) || 1
        const angle = Math.atan2(dy, dx)
        const wave = Math.sin(angle * 3 + t * 1.4) * 22 + Math.sin(angle * 5 - t * 0.9) * 10
        const k = Math.exp(-(((dist - radius - wave) / band) ** 2))

        if (k < 0.08) {
          dust.rect(dot.x, dot.y, 1.4, 1.4)
          continue
        }

        const ux = dx / dist
        const uy = dy / dist
        const push = Math.sin(t * 2.2 + dot.phase + dist * 0.025) * 7 * k
        const x = dot.x + ux * push
        const y = dot.y + uy * push
        const half = k * 3.6
        const color = Math.floor(((angle / (Math.PI * 2) + 0.5 + t * 0.04) % 1) * COLORS.length)
        const level = Math.min(LEVELS.length - 1, Math.floor(k * LEVELS.length))
        const key = color * LEVELS.length + level
        let path = strokes.get(key)
        if (!path) strokes.set(key, (path = new Path2D()))
        path.moveTo(x - ux * half, y - uy * half)
        path.lineTo(x + ux * half, y + uy * half)
      }

      ctx.clearRect(0, 0, width, height)
      ctx.globalAlpha = 0.18
      ctx.fillStyle = COLORS[0]
      ctx.fill(dust)
      ctx.lineCap = 'round'
      strokes.forEach((path, key) => {
        const level = LEVELS[key % LEVELS.length]
        ctx.globalAlpha = level.alpha
        ctx.lineWidth = level.width
        ctx.strokeStyle = COLORS[Math.floor(key / LEVELS.length)]
        ctx.stroke(path)
      })

      frame = requestAnimationFrame(draw)
    }

    const move = (e) => {
      const box = host.getBoundingClientRect()
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top }
    }
    const leave = () => { pointer = null }

    const sizes = new ResizeObserver(resize)
    sizes.observe(host)
    // Fora da tela, a animação para
    const screen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    screen.observe(host)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    resize()

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      screen.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
