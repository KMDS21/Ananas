import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { NAV_LINKS } from '../../content/site'

/* Fixed floating pill bar — light, translucent, the reference organization's
   compact top navigation. Below 861px the links move into a drawer behind the
   menu button (Escape/outside-click/close-on-tap-link, focus returns to the
   button); the pill's contact action moves into the drawer instead of being
   dropped, so every screen size keeps it. */
export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    const onPointerDown = (event) => {
      if (!event.target?.closest?.('.nav-drawer, .menu-btn')) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <>
      <header className="topbar">
        <div className="bar-track">
          <Link to="/" className="brandmark" onClick={() => setOpen(false)}>
            <span className="dot" aria-hidden="true" />
            Anans
          </Link>

          <nav className="navlinks" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              link.href.startsWith('/') && !link.href.includes('#') ? (
                <Link key={link.href} to={link.href}>{link.label}</Link>
              ) : (
                <a key={link.href} href={link.href}>{link.label}</a>
              )
            ))}
          </nav>

          <Link to="/contact" className="btn btn-dark btn-sm nav-cta">Order in bulk</Link>

          <button
            ref={btnRef}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-drawer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              {open
                ? <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" fill="none" />
                : <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" fill="none" />}
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <nav id="site-drawer" className="nav-drawer" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            link.href.startsWith('/') && !link.href.includes('#') ? (
              <Link key={link.href} to={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ) : (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            )
          ))}
          <Link
            to="/contact"
            className="btn btn-dark drawer-cta"
            onClick={() => setOpen(false)}
          >
            Order in bulk
          </Link>
        </nav>
      )}
    </>
  )
}