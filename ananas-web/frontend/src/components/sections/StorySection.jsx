import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import useScrollReveal from '../../hooks/useScrollReveal'
import useReducedMotion from '../../hooks/useReducedMotion'
import GlassCard from '../ui/GlassCard'

const STATS = [
  { label: 'Hectares', value: '[TBC]' },
  { label: 'Varieties grown', value: '3' },
  { label: 'Markets served', value: '[TBC]' },
]

export default function StorySection() {
  const { ref, revealProps, isInView } = useScrollReveal()
  const countersRef = useRef([])
  const countedRef = useRef(false)
  const prefersReduced = useReducedMotion()

  // Count 0 → value once when the section scrolls into view, off the reveal
  // hook's isInView edge (ref-guarded for once semantics). Runs are driven by
  // gsap.to with an onUpdate writing rounded textContent — no inline styles, so
  // nothing here can be confused for CSS-motion. Reduced motion on: the effect
  // returns immediately and the shipped text ([TBC]/3) stays exactly as-is.
  useLayoutEffect(() => {
    if (!isInView || countedRef.current || prefersReduced) return undefined
    countedRef.current = true

    const items = countersRef.current
      .filter(Boolean)
      .map((node, i) => ({
        node,
        target: Number.parseInt(String(STATS[i].value).replace(/[^0-9]/g, ''), 10),
      }))
      .filter(item => Number.isFinite(item.target) && item.target > 0)

    items.forEach((item, i) => {
      item.node.textContent = '0'
      const counted = { value: 0 }
      gsap.to(counted, {
        value: item.target,
        duration: 1.6,
        delay: 0.35 + i * 0.12,
        ease: 'power1.out',
        onUpdate() {
          item.node.textContent = String(Math.round(counted.value))
        },
      })
    })

    return undefined
  }, [isInView, prefersReduced])

  return (
    <section id="story" className="section-spacing">
      <motion.div ref={ref} {...revealProps} className="max-content">
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* What we do */}
          <div className="space-y-6">
            <h2>What we do</h2>
            <p className="text-ink/80 text-lg leading-relaxed">
              Anans is the pineapple brand of Globura Pvt Ltd, Sri Lanka. We farm pineapples on
              our own plantation and bring them to markets, hotels and kitchens at the ripeness
              they were meant to be eaten.
            </p>
          </div>

          {/* How we're different */}
          <div className="space-y-6">
            <h2>How we're different</h2>
            <p className="text-ink/80 text-lg leading-relaxed">
              You can trace every Anans pineapple back to the field it grew in. We care about
              the soil, the people who pick the fruit and the honest story behind each crate.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              {STATS.map((s, index) => (
                <GlassCard key={s.label} className="text-center">
                  <div
                    ref={el => { countersRef.current[index] = el }}
                    className="text-3xl font-display text-sun mb-1"
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-ink/60">{s.label}</div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

