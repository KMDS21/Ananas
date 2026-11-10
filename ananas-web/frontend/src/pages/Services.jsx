import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'

export default function Services() {
  const { ref: refHero, className: classHero } = useReveal()
  const { ref: refSplit, className: classSplit } = useReveal()
  const { ref: refProcess, className: classProcess } = useReveal()

  return (
    <div style={{ paddingTop: 'clamp(100px, 14vh, 140px)', minHeight: '80vh' }}>
      {/* ── Services Header ─────────────────────────── */}
      <section className="container-width section-pad" style={{ paddingTop: 0 }}>
        <div ref={refHero} className={`${classHero} services-hero-card`}>
          <h1 style={{ fontSize: 'clamp(2.4rem, 4.8vw, 3.8rem)', lineHeight: 1.1, margin: '0 0 18px' }}>
            From Field Harvesting to Direct Supply Chains
          </h1>
          <p className="hero-lede" style={{ margin: '0 auto', maxWidth: '64ch' }}>
            Tailored supply contracts for commercial supermarket chains, hospitality resort kitchens, food processors, and international importers.
          </p>
        </div>
      </section>

      {/* ── Alternating 50/50 Split Showcase (Matching Reference Screenshot) ── */}
      <section className={`services-split-section ${classSplit}`} ref={refSplit}>
        {/* Row 1: Text Left, Image Right */}
        <div className="services-split-row">
          <div className="services-split-text">
            <h2 className="services-split-title">Fresh Table &amp; Export Pineapples</h2>
            <p className="services-split-body">
              Ananas fresh table pineapples are hand-harvested exclusively at peak equatorial solar maturity from our Giriulla estate blocks. The balanced microclimate, acidic soil (pH 4.5–5.5), and disciplined 14–18 month cultivation curve result in pineapples of exceptional natural brix sweetness, vibrant golden core pigmentation, and ultra-low acidity.
            </p>
            <p className="services-split-body">
              Field-picked MD2 Golden Sweet and Ceylon Mauritius fruits are calibrated into uniform weight calibers (1.2 kg – 2.0 kg) and Color Break Index 2–4. Every batch undergoes brix refractometer testing, sanitization, and rapid 4-hour pre-cooling to 8°C–10°C to halt respiration and lock in orchard freshness.
            </p>
            <p className="services-split-body">
              Packed in heavy-duty single-layer telescopic export cartons with internal dividers, our fresh table pineapples are shipped under continuous temperature logging to international supermarket chains across the GCC, Europe, and Asia.
            </p>
            <div className="services-split-action">
              <Link to="/contact" className="services-split-btn">
                Fresh Export
              </Link>
            </div>
          </div>
          <div className="services-split-image-col">
            <img
              src="/images/C1.jpg"
              alt="Fresh Pineapples Harvest"
              className="services-split-img"
              loading="lazy"
            />
          </div>
        </div>

        {/* Row 2: Image Left, Text Right (Reversed) */}
        <div className="services-split-row is-reversed">
          <div className="services-split-image-col">
            <img
              src="/images/B2.jpg"
              alt="Hotel and Foodservice Bulk Pineapples"
              className="services-split-img"
              loading="lazy"
            />
          </div>
          <div className="services-split-text">
            <h2 className="services-split-title">Hotel &amp; Foodservice Bulk Supply</h2>
            <p className="services-split-body">
              For luxury island resort kitchens, hotel chains, and culinary providers across Sri Lanka and the Maldives, Ananas provides certified wholesale standing orders engineered for culinary consistency and prompt morning delivery.
            </p>
            <p className="services-split-body">
              Our Grade B foodservice pineapples are harvested at peak aroma maturity and transported in food-grade ventilated returnable crates (20 kg capacity). Resort chefs benefit from uniform natural sweetness (14°–18° Brix), vibrant yellow flesh, and immediate kitchen usability without storage decay.
            </p>
            <p className="services-split-body">
              Dispatched through temperature-monitored refrigerated transport directly from our Giriulla packing station, ensuring zero thermal shock from our fields to resort cold rooms.
            </p>
            <div className="services-split-action">
              <Link to="/contact" className="services-split-btn">
                Hospitality Bulk
              </Link>
            </div>
          </div>
        </div>

        {/* Row 3: Text Left, Image Right (Using /images/P1.jpg) */}
        <div className="services-split-row">
          <div className="services-split-text">
            <h2 className="services-split-title">Industrial Processing &amp; Extraction</h2>
            <p className="services-split-body">
              Ananas delivers commercial processing-grade pineapples for industrial beverage bottlers, aseptic fruit puree extractors, canning factories, and solar dehydration producers worldwide.
            </p>
            <p className="services-split-body">
              Our processing fruit guarantees a high juice recovery yield exceeding 78%, verified brix density of 14°+ brix, and authentic equatorial tropical tang. Crownless or whole fruit consignments are sanitized and graded to meet rigorous food-safety microbiological benchmarks.
            </p>
            <p className="services-split-body">
              Supplied in bulk palletized wooden bins and industrial heavy-duty mesh containers with transparent long-term contract farming price stability for industrial manufacturers.
            </p>
            <div className="services-split-action">
              <Link to="/contact" className="services-split-btn">
                Industrial Volume
              </Link>
            </div>
          </div>
          <div className="services-split-image-col">
            <img
              src="/images/P1.jpg"
              alt="Industrial Processing Pineapple Consignment"
              className="services-split-img"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── Journey From Harvest to Delivery ─────────── */}
      <section className="section-pad band-surface" ref={refProcess}>
        <div className={`container-width ${classProcess}`}>
          <div className="center" style={{ marginBottom: 40 }}>
            <h2 className="logistics-section-title">
              Preserving Ripeness From{' '}
              <span className="logistics-title-accent">Plantation To Port</span>
            </h2>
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

