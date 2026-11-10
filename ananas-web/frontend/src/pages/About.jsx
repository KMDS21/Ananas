import { Link } from 'react-router-dom'
import { Sprout, ThermometerSnowflake, Truck } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import AgronomicPillarsTimeline from '../components/sections/AgronomicPillarsTimeline'

export default function About() {
  const { ref: refHero, className: classHero } = useReveal()
  const { ref: refSoil, className: classSoil } = useReveal()
  const { ref: refVarieties, className: classVarieties } = useReveal()
  const { ref: refPractices, className: classPractices } = useReveal()

  return (
    <div className="about-page">
      {/* ── Header with Cover Background (/images/C1.jpg) ── */}
      <section className="about-hero-section">
        <div className="about-hero-overlay" />
        <div className={`container-width about-hero-content ${classHero}`} ref={refHero}>
          <div className="about-hero-inner">
            <h1 className="about-hero-title">
              Rooted in Sri Lankan Soil, Nurtured for the World
            </h1>
            <p className="about-hero-lede">
              Ananas is the dedicated pineapple agro-brand of Globura Pvt Ltd. We cultivate, harvest, and distribute premium Sri Lankan pineapples backed by sustainable tropical farming standards.
            </p>
          </div>
        </div>
      </section>

      {/* ── Story & Soil ──────────────────────────────── */}
      <section className="section-pad band-surface">
        <div className={`container-width grid-2 ${classSoil}`} ref={refSoil} style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Tropical Terroir</span>
            <h2 style={{ margin: '16px 0 20px' }}>Where Sun, Rainfall, and Fertile Soil Align</h2>
            <p style={{ marginBottom: 16, fontSize: '1rem', lineHeight: 1.65, color: 'var(--ink-70)', textAlign: 'justify' }}>
              Pineapples (<em>Ananas comosus</em>) thrive under high solar intensity, balanced tropical rainfall, and well-drained acidic soil (pH 4.5–5.5). Sri Lanka’s year-round equatorial climate provides the ideal micro-climatic window for slow, natural brix development without artificial forcing.
            </p>
            <p style={{ fontSize: '1rem', lineHeight: 1.65, color: 'var(--ink-70)', textAlign: 'justify' }}>
              On our plantation, every crop cycle spans 14 to 18 months of disciplined agronomy. By adhering to natural maturation curves, our pineapples attain higher natural sugar density, vibrant golden pigmentation, and balanced organic acidity.
            </p>
          </div>
          <div>
            <AgronomicPillarsTimeline />
          </div>
        </div>
      </section>

      {/* ── Global Varieties Cultivated (Static Parallax Image Banner) ───────────────── */}
      <section className="about-cultivars-static-section">
        <div className="about-cultivars-overlay" />
        <div className={`container-width about-cultivars-content ${classVarieties}`} ref={refVarieties}>
          <div className="about-cultivars-inner">
            <h2 className="about-cultivars-heading">
              World-Class Varieties With a hint of Ceylon at heart
            </h2>
            <p className="about-cultivars-prose">
              Ananas cultivates Sri Lanka’s finest commercial cultivars across the Giriulla pineapple belt. Generations of trust and agronomic expertise have elevated our MD2 Golden Sweet, Ceylon Mauritius, and Giant Kew pineapples to global export benchmarks. We value the purity, natural brix sweetness, and ethical harvest that bring the finest tropical fruit to tables worldwide.
            </p>

            {/* 3 Cultivars Glass Cards */}
            <div className="about-cultivars-grid">
              <div className="about-cultivar-glass-card">
                <span className="about-cultivar-tag">Export Benchmark</span>
                <h3>MD2 (Golden Sweet)</h3>
                <p>
                  Exceptionally sweet, uniform golden flesh, ultra-low acidity, and extended reefer shelf life for global freight.
                </p>
              </div>

              <div className="about-cultivar-glass-card">
                <span className="about-cultivar-tag">Island Heritage</span>
                <h3>Mauritius (Queen Type)</h3>
                <p>
                  Renowned for intense floral aroma, crisp crunchy texture, and bright, refreshing sweetness loved across resort kitchens.
                </p>
              </div>

              <div className="about-cultivar-glass-card">
                <span className="about-cultivar-tag">Juice &amp; Processing</span>
                <h3>Kew (Smooth Cayenne)</h3>
                <p>
                  Substantial fruit mass with high juice yield over 78% and balanced sharp tang. Ideal for beverage bottling and glazes.
                </p>
              </div>
            </div>

            <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center' }}>
              <Link to="/contact" className="ceylon-banner-btn ceylon-btn-bordered" style={{ padding: '14px 38px', fontSize: '1rem' }}>
                Contact Our Sales Specialists
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Community & Land Stewardship (Professional ESG Showcase) ────────────── */}
      <section className="section-pad band-surface stewardship-section">
        <div className={`container-width ${classPractices}`} ref={refPractices}>
          <div className="stewardship-header">
            <h2 className="stewardship-title">
              Empowering Local Harvesters,{' '}
              <span className="stewardship-title-accent">Safeguarding Equatorial Soils</span>
            </h2>
            <p className="stewardship-lede">
              True agricultural excellence begins with the hands in our fields and the health of our soil. Globura Agro Estates operates under strict ethical labor standards, closed-loop organic recycling, and full consignment traceability from field to port.
            </p>
          </div>

          <div className="stewardship-grid-4">
            <div className="stewardship-card">
              <h3>Fair-Wage Harvester Welfare</h3>
              <p>
                Living wage premiums, certified protective gear, and agronomy training for our Giriulla estate families.
              </p>
            </div>

            <div className="stewardship-card">
              <h3>Natural Solar Maturation</h3>
              <p>
                Zero chemical forcing or calcium carbide. Every fruit matures naturally over 14–18 months under equatorial sun.
              </p>
            </div>

            <div className="stewardship-card">
              <h3>Closed-Loop Biomass Recycling</h3>
              <p>
                Harvest crowns are mulched back into topsoil to retain organic moisture, paired with precision drip irrigation.
              </p>
            </div>

            <div className="stewardship-card">
              <h3>End-to-End Field Traceability</h3>
              <p>
                Every export carton is digitally mapped to harvest block logs, refractometer brix readings, and cold-chain timestamps.
              </p>
            </div>
          </div>

          {/* Trust & Compliance Proof Bar */}
          <div className="stewardship-trust-bar">
            <div className="stewardship-trust-item">
              <Sprout size={18} className="text-leaf" />
              <span>100% Hand-Harvested at Peak Maturity</span>
            </div>
            <div className="stewardship-trust-item">
              <ThermometerSnowflake size={18} className="text-leaf" />
              <span>4-Hour Rapid Pre-Cooling to 8°C</span>
            </div>
            <div className="stewardship-trust-item">
              <Truck size={18} className="text-leaf" />
              <span>68 km Direct Transit to Colombo Port</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function clamp(min, pref, max) {
  return `clamp(${min}, ${pref}, ${max})`
}
