import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import GlassCard from '../ui/GlassCard'
import Lightbox from './Lightbox'

const PLACEHOLDERS = [
  { alt: 'Pineapple field rows at sunrise',       emoji: '🌄', ratio: '4/3' },
  { alt: 'Worker harvesting pineapple by hand',   emoji: '👨‍🌾', ratio: '3/4' },
  { alt: 'Freshly harvested MD2 pineapples',      emoji: '🍍', ratio: '1/1' },
  { alt: 'Packing facility — grading and sorting', emoji: '📦', ratio: '4/3' },
  { alt: 'Pineapple close-up — golden texture',   emoji: '✨', ratio: '3/4' },
  { alt: 'Refrigerated delivery truck on route',  emoji: '🚛', ratio: '1/1' },
]

export default function GallerySection() {
  const [openIndex, setOpenIndex] = useState(null) // null = closed
  const [origin, setOrigin] = useState('50% 50%')
  const gridRef = useRef(null)

  // Captured from the clicked card so the overlay opens from where the eye was.
  const handleOpen = (index) => (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const cx = ((rect.left + rect.width / 2) / window.innerWidth) * 100
    const cy = ((rect.top + rect.height / 2) / window.innerHeight) * 100
    setOrigin(`${cx.toFixed(1)}% ${cy.toFixed(1)}%`)
    setOpenIndex(index)

    // Remember where we were: restore scroll position on close
    gridRef.current?.setAttribute('data-return-to', String(index))
  }

  const handleClose = () => setOpenIndex(null)

  const handleCardKeyDown = (index) => (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleOpen(index)(event)
    }
  }

  return (
    <section id="gallery" className="section-spacing">
      <div ref={gridRef} className="max-content">
        <h2 className="mb-3">Gallery</h2>
        <p className="text-ink/50 text-sm mb-10">
          Real plantation photos coming soon.{' '}
          <span className="text-sun font-medium">[Confirm with Globura]</span>
        </p>

        {/* Masonry-style column layout */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {PLACEHOLDERS.map((p, i) => (
            <GlassCard
              key={i}
              className="break-inside-avoid cursor-pointer hover:scale-[1.03] transition-transform duration-300"
              style={{ aspectRatio: p.ratio }}
              role="button"
              tabIndex={0}
              aria-label={`Open in gallery: ${p.alt} (${i + 1} of ${PLACEHOLDERS.length})`}
              onClick={handleOpen(i)}
              onKeyDown={handleCardKeyDown(i)}
            >
              <div className="h-full min-h-[140px] flex flex-col items-center justify-center gap-3">
                <span className="text-6xl" aria-hidden="true">{p.emoji}</span>
                <span className="text-xs text-ink/50 text-center px-2">{p.alt}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            key="lightbox"
            items={PLACEHOLDERS}
            startIndex={openIndex}
            origin={origin}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </section>
  )
}