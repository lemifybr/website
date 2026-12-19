import { useEffect, useState } from 'react'

/* Abaixo de 768px (md do Tailwind, o mesmo corte do dash do Lemify) a home usa a versão mobile. */
const MOBILE_BREAKPOINT = 768
const QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`

const read = () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches

export default function useIsMobile() {
  const [isMobile, setIsMobile] = useState(read)

  useEffect(() => {
    const query = window.matchMedia(QUERY)
    const update = () => setIsMobile(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return isMobile
}
