import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/layout'
import { FrameSequence } from '@/components/FrameSequence'
import { useReveal } from '@/components/useReveal'
import { Home } from '@/pages/home'
import { Projects } from '@/pages/projects'
import { Capabilities } from '@/pages/capabilities'
import { Contact } from '@/pages/contact'

// Video on Home, gradient on every other page
function Background() {
  const { pathname } = useLocation()

  if (pathname === '/') {
    return <FrameSequence className="pointer-events-none" />
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-br from-orange-950 via-black to-red-950" />
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function RevealOnRoute() {
  const { pathname } = useLocation()
  useReveal([pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RevealOnRoute />
      <div className="min-h-screen flex flex-col relative selection:bg-orange-600/30">
        <Background />
        <Navbar />
        <main className="relative z-20 flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/capabilities" element={<Capabilities />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <div className="relative z-20">
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App