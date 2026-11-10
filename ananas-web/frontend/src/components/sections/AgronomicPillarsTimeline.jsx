import { useState, useEffect, useRef } from 'react'

const PILLARS = [
  {
    id: 'soil',
    label: 'Soil Health',
    summary: 'Organic green mulching, balanced mineral feeding, zero chemical ripening forcing.'
  },
  {
    id: 'water',
    label: 'Water Management',
    summary: 'Precision drip irrigation conserving water and preventing nutrient leaching.'
  },
  {
    id: 'harvest',
    label: 'Selective Pick',
    summary: '100% hand-harvested at optimal Brix sweetness stages (14°–18° Brix).'
  }
]

const STEP_DURATION = 3500 // 3.5s per step

export default function AgronomicPillarsTimeline() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (isPaused) return

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length)
    }, STEP_DURATION)

    return () => clearInterval(timerRef.current)
  }, [isPaused, activeIndex])

  // Track height percentage connecting down through the active dot
  const trackHeight = `${(activeIndex / (PILLARS.length - 1)) * 100}%`

  return (
    <div
      className="card pillars-card-compact"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <h3 className="pillars-card-title">Key Agronomic Pillars</h3>

      <div className="pillars-compact-timeline">
        {/* Background vertical line */}
        <div className="pillars-compact-track" />
        {/* Animated active vertical line fill */}
        <div className="pillars-compact-track-fill" style={{ height: trackHeight }} />

        {PILLARS.map((pillar, idx) => {
          const isActive = idx === activeIndex
          return (
            <div
              key={pillar.id}
              className={`pillars-compact-item ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setActiveIndex(idx)
                }
              }}
            >
              {/* Timeline dot node (No numbers) */}
              <div className="pillars-compact-node-col">
                <span className={`pillars-compact-dot ${isActive ? 'dot-active' : ''}`} />
              </div>

              {/* Text content: in place, no box, no expanding */}
              <div className="pillars-compact-body">
                <strong className={`pillars-compact-label ${isActive ? 'label-active' : ''}`}>
                  {pillar.label}:
                </strong>{' '}
                <span className="muted pillars-compact-summary">{pillar.summary}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
