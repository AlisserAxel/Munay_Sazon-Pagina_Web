import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { PageShell } from './components/layout/PageShell'
import { ScrollToTop } from './components/layout/ScrollToTop'

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })))
const Menu = lazy(() => import('./pages/Menu').then((m) => ({ default: m.Menu })))
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })))
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })))
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })))

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-hueso pt-20">
      <div className="flex flex-col items-center gap-3 text-carbon-soft">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-terracota/20 border-t-terracota" aria-hidden="true" />
        <span className="text-sm">Cargando...</span>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <PageShell>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/nosotros" element={<About />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageShell>
      </BrowserRouter>
    </HelmetProvider>
  )
}
