import { useEffect, useState } from 'react'
import { TESTIMONIALS } from '../../content/site'
import useReveal from '../../hooks/useReveal'

/* Quote slider: crossfading slides with arrows and dots. Auto-advances every
   6 s unless paused (pointer over it), the tab is hidden, or the visitor
   prefers reduced motion — then it becomes fully manual. */
export default function TestimonialsSection() {
  const { ref, className } = useReveal()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = TESTIMONIALS.length

  const go = (next) => setIndex(((next % count) + count) % count)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || paused || document.visibilityState === 'hidden') return undefined

    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 6000)
    return () => window.clearInterval(id)
  }, [paused, count])

  return (
    <section className="section-pad band-surface">
      <div
        className={`container-width ${className}`}
        ref={ref}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <p className="eyebrow">Testimonials</p>
        <h2 style={{ margin: '16px 0 36px' }}>What buyers tell us</h2>

        <div className="quote-track">
          {TESTIMONIALS.map((item, i) => (
            <figure
              key={item.cite}
              className={`quote ${i === index ? 'is-active' : ''}`}
              aria-hidden={i !== index}
            >
              <blockquote>“{item.quote}”</blockquote>
              <figcaption className="cite">{item.cite}</figcaption>
            </figure>
          ))}
        </div>

        <div className="dots">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.cite}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>

        <div className="slider-arrows">
          <button
            type="button"
            className="arrow-btn"
            aria-label="Previous testimonial"
            onClick={() => go(index - 1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="mx-auto">
              <path d="M15.5 4.5 8 12l7.5 7.5-1.8 1.8L4.4 12l9.3-9.3z" />
            </svg>
          </button>
          <button
            type="button"
            className="arrow-btn"
            aria-label="Next testimonial"
            onClick={() => go(index + 1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="mx-auto">
              <path d="M8.5 19.5 16 12 8.5 4.5l1.8-1.8 9.3 9.3-9.3 9.3z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}