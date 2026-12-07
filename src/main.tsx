import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { locale, page, t } from './content'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { MedicalPage } from './pages/MedicalPage'
import './styles/global.css'

// The build writes translated meta tags per language; this keeps dev and client navigation in sync.
document.documentElement.lang = locale
const TITLES = { home: t.meta.title, about: t.about.meta.title, medical: t.info.meta.title, contact: t.contact.meta.title }
document.title = TITLES[page]
const PAGES = { home: App, about: AboutPage, medical: MedicalPage, contact: ContactPage }
const Page = PAGES[page]

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
