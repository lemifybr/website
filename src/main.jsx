import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initPostHog } from './posthog.js'
import CookieNotice from './institutional/CookieNotice.jsx'
import { initTracking } from './tracking.js'

initPostHog()
initTracking()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <CookieNotice />
  </StrictMode>,
)
