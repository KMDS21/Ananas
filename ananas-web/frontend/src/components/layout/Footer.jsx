export default function Footer() {
  return (
    <footer className="max-content py-12 mt-24 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-ink/60">
      <div className="flex items-center gap-2">
        <span className="text-2xl" aria-hidden="true">🍍</span>
        <span><strong className="text-ink">Anans</strong> is a Globura brand.</span>
      </div>
      <nav aria-label="Footer navigation" className="flex gap-6">
        {[['/#story','Story'],['/#varieties','Varieties'],['/#journey','Journey'],['/#contact','Contact']].map(([href,label]) => (
          <a key={href} href={href} className="hover:text-ink transition-colors">{label}</a>
        ))}
      </nav>
      <p>© 2026 Globura Pvt Ltd</p>
    </footer>
  )
}

