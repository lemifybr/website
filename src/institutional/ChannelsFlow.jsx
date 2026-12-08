import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ReactFlow, useEdgesState, useNodesState } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { siFacebook, siInstagram, siTelegram, siTiktok, siWhatsapp } from 'simple-icons'
import { tr } from './i18n.js'
import { ScrollTrigger } from './motion.jsx'
import inboxMockup from './assets/inbox-mockup.jpg'

const PREVIEW_RATIO = 756 / 1344

const CHANNELS = [
  { id: 'tg', name: 'Telegram', icon: siTelegram, offset: -2 },
  { id: 'ig', name: 'Instagram', icon: siInstagram, offset: -1 },
  { id: 'wa', name: 'WhatsApp', icon: siWhatsapp, offset: 0 },
  { id: 'fb', name: 'Facebook', icon: siFacebook, offset: 1 },
  { id: 'tiktok', name: 'TikTok', icon: siTiktok, offset: 2 },
]

function ChannelGlyph({ icon, size, label }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="#0D0F17"
      role="img"
      aria-label={label}
    >
      <path d={icon.path} />
    </svg>
  )
}

const getChannelStyle = (nodeSize) => ({
  width: nodeSize,
  height: nodeSize,
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#fff',
  border: '1px solid #e6e6e6',
  borderRadius: '50%',
  boxShadow: '0 2px 8px rgba(13, 15, 23, 0.05)',
})

const PREVIEW_NODE_STYLE = {
  background: 'transparent',
  border: 'none',
  padding: 0,
  boxShadow: 'none',
  borderRadius: 0,
}

export default function ChannelsFlow() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const badgeRef = useRef(null)
  const [drawn, setDrawn] = useState(false)
  const [inView, setInView] = useState(true)
  const [canvasHeight, setCanvasHeight] = useState(660)

  const initialNodes = useMemo(
    () => [
      ...CHANNELS.map((ch) => ({
        id: ch.id,
        position: { x: 0, y: 0 },
        data: { label: <ChannelGlyph icon={ch.icon} size={26} label={ch.name} /> },
        style: getChannelStyle(58),
      })),
      {
        id: 'preview',
        position: { x: 0, y: 170 },
        style: PREVIEW_NODE_STYLE,
        data: {
          label: (
            <img
              src={inboxMockup}
              alt={tr('Tela da caixa de entrada unificada do Lemify')}
              className="cflow__preview"
              width="1344"
              height="756"
              decoding="async"
            />
          ),
        },
      },
    ],
    [],
  )

  const initialEdges = useMemo(
    () =>
      CHANNELS.map((ch, idx) => ({
        id: `e${idx + 1}`,
        source: ch.id,
        target: 'preview',
        animated: true,
        style: { stroke: '#0D0F17', strokeDasharray: '6 6', strokeWidth: 1.8, opacity: 0.45 },
      })),
    [],
  )

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, , onEdgesChange] = useEdgesState(initialEdges)

  useEffect(() => {
    const el = badgeRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setDrawn(true)
        io.disconnect()
      },
      { threshold: 0.6, rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const layout = useCallback(() => {
    const el = canvasRef.current
    if (!el) return
    const width = el.clientWidth
    if (!width) return

    const mobile = width < 680
    const nodeSize = mobile ? 44 : 58
    const iconSize = mobile ? 20 : 26
    const margin = mobile ? 6 : Math.min(36, Math.round(width * 0.03))
    const imageWidth = Math.max(260, Math.min(1160, width - margin * 2))
    const imageX = Math.round((width - imageWidth) / 2)
    const centerX = width / 2
    const maxStep = Math.floor((width - nodeSize - 16) / 4)
    const spacing = mobile ? Math.min(62, maxStep) : Math.min(116, Math.max(76, Math.floor(imageWidth / 8.5)))
    const topY = 8
    const gapY = mobile ? 68 : 112
    const halfNode = nodeSize / 2
    const imageHeight = Math.round(imageWidth * PREVIEW_RATIO)
    const nextHeight = topY + nodeSize + gapY + imageHeight + 16

    setCanvasHeight((prev) => (Math.abs(prev - nextHeight) > 2 ? nextHeight : prev))

    setNodes((prev) =>
      prev.map((node) => {
        if (node.id === 'preview') {
          return {
            ...node,
            position: { x: imageX, y: topY + nodeSize + gapY },
            style: { ...PREVIEW_NODE_STYLE, width: imageWidth },
          }
        }
        const ch = CHANNELS.find((item) => item.id === node.id)
        if (!ch) return node
        return {
          ...node,
          position: { x: Math.round(centerX + ch.offset * spacing - halfNode), y: topY },
          data: { label: <ChannelGlyph icon={ch.icon} size={iconSize} label={ch.name} /> },
          style: getChannelStyle(nodeSize),
        }
      }),
    )
  }, [setNodes])

  useEffect(() => {
    const el = canvasRef.current
    if (!el) return
    const raf = requestAnimationFrame(layout)
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(layout)
    ro?.observe(el)
    window.addEventListener('resize', layout)
    return () => {
      cancelAnimationFrame(raf)
      ro?.disconnect()
      window.removeEventListener('resize', layout)
    }
  }, [layout])

  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 180)
    return () => clearTimeout(t)
  }, [canvasHeight])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className={`cflow ${inView ? '' : 'is-paused'}`} id="canais" aria-labelledby="canais-titulo">
      <div className="wrap">
        <div className="head head--center cflow__head" data-reveal>
          <span className="eyebrow">{tr('Centralização de canais')}</span>
          <h2 id="canais-titulo" className="h2">
            {tr('Seus canais de atendimento em um único lugar')}
            <br />
            <span ref={badgeRef} className={`cflow__badge ${drawn ? 'is-drawn' : ''}`}>
              <span className="cflow__badge-text">{tr('zero caos')}</span>
              <svg className="cflow__sketch" viewBox="0 0 260 60" preserveAspectRatio="none" aria-hidden="true">
                <path
                  pathLength="1"
                  d="M 20,40 C 5,12 40,5 130,5 C 220,5 255,12 255,30 C 255,48 220,55 130,55 C 40,55 5,48 10,30 C 15,15 50,10 130,10 C 210,10 240,18 245,30"
                  fill="none"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h2>
          <p className="head__p cflow__lead">
            {tr('Chega de abas abertas, mensagens perdidas e clientes esperando.')}{' '}
            <br />
            {tr('O Lemify organiza tudo para você!')}
          </p>
        </div>
      </div>

      <div className="cflow__wrap">
        <div className="cflow__canvas" ref={canvasRef} style={{ height: `${canvasHeight}px` }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable={false}
            panOnDrag={false}
            panOnScroll={false}
            zoomOnScroll={false}
            zoomOnPinch={false}
            zoomOnDoubleClick={false}
            preventScrolling={false}
            proOptions={{ hideAttribution: true }}
            defaultViewport={{ x: 0, y: 0, zoom: 1 }}
            minZoom={1}
            maxZoom={1}
            onInit={() => {
              requestAnimationFrame(layout)
            }}
          />
        </div>
      </div>
    </section>
  )
}
