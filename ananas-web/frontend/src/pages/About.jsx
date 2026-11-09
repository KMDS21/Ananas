import useReveal from '../hooks/useReveal'

export default function About() {
  const { ref: refHero, className: classHero } = useReveal()
  const { ref: refSoil, className: classSoil } = useReveal()
  const { ref: refVarieties, className: classVarieties } = useReveal()
  const { ref: refPractices, className: classPractices } = useReveal()

  return (
    <div style={{ paddingTop: 'clamp(100px, 14vh, 140px)', minHeight: '80vh' }}>
      {/* ── Header ────────────────────────────────────── */}
      <section className="container-width section-pad" style={{ paddingTop: 0 }}>
        <div ref={refHero} className={classHero} style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
          <span className="eyebrow" style={{ marginBottom: 16 }}>Our Heritage & Plantation</span>
          <h1 style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)', lineHeight: 1.05, margin: '14px 0 22px' }}>
            Rooted in Sri Lankan Soil, Nurtured for the World
          </h1>
          <p className="hero-lede" style={{ margin: '0 auto', maxWidth: '64ch' }}>
            Anans is the dedicated pineapple agro-brand of Globura Pvt Ltd. We cultivate, harvest, and distribute premium Sri Lankan pineapples backed by sustainable tropical farming standards.
          </p>
        </div>
      </section>

      {/* ── Story & Soil ──────────────────────────────── */}
      <section className="section-pad band-surface">
        <div className={`container-width grid-2 ${classSoil}`} ref={refSoil} style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Tropical Terroir</span>
            <h2 style={{ margin: '16px 0 20px' }}>Where Sun, Rainfall, and Fertile Soil Align</h2>
            <p className="lede" style={{ marginBottom: 16 }}>
              Pineapples (<em>Ananas comosus</em>) thrive under high solar intensity, balanced tropical rainfall, and well-drained acidic soil (pH 4.5–5.5). Sri Lanka’s year-round equatorial climate provides the ideal micro-climatic window for slow, natural brix development without artificial forcing.
            </p>
            <p className="muted" style={{ lineHeight: 1.6 }}>
              On our plantation, every crop cycle spans 14 to 18 months of disciplined agronomy. By adhering to natural maturation curves, our pineapples attain higher natural sugar density, vibrant golden pigmentation, and balanced organic acidity.
            </p>
          </div>
          <div className="card" style={{ padding: clamp('24px', '3vw', '36px'), background: 'var(--card)' }}>
            <h3 style={{ marginBottom: 16, color: 'var(--gold-deep)' }}>Key Agronomic Pillars</h3>
            <ul style={{ display: 'grid', gap: 14, listStyle: 'none', padding: 0 }}>
              <li style={{ display: 'flex', gap: 10 }}>
                <strong style={{ minWidth: 120 }}>Soil Health:</strong>
                <span className="muted">Organic green mulching, balanced mineral feeding, zero chemical ripening forcing.</span>
              </li>
              <li style={{ display: 'flex', gap: 10 }}>
                <strong style={{ minWidth: 120 }}>Water Mgmt:</strong>
                <span className="muted">Precision drip irrigation conserving water and preventing nutrient leaching.</span>
              </li>
              <li style={{ display: 'flex', gap: 10 }}>
                <strong style={{ minWidth: 120 }}>Selective Pick:</strong>
                <span className="muted">100% hand-harvested at optimal Brix sweetness stages (14°–18° Brix).</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Global Varieties Cultivated ───────────────── */}
      <section className="container-width section-pad">
        <div ref={refVarieties} className={classVarieties}>
          <div className="center" style={{ marginBottom: 48 }}>
            <span className="eyebrow">Our Cultivars</span>
            <h2 style={{ margin: '16px auto 0', maxWidth: '24ch' }}>World-Class Varieties Grown With Care</h2>
          </div>

          <div className="grid-3">
            <div className="card">
              <span className="eyebrow" style={{ fontSize: '.75rem', marginBottom: 10 }}>Export Benchmark</span>
              <h3>MD2 (Golden Sweet)</h3>
              <p className="muted" style={{ margin: '12px 0 16px', fontSize: '.95rem' }}>
                The gold standard in global pineapple trade. Exceptionally sweet, uniform golden flesh, low acidity, and remarkable shelf life resilience for sea and air freight.
              </p>
              <div style={{ fontSize: '.85rem', color: 'var(--gold-deep)', fontWeight: 600 }}>
                Brix: 15°–18° • Low Acid • Extended Shelf Life
              </div>
            </div>

            <div className="card">
              <span className="eyebrow" style={{ fontSize: '.75rem', marginBottom: 10 }}>Island Heritage</span>
              <h3>Mauritius (Queen Type)</h3>
              <p className="muted" style={{ margin: '12px 0 16px', fontSize: '.95rem' }}>
                Renowned for intense floral aroma, crisp firm texture, and bright, refreshing sweetness. Highly sought after by luxury island resorts and domestic retail buyers.
              </p>
              <div style={{ fontSize: '.85rem', color: 'var(--gold-deep)', fontWeight: 600 }}>
                Fragrant • Crisp Firm Flesh • Island Favourite
              </div>
            </div>

            <div className="card">
              <span className="eyebrow" style={{ fontSize: '.75rem', marginBottom: 10 }}>High Yield & Juice</span>
              <h3>Kew (Smooth Cayenne)</h3>
              <p className="muted" style={{ margin: '12px 0 16px', fontSize: '.95rem' }}>
                Substantial fruit mass with rich juice yield and balanced tangy notes. The top choice for industrial juice extractors, artisanal jams, and dehydrated rings.
              </p>
              <div style={{ fontSize: '.85rem', color: 'var(--gold-deep)', fontWeight: 600 }}>
                Succulent • Tangy Sweetness • Ideal For Processing
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ethical Farming & Transparency ────────────── */}
      <section className="section-pad band-surface">
        <div className={`container-width grid-2 ${classPractices}`} ref={refPractices} style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Community & Land Stewardship</span>
            <h2 style={{ margin: '16px 0 20px' }}>Empowering Local Harvesters, Protecting Soil Viability</h2>
            <p className="lede">
              True agricultural excellence begins with the hands in the field. Globura Pvt Ltd guarantees ethical wage structures, safe protective equipment, and transparent field traceability for every crate shipped.
            </p>
          </div>
          <div style={{ display: 'grid', gap: 20 }}>
            <div className="card">
              <h4>Direct Traceability</h4>
              <p className="small muted" style={{ marginTop: 6 }}>
                Every consignment links back to harvest block identifiers, grading records, and harvest dates.
              </p>
            </div>
            <div className="card">
              <h4>Zero Forced Ripening</h4>
              <p className="small muted" style={{ marginTop: 6 }}>
                We reject ethephon/calcium carbide ripening chemicals. Our sweetness is created by equatorial sunshine alone.
              </p>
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

