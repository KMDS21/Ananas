import { motion } from 'framer-motion'
import useScrollReveal from '../../hooks/useScrollReveal'
import GlassCard from '../ui/GlassCard'

const STATS = [
  { label: 'Hectares', value: '[TBC]' },
  { label: 'Varieties grown', value: '3' },
  { label: 'Markets served', value: '[TBC]' },
]

export default function StorySection() {
  const { ref, revealProps } = useScrollReveal()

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
              {STATS.map(s => (
                <GlassCard key={s.label} className="text-center">
                  <div className="text-3xl font-display text-sun mb-1">{s.value}</div>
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

