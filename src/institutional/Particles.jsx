import { useEffect, useRef } from 'react'

/* Escamas sutis no fundo do hero: malha sobreposta com contraste leve que reage suavemente ao mouse. */
const R = 38
const LAM = 0.58
const STEP_X = R * 2
const STEP_Y = R * LAM

// Ângulos exatos de encontro entre uma escama e as duas escamas da fileira de cima
const THETA0 = Math.acos(Math.hypot(1, LAM) / 2) - Math.atan(LAM)
const THETA1 = Math.PI - THETA0
const IX = R * Math.cos(THETA0)
const IY = R * Math.sin(THETA0)
const UR_START = Math.atan2(IY + STEP_Y, IX - R)
const UL_END = Math.PI - UR_START

function buildScalePath() {
  const p = new Path2D()
  p.arc(0, 0, R, THETA0, THETA1, false)
  p.arc(-R, -STEP_Y, R, UL_END, 0, true)
  p.arc(R, -STEP_Y, R, Math.PI, UR_START, true)
  p.closePath()
  return p
}

function buildRimPath() {
  const p = new Path2D()
  p.arc(0, 0, R, THETA0, THETA1, false)
  return p
}

// Degraus leves de brilho na onda que acompanha o cursor (contraste bem suave)
const SHIMMER = [
  { fill: 'rgba(94, 157, 118, 0.022)', stroke: 'rgba(28, 64, 59, 0.032)' },
  { fill: 'rgba(130, 182, 116, 0.038)', stroke: 'rgba(28, 64, 59, 0.052)' },
  { fill: 'rgba(176, 214, 108, 0.056)', stroke: 'rgba(28, 64, 59, 0.072)' },
  { fill: 'rgba(206, 240, 106, 0.074)', stroke: 'rgba(28, 64, 59, 0.092)' },
]

export default function Particles() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const base = document.createElement('canvas')
    const bctx = base.getContext('2d')
    const scalePath = buildScalePath()
    const rimPath = buildRimPath()

    // Com "reduzir movimento" a onda continua suave, mas bem mais lenta
    const pace = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.25 : 1
    const center = { x: 0, y: 0 }
    let width = 0
    let height = 0
    let scales = []
    let pointer = null
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = host.clientWidth
      height = host.clientHeight
      canvas.width = base.width = width * dpr
      canvas.height = base.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      scales = []
      const rows = Math.ceil(height / STEP_Y) + 2
      const cols = Math.ceil(width / STEP_X) + 2

      // Desenha a malha base de escamas uma única vez no canvas auxiliar (contraste bem leve)
      bctx.clearRect(0, 0, width, height)
      const grad = bctx.createLinearGradient(0, -STEP_Y, 0, R)
      grad.addColorStop(0, 'rgba(28, 64, 59, 0)')
      grad.addColorStop(1, 'rgba(28, 64, 59, 0.026)')
      bctx.fillStyle = grad
      bctx.strokeStyle = 'rgba(28, 64, 59, 0.055)'
      bctx.lineWidth = 1

      for (let row = -1; row <= rows; row++) {
        const offsetX = row % 2 !== 0 ? R : 0
        const y = row * STEP_Y
        for (let col = -1; col <= cols; col++) {
          const x = col * STEP_X + offsetX
          scales.push({ x, y, phase: (row * 0.45 + col * 0.3) % (Math.PI * 2) })
          bctx.save()
          bctx.translate(x, y)
          bctx.fill(scalePath)
          bctx.stroke(rimPath)
          bctx.restore()
        }
      }

      center.x = width * 0.56
      center.y = height * 0.46
    }

    const draw = (ms) => {
      const t = (ms / 1000) * pace
      // Sem mouse em cima, um brilho suave passeia devagar pelas escamas
      const goalX = pointer ? pointer.x : width * 0.5 + Math.sin(t * 0.32) * width * 0.16
      const goalY = pointer ? pointer.y : height * 0.48 + Math.cos(t * 0.24) * height * 0.14
      center.x += (goalX - center.x) * 0.055
      center.y += (goalY - center.y) * 0.055

      ctx.clearRect(0, 0, width, height)
      ctx.drawImage(base, 0, 0, width, height)

      const radius = Math.max(220, Math.min(width, height) * 0.46)
      const band = radius * 0.42
      ctx.lineWidth = 1.1

      for (const s of scales) {
        const dx = s.x - center.x
        const dy = s.y - center.y
        const dist = Math.hypot(dx, dy) || 1
        if (dist > radius + band * 2.1) continue

        const angle = Math.atan2(dy, dx)
        const ripple = Math.sin(angle * 3 + t * 1.1) * 18 + Math.sin(s.phase + t * 1.4) * 8
        const k = Math.exp(-(((dist - radius * 0.65 - ripple) / band) ** 2))
        if (k < 0.12) continue

        const level = SHIMMER[Math.min(SHIMMER.length - 1, Math.floor(k * SHIMMER.length))]
        ctx.save()
        ctx.translate(s.x, s.y - k * 1.5)
        ctx.fillStyle = level.fill
        ctx.fill(scalePath)
        ctx.strokeStyle = level.stroke
        ctx.stroke(rimPath)
        ctx.restore()
      }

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
