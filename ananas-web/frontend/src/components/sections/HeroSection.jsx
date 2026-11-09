import AnimatedPineapple from '../hero/AnimatedPineapple'
import Button from '../ui/Button'

export default function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center section-spacing">
      <div className="max-content w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Text side */}
        <div className="space-y-8">
          <h1 className="brand">Anans</h1>
          <p className="text-xl md:text-2xl text-ink/90 font-medium leading-snug">
            Sri Lankan pineapples, grown slow and picked sweet.
          </p>
          <p className="text-ink/70 max-w-prose">
            Anans is the pineapple brand of Globura Pvt Ltd. We grow our fruit on our own
            plantation and deliver it fresh, graded and ready to enjoy.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/#varieties">Meet the pineapples</Button>
            <Button href="/#contact" variant="ghost">Order in bulk</Button>
          </div>
        </div>

        {/* Pineapple side */}
        <div className="flex justify-center md:justify-end">
          <AnimatedPineapple />
        </div>
      </div>
    </section>
  )
}

