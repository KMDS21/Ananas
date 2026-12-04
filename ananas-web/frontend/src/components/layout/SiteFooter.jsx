import { Link } from 'react-router-dom'
import { PhoneCall, Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { FOOTER_LINKS } from '../../content/site'
import { SnowToggle } from '../ChristmasSnow'

export default function SiteFooter() {
  const handleTopClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }

  return (
    <footer className="footer">
      {/* ── Top Ambient Glow Backdrop ── */}
      <div className="footer-ambient-glow" aria-hidden="true" />

      <div className="container-width footer-inner">
        {/* ── 4-Column Main Grid ── */}
        <div className="footer-main-grid">
          {/* Col 1: Brand & Craft */}
          <div className="footer-col-brand">
            <div className="footer-brand-header">
              <span className="footer-brand-wordmark">Ananas</span>
            </div>
            <p className="footer-tagline">
              The dedicated pineapple brand of Globura Pvt Ltd. Grown slow under equatorial sunshine, hand-harvested at optimal brix, and supplied direct to global supermarket and hospitality supply chains.
            </p>
            <div className="footer-social-links">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Follow Ananas on Facebook"
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Connect with Globura on LinkedIn"
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <nav className="footer-col-nav" aria-label="Footer navigation">
            <h4 className="footer-col-title">Navigation</h4>
            <div className="footer-nav-list">
              {FOOTER_LINKS.map(([href, label]) => (
                <Link
                  key={href}
                  to={href}
                  className="footer-nav-link"
                  onClick={handleTopClick}
                >
                  <span>{label}</span>
                  <ArrowUpRight size={14} className="footer-nav-arrow" />
                </Link>
              ))}
            </div>
          </nav>

          {/* Col 3: Plantation Office & Direct Contacts */}
          <div className="footer-col-contacts">
            <h4 className="footer-col-title">Plantation Office</h4>
            
            <div className="footer-contact-row">
              <div className="footer-contact-icon-wrap">
                <MapPin size={16} />
              </div>
              <div className="footer-contact-text">
                <span className="footer-contact-label">Estate &amp; Facility</span>
                <span className="footer-contact-val">Globura Plantation, Giriulla Belt, Sri Lanka</span>
              </div>
            </div>

            <div className="footer-contact-row">
              <div className="footer-contact-icon-wrap">
                <PhoneCall size={16} />
              </div>
              <div className="footer-contact-text">
                <span className="footer-contact-label">Commercial Hotline</span>
                <a href="tel:+94112345678" className="footer-contact-val-link">
                  +94 (0) 11 234 5678
                </a>
              </div>
            </div>

            <div className="footer-contact-row">
              <div className="footer-contact-icon-wrap">
                <Mail size={16} />
              </div>
              <div className="footer-contact-text">
                <span className="footer-contact-label">Export Enquiries</span>
                <a href="mailto:info@globura.lk" className="footer-contact-val-link">
                  info@globura.lk
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: Wholesale Quick Action Box */}
          <div className="footer-col-action">
            <div className="footer-glass-action-card">
              <h5 className="footer-action-title">Commercial Supply</h5>
              <p className="footer-action-copy">
                Lock in seasonal harvest allocations, air or sea reefer containers, and customized fruit calibers.
              </p>
              <Link
                to="/contact"
                className="btn btn-gold footer-action-btn"
                onClick={handleTopClick}
              >
                Inquire Wholesale →
              </Link>
            </div>
          </div>
        </div>

        {/* ── Bottom Copyright Bar ── */}
        <div className="footer-bottom-bar">
          <div className="footer-copy-left">
            © 2026{' '}
            <a
              href="https://www.cyrusit.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-attribution-link"
            >
              Cyrus Information Technologies (Pvt) Ltd
            </a>
            . All rights reserved.
          </div>
          <div className="footer-copy-right">
            <SnowToggle />
            <span>Ananas by Globura Pvt Ltd</span>
            <span className="footer-copy-sep">•</span>
            <span>Ceylon Pineapples</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
