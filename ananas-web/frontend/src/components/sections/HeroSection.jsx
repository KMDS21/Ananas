import { motion } from 'framer-motion'
import useReducedMotion from '../../hooks/useReducedMotion'
import AnimatedPineapple from '../hero/AnimatedPineapple'
import Button from '../ui/Button'

/* One orchestrated load moment: text rises in sequence, pineapple springs in.
   Children inherit from the container (stagger), so delays live in one place. */
const container = {
  hidden: {},
  show: { transition: { delayChildren: 0.15, staggerChildren: 0.15 } },
}
const rise = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}
const fruit = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 110, damping: 14, delay: 0.2 },
  },
}

export default function HeroSection() {
  const reduced = useReducedMotion()
  // Reduced motion: hand back empty objects — plain markup, fully visible, still.
  const containerProps = reduced ? {} : { variants: container, initial: 'hidden', animate: 'show' }
  const item = (variants) => (reduced ? {} : { variants })

  return (
    <section id="home" className="min-h-screen flex items-center section-spacing">
      <motion.div
        className="max-content w-full grid md:grid-cols-2 gap-12 items-center"
        {...containerProps}
      >
        {/* Text side */}
        <div className="space-y-8">
          <motion.h1 className="brand" {...item(rise)}>
            Anans
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-ink/90 font-medium leading-snug"
            {...item(rise)}
          >
            Sri Lankan pineapples, grown slow and picked sweet.
          </motion.p>
          <motion.p className="text-ink/70 max-w-prose" {...item(rise)}>
            Anans is the pineapple brand of Globura Pvt Ltd. We grow our fruit on our own
            plantation and deliver it fresh, graded and ready to enjoy.
          </motion.p>
          <motion.div className="flex flex-wrap gap-4" {...item(rise)}>
            <Button href="/#varieties">Meet the pineapples</Button>
            <Button href="/#contact" variant="ghost">Order in bulk</Button>
          </motion.div>
        </div>

        {/* Pineapple side */}
        <motion.div className="flex justify-center md:justify-end" {...item(fruit)}>
          <AnimatedPineapple />
        </motion.div>
      </motion.div>
    </section>
  )
}