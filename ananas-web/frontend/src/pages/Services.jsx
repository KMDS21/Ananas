import useReveal from '../hooks/useReveal'
import { SERVICES } from '../content/site'

export default function Services() {
  const { ref: refHero, className: classHero } = useReveal()
  const { ref: refSupply, className: classSupply } = useReveal()
  const { ref: refProcess, className: classProcess } = useReveal()

  return (
    <div style={{ paddingTop: 'clamp(100px, 14vh, 140px)', minHeight: '80vh' }}>
      {/* ── Services Header ─────────────────────────── */}
      <section className="container-width section-pad" style={{ paddingTop: 0 }}>
        <div ref={refHero} className={classHero} style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
          <span className="eyebrow" style={{ marginBottom: 16 }}>Enterprise & Wholesale Solutions</span>
          <h1 style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)', lineHeight: 1.05, margin: '14px 0 22px' }}>
            From Field Harvesting to Direct Supply Chains
          </h1>
          <p className="hero-lede" style={{ margin: '0 auto', maxWidth: '64ch' }}>
            Tailored supply contracts for commercial supermarket chains, hospitality resort kitchens, food processors, and international importers.
          </p>
        </div>
      </section>

      {/* ── 4 Key Core Services Grid ────────────────── */}
      <section className="section-pad services-section">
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
          <div className="grid-4">
            {SERVICES.map((s) => (
              <article key={s.idx} className="tile">
                <span className="idx">{s.idx}</span>
                <h3>{s.title}</h3>
                <p className="tile-copy">{s.copy}</p>
                <div className={`tile-visual ${s.tint}`} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Supply Specifications & Commercial Grades ─ */}
      <section className="container-width section-pad" ref={refSupply}>
        <div className={classSupply}>
          <div className="center" style={{ marginBottom: 44 }}>
            <span className="eyebrow">Grading & Packing Standards</span>
            <h2 style={{ margin: '16px auto 0', maxWidth: '24ch' }}>
              Standardized International Quality Control
            </h2>
          </div>

          <div className="grid-3">
            <div className="card">
              <span className="eyebrow" style={{ fontSize: '.75rem', marginBottom: 10 }}>Grade A • Premium Selection</span>
              <h3>Fresh Table Export</h3>
              <p className="muted" style={{ margin: '12px 0 16px', fontSize: '.95rem' }}>
                Uniform weight classes (1.2kg – 2.0kg), intact fresh crowns, minimal eye defects, and consistent yellow coloration (Color Break Index 2–4).
              </p>
              <ul style={{ paddingLeft: 18, color: 'var(--ink-70)', fontSize: '.9rem', display: 'grid', gap: 6 }}>
                <li>Telescopic export cartons (11kg / 12kg nets)</li>
                <li>Single-layer horizontal or vertical dividers</li>
                <li>Full precooling to 8°C–10°C prior to loading</li>
              </ul>
            </div>

            <div className="card">
              <span className="eyebrow" style={{ fontSize: '.75rem', marginBottom: 10 }}>Grade B • Foodservice & Hospitality</span>
              <h3>Bulk Hotel & Supermarket</h3>
              <p className="muted" style={{ margin: '12px 0 16px', fontSize: '.95rem' }}>
                Delivered in reusable ventilated agricultural crates for immediate shelf stocking or culinary preparation. High sugar density and robust aroma.
              </p>
              <ul style={{ paddingLeft: 18, color: 'var(--ink-70)', fontSize: '.9rem', display: 'grid', gap: 6 }}>
                <li>Ventilated plastic returnable crates (20kg capacity)</li>
                <li>Daily and weekly standing schedule deliveries</li>
                <li>Direct temperature-monitored refrigerated transit</li>
              </ul>
            </div>

            <div className="card">
              <span className="eyebrow" style={{ fontSize: '.75rem', marginBottom: 10 }}>Industrial • Processing Raw Material</span>
              <h3>Juice, Dehydration & Pulp</h3>
              <p className="muted" style={{ margin: '12px 0 16px', fontSize: '.95rem' }}>
                Crownless or whole fruit ready for commercial peeling, dicing, and juice extraction. High recovery yield and authentic tropical brix.
              </p>
              <ul style={{ paddingLeft: 18, color: 'var(--ink-70)', fontSize: '.9rem', display: 'grid', gap: 6 }}>
                <li>Bulk wooden bin boxes or palletized mesh containers</li>
                <li>Target brix 14°+ guaranteed</li>
                <li>Contract farming pricing for steady industrial volume</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Journey From Harvest to Delivery ─────────── */}
      <section className="section-pad band-surface" ref={refProcess}>
        <div className={`container-width ${classProcess}`}>
          <div className="center" style={{ marginBottom: 40 }}>
            <span className="eyebrow">Cold Chain Logistics</span>
            <h2 style={{ margin: '16px auto 0', maxWidth: '24ch' }}>Preserving Ripeness From Plantation To Port</h2>
          </div>

          <div className="grid-4">
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold-deep)', marginBottom: 8 }}>01</div>
              <h4>Dawn Harvest</h4>
              <p className="small muted" style={{ marginTop: 6 }}>
                Harvested in the cool morning hours to maintain fruit moisture and avoid sun stress.
              </p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold-deep)', marginBottom: 8 }}>02</div>
              <h4>Brix & Size Sort</h4>
              <p className="small muted" style={{ marginTop: 6 }}>
                Refractometer sugar testing, size calibration, and fungicide-free sanitization bath.
              </p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold-deep)', marginBottom: 8 }}>03</div>
              <h4>Rapid Pre-Cooling</h4>
              <p className="small muted" style={{ marginTop: 6 }}>
                Core temperature brought down to 8°C–10°C to slow respiration and lock in freshness.
              </p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold-deep)', marginBottom: 8 }}>04</div>
              <h4>Direct Dispatch</h4>
              <p className="small muted" style={{ marginTop: 6 }}>
                Reefer container routing direct to Colombo port or local delivery fleet within 24h.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

