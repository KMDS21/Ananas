import { SERVICES } from '../../content/site'
import useReveal from '../../hooks/useReveal'

/* Relabour figure grid: numbered tiles where the visual tint rises from the
   bottom on hover (desktop). Under reduced motion the tint simply sits shown. */
export default function ServicesSection() {
  const { ref, className } = useReveal()

  return (
    <section id="services" className="section-pad services-section">
      <video
        className="services-video-bg"
        src="/Yellow%20Background.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className="services-overlay" aria-hidden="true" />

      <div className="container-width services-content">
        <div ref={ref} className={className}>
          <div className="grid-4">
            {SERVICES.map((service) => (
              <article key={service.idx} className="services-dark-glass-card">
                <span className="about-cultivar-tag services-card-tag">{service.idx}</span>
                <h3 className="services-card-title">{service.title}</h3>
                <p className="services-card-copy">{service.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}