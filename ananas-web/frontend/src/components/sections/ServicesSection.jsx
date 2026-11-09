import { SERVICES } from '../../content/site'
import useReveal from '../../hooks/useReveal'

/* Relabour figure grid: numbered tiles where the visual tint rises from the
   bottom on hover (desktop). Under reduced motion the tint simply sits shown. */
export default function ServicesSection() {
  const { ref, className } = useReveal()

  return (
    <section id="services" className="section-pad band-surface">
      <div className="container-width">
        <div ref={ref} className={className}>
          <p className="eyebrow">Our Services</p>
          <h2 style={{ margin: '16px 0 40px' }}>From our fields to your shelves</h2>

          <div className="grid-4">
            {SERVICES.map((service) => (
              <article key={service.idx} className="tile">
                <span className="idx">{service.idx}</span>
                <h3>{service.title}</h3>
                <p className="tile-copy">{service.copy}</p>
                <div className={`tile-visual ${service.tint}`} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}