import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import useScrollReveal from '../../hooks/useScrollReveal'
import GlassCard from '../ui/GlassCard'
import { VARIETIES } from '../../content/varieties'

export default function VarietiesSection() {
  const [active, setActive] = useState(0)

  // Switch the global --accent CSS variable when variety changes
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', VARIETIES[active].color)
  }, [active])

  const { ref, revealProps } = useScrollReveal()
  const v = VARIETIES[active]

  return (
    <section id="varieties" className="section-spacing">
      <motion.div ref={ref} {...revealProps} className="max-content">
        <h2 className="mb-10">Our varieties</h2>

        {/* Tab bar */}
        <div role="tablist" aria-label="Pineapple varieties" className="flex gap-3 mb-8 flex-wrap">
          {VARIETIES.map((variety, i) => (
            <button
              key={variety.name}
              role="tab"
              aria-selected={i === active}
              aria-controls="variety-panel"
              id={`tab-${variety.name}`}
              onClick={() => setActive(i)}
              className="tab"
              style={i === active
                ? { background: variety.color, color: '#2a1d00', borderColor: variety.color }
                : {}
              }
            >
              {variety.emoji} {variety.name}
            </button>
          ))}
        </div>

        {/* Panel */}
        <GlassCard
          id="variety-panel"
          role="tabpanel"
          aria-labelledby={`tab-${v.name}`}
          className="max-w-2xl transition-all duration-500"
        >
          <h3 className="text-2xl font-display mb-3" style={{ color: v.color }}>
            {v.emoji} {v.name}
          </h3>
          <p className="text-ink/80 mb-5">{v.description}</p>
          <div className="flex flex-wrap gap-2">
            {v.tags.map(tag => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full border border-white/20 text-ink/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </section>
  )
}

