import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import SiteHeader from './components/layout/SiteHeader'
import SiteFooter from './components/layout/SiteFooter'
import { Snowfall } from './components/ChristmasSnow'
import PreFooterCtaSection from './components/sections/PreFooterCtaSection'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// prefers-reduced-motion as a live media query (widely supported).
function usePrefersReduced() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return reduced
}

// Scroll to top of the related page on every route navigation
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export default function App() {
  const location = useLocation() // App renders inside <BrowserRouter> (main.jsx)
  const reduced = usePrefersReduced()

  // Route transitions: one calm crossfade, keyed on pathname so same-page
  // hash jumps still just scroll. Reduced motion: no motion props handed
  // back — the same tree renders plain and switches instantly.
  const shellProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.28, ease: 'easeOut' },
      }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ScrollToTop />
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main" style={{ flex: '1 0 auto' }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} {...shellProps}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      {location.pathname !== '/contact' && <PreFooterCtaSection />}
      <SiteFooter />
      <Snowfall />
    </div>
  )
}