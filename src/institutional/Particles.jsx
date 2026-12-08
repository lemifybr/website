import { useEffect, useRef } from 'react'

/* Malha minimalista de pontos no fundo do hero com halo suave acompanhando o mouse. */
const GAP = 26
const BASE_R = 1.2
const MAX_R = 2.4
const GLOW_R = 260
const DOT_INFLUENCE_R = 190
const DOT_INFLUENCE_SQ = DOT_INFLUENCE_R * DOT_INFLUENCE_R

export default function Particles() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const base = document.createElement('canvas')
    const bctx = base.getContext('2d')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pace = reduced ? 0.2 : 1
    const MIN_FRAME_MS = 32 // ~30fps: leve e fluido
    const center = { x: 0, y: 0 }

    let width = 0
    let height = 0
    let offsetX = 0
    let offsetY = 0
    let cols = 0
    let rows = 0
    let pointer = null
    let frame = 0
    let lastMs = 0
    let visible = true

    const drawStaticBase = () => {
      bctx.clearRect(0, 0, width, height)
      const cx = width * 0.5
      const cy = height * 0.5
      const maxEdge = Math.hypot(cx, cy) || 1

      // Malha regular de pontos discretos com leve suavização nas bordas
      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * GAP
        const dy = y - cy
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * GAP
          const dx = x - cx
          const edgeFade = 1 - Math.min(1, (Math.hypot(dx, dy) / maxEdge) * 0.65)
          const alpha = (0.06 + edgeFade * 0.1).toFixed(3)
          bctx.fillStyle = `rgba(28, 64, 59, ${alpha})`
          bctx.beginPath()
          bctx.arc(x, y, BASE_R, 0, Math.PI * 2)
          bctx.fill()
        }
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = host.clientWidth
      height = host.clientHeight
      if (!width || !height) return

      canvas.width = base.width = Math.round(width * dpr)
      canvas.height = base.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(width / GAP) + 1
      rows = Math.ceil(height / GAP) + 1
      offsetX = (width - (cols - 1) * GAP) * 0.5
      offsetY = (height - (rows - 1) * GAP) * 0.5

      drawStaticBase()
      center.x = width * 0.52
      center.y = height * 0.46

      ctx.clearRect(0, 0, width, height)
      ctx.drawImage(base, 0, 0, width, height)
    }

    const draw = (ms) => {
      if (!visible || document.hidden) {
        frame = 0
        return
      }
      frame = requestAnimationFrame(draw)
      if (ms - lastMs < MIN_FRAME_MS) return
      lastMs = ms

      const t = (ms / 1000) * pace
      const goalX = pointer ? pointer.x : width * 0.5 + Math.sin(t * 0.35) * width * 0.18
      const goalY = pointer ? pointer.y : height * 0.48 + Math.cos(t * 0.25) * height * 0.14
      center.x += (goalX - center.x) * 0.11
      center.y += (goalY - center.y) * 0.11

      ctx.clearRect(0, 0, width, height)
      ctx.drawImage(base, 0, 0, width, height)

      // Halo suave em verde-lima acompanhando o ponto de foco
      const glow = ctx.createRadialGradient(center.x, center.y, 0, center.x, center.y, GLOW_R)
      glow.addColorStop(0, 'rgba(216, 254, 106, 0.26)')
      glow.addColorStop(0.45, 'rgba(130, 196, 120, 0.08)')
      glow.addColorStop(1, 'rgba(216, 254, 106, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(
        Math.max(0, center.x - GLOW_R),
        Math.max(0, center.y - GLOW_R),
        GLOW_R * 2,
        GLOW_R * 2,
      )

      // Ilumina apenas os pontos próximos ao cursor (acesso direto por índice O(1))
      const cMin = Math.max(0, Math.floor((center.x - DOT_INFLUENCE_R - offsetX) / GAP))
      const cMax = Math.min(cols - 1, Math.ceil((center.x + DOT_INFLUENCE_R - offsetX) / GAP))
      const rMin = Math.max(0, Math.floor((center.y - DOT_INFLUENCE_R - offsetY) / GAP))
      const rMax = Math.min(rows - 1, Math.ceil((center.y + DOT_INFLUENCE_R - offsetY) / GAP))

      for (let r = rMin; r <= rMax; r++) {
        const y = offsetY + r * GAP
        const dy = y - center.y
        const dy2 = dy * dy
        for (let c = cMin; c <= cMax; c++) {
          const x = offsetX + c * GAP
          const dx = x - center.x
          const d2 = dx * dx + dy2
          if (d2 >= DOT_INFLUENCE_SQ) continue

          const norm = 1 - Math.sqrt(d2) / DOT_INFLUENCE_R
          const k = norm * norm * (3 - 2 * norm) // smoothstep
          const radius = BASE_R + (MAX_R - BASE_R) * k
          const alpha = (0.14 + k * 0.42).toFixed(3)

          ctx.fillStyle = k > 0.55
            ? `rgba(28, 64, 59, ${alpha})`
            : `rgba(74, 128, 96, ${alpha})`
          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const start = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw)
    }

    const move = (e) => {
      const box = host.getBoundingClientRect()
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top }
    }
    const leave = () => { pointer = null }
    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame)
        frame = 0
      } else {
        start()
      }
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(host)
    const screen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) {
        start()
      } else {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    screen.observe(host)
    host.addEventListener('pointermove', move, { passive: true })
    host.addEventListener('pointerleave', leave, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    resize()
    start()

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      screen.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
