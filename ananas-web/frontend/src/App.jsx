import { AnimatePresence, motion } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import useReducedMotion from './hooks/useReducedMotion'
import Blobs from './components/layout/Blobs'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation() // App is rendered inside <BrowserRouter> (main.jsx)
  const reduced = useReducedMotion()

  // Route transitions: one calm crossfade. Keyed on pathname only, so the
  // same-page hash jumps (Meet the pineapples / Order in bulk) don't animate —
  // the browser just scrolls to the anchor as before.
  // Reduced motion: no initial/animate/exit handed back, so the same element
  // renders as plain markup and switches instantly.
  const shellProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.3, ease: 'easeOut' },
      }

  return (
    <>
      <Blobs />
      <Navbar />
      <main>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} {...shellProps}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}