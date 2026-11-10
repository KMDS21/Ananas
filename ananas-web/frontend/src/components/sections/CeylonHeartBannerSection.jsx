import { Link } from 'react-router-dom'
import useReveal from '../../hooks/useReveal'

export default function CeylonHeartBannerSection() {
  const { ref, className } = useReveal()

  return (
    <section className="ceylon-banner-section">
      <div className="ceylon-banner-overlay" />
      <div className={`container-width ceylon-banner-content ${className}`} ref={ref}>
        {/* White Outlined Center Card */}
        <div className="ceylon-banner-card">
          <h2 className="ceylon-banner-heading">
            Naturally Grown With a hint of Ceylon at heart
          </h2>
          <p className="ceylon-banner-prose">
            Ananas consists of a remarkable team, spread across the island’s Giriulla pineapple belt. Generations of trust and industry expertise have elevated us to the international standards of fresh MD2, Mauritius, and Kew pineapple cultivation. We value their strength, knowledge, and efforts in bringing the finest tropical harvest to your table.
          </p>
          <div className="ceylon-banner-action">
            <Link to="/services" className="ceylon-banner-btn">
              See All Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

