import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { TopBar } from './components/TopBar'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Research } from './pages/Research'
import { ResearchDetail } from './pages/ResearchDetail'
import { DigitalCreative } from './pages/DigitalCreative'
import { DigitalDetail } from './pages/DigitalDetail'
import { Curatorial } from './pages/Curatorial'
import { Awards } from './pages/Awards'
import { ResearchPhilosophy } from './pages/ResearchPhilosophy'
import { NotFound } from './pages/NotFound'

/** Reset scroll position on route change so each page opens at the top. */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export function App() {
  return (
    <>
      <ScrollToTop />
      <TopBar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research />} />
          <Route path="/research/:slug" element={<ResearchDetail />} />
          <Route path="/digital" element={<DigitalCreative />} />
          <Route path="/digital/:slug" element={<DigitalDetail />} />
          <Route path="/curatorial" element={<Curatorial />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/research-philosophy" element={<ResearchPhilosophy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
