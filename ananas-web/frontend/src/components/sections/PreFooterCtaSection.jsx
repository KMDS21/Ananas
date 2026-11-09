import { Link } from 'react-router-dom'
import useReveal from '../../hooks/useReveal'

export default function PreFooterCtaSection() {
  const { ref, className } = useReveal()

  return (
    <section className="prefooter-section">
      <div className={`container-width ${className}`} ref={ref}>
        <div className="prefooter-banner">
          <div>
            <span className="eyebrow" style={{ marginBottom: 10, display: 'inline-block' }}>
              Commercial Supply &amp; Exports
            </span>
            <h2>Ready for fresh harvest pineapples?</h2>
            <p>
              Direct wholesale and export orders delivered fresh from our Sri Lankan plantation.
            </p>
          </div>
          <Link to="/contact" className="btn btn-gold" style={{ flexShrink: 0 }}>
            Request Commercial Quote →
          </Link>
        </div>
      </div>
    </section>
  )
}

