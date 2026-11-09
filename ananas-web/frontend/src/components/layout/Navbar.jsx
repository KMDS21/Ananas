import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { href: '/#story',      label: 'Story' },
  { href: '/#varieties',  label: 'Varieties' },
  { href: '/#plantation', label: 'Plantation' },
  { href: '/#journey',    label: 'Journey' },
  { href: '/#products',   label: 'Products' },
  { href: '/#gallery',    label: 'Gallery' },
]

export default function Navbar() {
  return (
    <nav className="glass" aria-label="Main navigation">
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-2 font-display text-sun text-xl mr-4 shrink-0"
        aria-label="Anans home"
      >
        <span aria-hidden="true">🍍</span> Anans
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-1 flex-1">
        {NAV_LINKS.map(l => (
          <a
            key={l.href}
            href={l.href}
            className="px-3 py-2 rounded-full text-sm text-ink/80 hover:text-ink hover:bg-white/10 transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a href="/#contact" className="btn ml-auto text-sm py-2 px-5 shrink-0">
        Order in bulk
      </a>
    </nav>
  )
}

