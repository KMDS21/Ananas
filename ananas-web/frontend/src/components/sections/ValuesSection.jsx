import { motion } from 'framer-motion'
import useScrollReveal from '../../hooks/useScrollReveal'
import GlassCard from '../ui/GlassCard'
import { VALUES } from '../../content/values'

export default function ValuesSection() {
  const { ref, revealProps } = useScrollReveal()

  return (
    <section id="values" className="section-spacing">
      <motion.div ref={ref} {...revealProps} className="max-content">
        <h2 className="mb-12">What we believe in</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {VALUES.map(v => (
            <GlassCard
              key={v.title}
              className="hover:scale-105 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-4xl mb-3" aria-hidden="true">{v.icon}</div>
              <h3 className="text-lg font-display text-sun mb-1">{v.title}</h3>
              <p className="text-sm text-ink/70">{v.line}</p>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

