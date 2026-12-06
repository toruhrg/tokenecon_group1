import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { DemoProvider } from './state/DemoStore.tsx'

// GitHub Pages uses HashRouter so deep links work. The single-file Claude artifact build
// runs in a sandboxed frame, so it keeps the route in memory instead.
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : HashRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <DemoProvider>
        <Router>
          <App />
        </Router>
      </DemoProvider>
    </I18nProvider>
  </StrictMode>,
)
