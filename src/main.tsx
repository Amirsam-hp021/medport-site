import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { locale, t } from './content'
import './styles/global.css'

// The build writes translated meta tags per language; this keeps dev and client navigation in sync.
document.documentElement.lang = locale
document.title = t.meta.title

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
