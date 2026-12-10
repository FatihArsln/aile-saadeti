import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import App from './App'
import { requestPersistence } from './lib/backup'
import { refreshBadges } from './lib/store'
import './index.css'

// Service Worker nicht in eingebetteten Vorschauen (iframe) registrieren
if (window.self === window.top) registerSW({ immediate: true })
void requestPersistence()
refreshBadges()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
