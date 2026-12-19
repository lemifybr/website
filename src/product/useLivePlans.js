import { useEffect, useMemo, useState } from 'react'
import { PLANS_API_URL, PLANS_CACHE_KEY, PLANS_CACHE_TTL, DEFAULT_RAW_PLANS, buildPlansView } from './lemifyPageData.js'

const readCachedPlans = () => {
  try {
    const cached = JSON.parse(sessionStorage.getItem(PLANS_CACHE_KEY) || 'null')
    if (cached && Date.now() - cached.t < PLANS_CACHE_TTL && Array.isArray(cached.d)) {
      return { data: cached.d, fresh: true }
    }
  } catch {
    /* sessionStorage indisponível */
  }
  return { data: DEFAULT_RAW_PLANS, fresh: false }
}

/** Busca planos ao vivo com cache de 15 minutos e fallback estático para prerender/offline. */
export function useLivePlans() {
  const [rawPlans, setRawPlans] = useState(() => readCachedPlans().data)

  useEffect(() => {
    if (readCachedPlans().fresh) return undefined
    let cancelled = false
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null
    const timer = ctl ? setTimeout(() => ctl.abort(), 10000) : null

    fetch(PLANS_API_URL, ctl ? { signal: ctl.signal } : {})
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (timer) clearTimeout(timer)
        if (cancelled || !Array.isArray(data)) return
        setRawPlans(data)
        try {
          sessionStorage.setItem(PLANS_CACHE_KEY, JSON.stringify({ t: Date.now(), d: data }))
        } catch {
          /* ignora erro de quota */
        }
      })
      .catch(() => {
        if (timer) clearTimeout(timer)
      })

    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
      if (ctl) ctl.abort()
    }
  }, [])

  return useMemo(() => buildPlansView(rawPlans), [rawPlans])
}
