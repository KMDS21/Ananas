import { NAV_LINKS } from '../../content/site'

/* Fixed floating pill bar — light, translucent, the reference organization's
   compact top navigation with an always-visible contact action. */
export default function SiteHeader() {
  return (
    <header className="topbar">
      <a href="#home" className="brandmark">
        <span className="dot" aria-hidden="true" />
        Anans
      </a>
      <nav className="navlinks" aria-label="Main navigation">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </nav>
      <a href="#contact" className="btn btn-dark btn-sm nav-cta">Order in bulk</a>
    </header>
  )
}
