import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import SiteHeader from './components/layout/SiteHeader'
import SiteFooter from './components/layout/SiteFooter'
import Home from './pages/Home'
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
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} {...shellProps}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <SiteFooter />
    </>
  )
}