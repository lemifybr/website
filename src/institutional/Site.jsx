import { lazy, Suspense } from 'react'
import useIsMobile from './useIsMobile.js'

// Duas versões da home, cada uma no seu pacote: o celular não baixa GSAP nem o ReactFlow do desktop.
const DesktopSite = lazy(() => import('./DesktopSite.jsx'))
const MobileSite = lazy(() => import('./MobileSite.jsx'))

export default function Site() {
  const isMobile = useIsMobile()
  return <Suspense fallback={null}>{isMobile ? <MobileSite /> : <DesktopSite />}</Suspense>
}
