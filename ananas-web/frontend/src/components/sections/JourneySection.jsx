import { motion } from 'framer-motion'
import useScrollReveal from '../../hooks/useScrollReveal'
import GlassCard from '../ui/GlassCard'
import { JOURNEY_STEPS } from '../../content/journey'

export default function JourneySection() {
  const { ref, revealProps } = useScrollReveal()

  return (
    <section id="journey" className="section-spacing">
      <motion.div ref={ref} {...revealProps} className="max-content">
        <h2 className="mb-4">Field to table</h2>
        <p className="text-ink/70 mb-12 max-w-prose">
          Every Anans pineapple passes through five careful stages before it reaches you.
        </p>

        <div className="grid md:grid-cols-5 gap-6">
          {JOURNEY_STEPS.map(step => (
            <GlassCard key={step.number} className="text-center hover:scale-105 transition-transform duration-300">
              {/* Numbered circle */}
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

