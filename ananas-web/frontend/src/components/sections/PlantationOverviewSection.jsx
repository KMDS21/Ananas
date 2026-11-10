import useReveal from '../../hooks/useReveal'

export default function PlantationOverviewSection() {
  const { ref, className } = useReveal()

  return (
    <section className="plantation-overview-section">
      <div className={`plantation-overview-container ${className}`} ref={ref}>
        {/* Subtle Organic Botanical Side Decors */}
        <div className="plantation-flank-decor flank-left" aria-hidden="true" />
        <div className="plantation-flank-decor flank-right" aria-hidden="true" />

        <div className="plantation-inner-content">
          {/* Main Heritage Heading */}
          <div className="plantation-header-block">
            <h2 className="plantation-title">
              <span className="plantation-title-dark">Ananas by Globura.</span>
              <span className="plantation-title-green">
                The Leading Innovator in the Plantation Industry.
              </span>
            </h2>
          </div>

          {/* Three Refined Paragraphs */}
          <div className="plantation-body-prose">
            <p>
              A strategic agricultural synergy of Sri Lanka’s leading regional growers, Ananas by Globura brings together prime plantation acreage across the Giriulla pineapple belt managed under sustainable equatorial agriculture practices.
            </p>
            <p>
              We strive to maximise Sri Lanka’s natural terroir, mineral-rich soils, and equatorial sunshine in producing the world’s finest, naturally sweetened MD2, Ceylon Mauritius, and Kew pineapples.
            </p>
            <p>
              Our innovative plantation management strategies ensure high yield, precision digital brix certification, and rapid 4-hour packhouse pre-cooling while respecting the delicate harmony of nature that exists in our estates and surrounding communities.
            </p>
          </div>

          {/* Key Metrics Row (Clean numbers and labels without icons) */}
          <div className="plantation-metrics-row">
            <div className="plantation-metric-item">
              <span className="plantation-metric-val">50.00+</span>
              <span className="plantation-metric-lbl">Of Total Orchard Extent</span>
            </div>

            <div className="plantation-metric-item">
              <span className="plantation-metric-val">18.5° Brix</span>
              <span className="plantation-metric-lbl">Peak Natural Sugar Certification</span>
            </div>

            <div className="plantation-metric-item">
              <span className="plantation-metric-val">07</span>
              <span className="plantation-metric-lbl">Active Harvest Blocks in Rotation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
