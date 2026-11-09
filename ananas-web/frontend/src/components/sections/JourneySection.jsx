import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useScrollReveal from '../../hooks/useScrollReveal'
import GlassCard from '../ui/GlassCard'
import { JOURNEY_STEPS } from '../../content/journey'

gsap.registerPlugin(ScrollTrigger)

/* Field-to-table rail: an SVG line across the five numbered circles drawn as
   you scroll (scrub 1), each card brightening 0.4 → 1 as the tip passes it.
   Scoped by GSAP's media matching to desktop + no reduced motion: phones and
   reduced-motion users keep the plain static rail (line present, no motion), so
   no inline styles are ever written outside that scope. */
export default function JourneySection() {
  const { ref, revealProps } = useScrollReveal()
  const lineRef = useRef(null)
  const cardRefs = useRef([])

  useLayoutEffect(() => {
    const matches = gsap.matchMedia() // GSAP's own responsive/laptop-style handling
    matches.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const line = lineRef.current
      const cards = cardRefs.current.filter(Boolean)
      if (!line || cards.length === 0) return

      gsap.set(line, { strokeDasharray: 100, strokeDashoffset: 100 })
      gsap.set(cards, { opacity: 0.4 })

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 75%',
          end: 'bottom 65%',
          scrub: 1,
        },
      })

      // Tip crosses the rail over the whole section…
      timeline.to(line, { strokeDashoffset: 0, duration: 1 }, 0)
      // …each card lights up just after the tip enters its column.
      cards.forEach((card, i) => {
        timeline.to(card, { opacity: 1, duration: 0.12 }, (i / cards.length) * (1 - 0.12))
      })
    })

    return () => matches.revert()
  }, [ref])

  return (
    <section id="journey" className="section-spacing">
      <motion.div ref={ref} {...revealProps} className="max-content">
        <h2 className="mb-4">Field to table</h2>
        <p className="text-ink/70 mb-12 max-w-prose">
          Every Anans pineapple passes through five careful stages before it reaches you.
        </p>

        <div className="relative grid gap-6 md:grid-cols-5">
          {/* Rail: spans circle-centre to circle-centre (columns 1/20 → 19/20) */}
          <div
            className="hidden md:block pointer-events-none absolute left-[5%] right-[5%] top-[46px]"
            aria-hidden="true"
          >
            <svg width="100%" height="4" viewBox="0 0 100 4" preserveAspectRatio="none">
              <line
                ref={lineRef}
                x1="0"
                y1="2"
                x2="100"
                y2="2"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                pathLength="100"
                stroke="var(--edge)"
              />
            </svg>
          </div>

          {JOURNEY_STEPS.map((step, i) => (
            <GlassCard
              key={step.number}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              className="text-center hover:scale-105 transition-transform duration-300"
            >
              {/* Numbered circle sits on the rail */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-display mx-auto mb-4"
                style={{ background: 'var(--accent)', color: '#2a1d00' }}
                aria-hidden="true"
              >
                {step.number}
              </div>
              <div className="text-3xl mb-2" aria-hidden="true">{step.emoji}</div>
              <h3 className="text-base font-display">{step.title}</h3>
              <p className="text-xs text-ink/70 mt-2">{step.description}</p>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </section>
  )
}