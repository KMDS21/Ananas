import { FOOTER_LINKS } from '../../content/site'

/* The single dark band of the light theme — the page's anchor, exactly the
   role the reference organization gives its footer. */
export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container-width">
        <div className="grid-3">
          <div>
            <p className="footer-brand" style={{ fontSize: '1.15rem' }}>
              Anans
            </p>
            <p className="small" style={{ marginTop: 10 }}>
              The pineapple brand of Globura Pvt Ltd — grown, graded and
              delivered from our own plantation in Sri Lanka.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="small">
            <p className="footer-brand" style={{ marginBottom: 12 }}>Explore</p>
            <div style={{ display: 'grid', gap: 8 }}>
              {FOOTER_LINKS.map(([href, label]) => (
                <a key={href} href={href}>{label}</a>
              ))}
            </div>
          </nav>
          <div className="small">
            <p className="footer-brand" style={{ marginBottom: 12 }}>Contact</p>
            <p>Address: <span style={{ color: 'var(--gold)' }}>[Confirm]</span></p>
            <p>Phone: <span style={{ color: 'var(--gold)' }}>[Confirm]</span></p>
            <p>Email: <span style={{ color: 'var(--gold)' }}>[Confirm]</span></p>
          </div>
        </div>
        <div className="footer-line">
          <span>© 2026 Globura Pvt Ltd</span>
          <span>Anans — Sri Lanka</span>
        </div>
      </div>
    </footer>
  )
}
