import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

// Full-screen gallery overlay, hosted by <AnimatePresence> in the parent.
// The whole overlay fades; the frame scales in from where the card was clicked
// (transform-origin string from that point's viewport position).
// a11y: dialog + aria-modal, focus moves to Close on open and Tab is trapped
// between the three controls, Esc closes, ←/→ walk the images.
export default function Lightbox({ items, startIndex = 0, origin, onClose }) {
  const [index, setIndex] = useState(startIndex)
  const frameRef = useRef(null)
  const closeRef = useRef(null)

  const photo = items[index]

  // Lock body scrolling while open, restore on close
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  // Focus lands on Close when it opens
  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  // Keys: Esc, arrows, Tab-trap cycling among the frame's buttons
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setIndex((i) => (i + 1) % items.length)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setIndex((i) => (i - 1 + items.length) % items.length)
      } else if (event.key === 'Tab') {
        const controls = frameRef.current?.querySelectorAll('button')
        if (!controls?.length) return
        const first = controls[0]
        const last = controls[controls.length - 1]
        const current = document.activeElement
        const inside = Array.prototype.includes.call(controls, current)
        if (!inside) {
          event.preventDefault()
          first.focus()
        } else if (event.shiftKey && current === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && current === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [items.length, onClose])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        ref={frameRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Gallery image ${index + 1} of ${items.length}: ${photo.alt}`}
        className="glass relative w-full max-w-4xl p-4"
        style={{ transformOrigin: origin ? origin : '50% 50%' }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
      >
        {/* The image itself (placeholder art until real photos land in the gallery pass) */}
        <div className="flex min-h-[45vh] max-h-[75vh] items-center justify-center overflow-hidden rounded-[var(--radius)] bg-white/5">
          <div className="flex flex-col items-center gap-4 px-6 py-8 text-center">
            <span className="text-7xl" aria-hidden="true">{photo.emoji}</span>
            <p className="max-w-prose text-sm text-ink/70">{photo.alt}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="glass px-4 py-2 rounded-full text-sm hover:scale-105 transition-transform"
            aria-label="Close gallery"
          >
            Close (Esc)
          </button>

          <div className="flex items-center gap-3">
            <span className="text-sm text-ink/60" aria-live="polite">
              {index + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              className="glass w-10 h-10 rounded-full hover:scale-105 transition-transform"
              aria-label="Previous image"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              className="glass w-10 h-10 rounded-full hover:scale-105 transition-transform"
              aria-label="Next image"
            >
              →
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}