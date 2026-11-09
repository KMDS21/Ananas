import { Link } from 'react-router-dom'
import { FOOTER_LINKS } from '../../content/site'

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container-width">
        {/* 3-Column main footer grid */}
        <div className="footer-grid">
          <div>
            <div className="footer-brand-title">
              <span style={{ color: 'var(--gold)' }}>🍍</span> Anans
            </div>
            <p className="footer-tagline">
              The flagship pineapple brand of Globura Pvt Ltd. Grown slow under tropical Sri Lankan sunshine, harvested ripe, and supplied direct.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="footer-col-header">Navigation</p>
            <div style={{ display: 'grid', gap: 10 }}>
              {FOOTER_LINKS.map(([href, label]) => (
                <Link key={href} to={href}>
                  {label}
                </Link>
              ))}
            </div>
          </nav>

          <div>
            <p className="footer-col-header">Plantation Office</p>
            <div className="footer-contact-item">
              <span className="label">Headquarters</span>
              <span className="value">Globura Plantation, Sri Lanka</span>
            </div>
            <div className="footer-contact-item">
              <span className="label">Commercial Hotline</span>
              <span className="value">+94 (0) 11 234 5678</span>
            </div>
            <div className="footer-contact-item">
              <span className="label">Email Enquiries</span>
              <span className="value">info@globura.lk</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="footer-line">
          <span>
            © 2026{' '}
            <a
              href="https://www.cyrusit.net/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cyrus Information Technologies (Pvt) Ltd
            </a>
            . All rights reserved.
          </span>
          <span>Anans by Globura Pvt Ltd — Sri Lanka</span>
        </div>
      </div>
    </footer>
  )
}
