import { useRef } from 'react'
import { useInView } from 'framer-motion'
import useReducedMotion from './useReducedMotion'

// Fade + translate a block in the first time it scrolls into view (once only).
// Spread `revealProps` on a `motion` element next to `ref`, e.g.
//   const { ref, revealProps } = useScrollReveal()
//   <motion.section ref={ref} {...revealProps}>…</motion.section>
// With reduced motion on, `revealProps` is empty so nothing is hidden or moved.
export default function useScrollReveal({
  y = 28,
  duration = 0.6,
  delay = 0,
  margin = '0px 0px -10% 0px',
} = {}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const isInView = useInView(ref, { once: true, margin })

  if (reduced) return { ref, isInView, revealProps: {} }

  return {
    ref,
    isInView,
    revealProps: {
      initial: { opacity: 0, y },
      animate: isInView ? { opacity: 1, y: 0 } : undefined,
      transition: { duration, delay, ease: 'easeOut' },
    },
  }
}