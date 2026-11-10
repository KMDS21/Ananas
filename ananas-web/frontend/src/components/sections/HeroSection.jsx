/* Opening view, laid out like the reference: eyebrow brand line, one bold
   headline, short paragraph, two actions, media slot on the right. */
export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="container-width">
        <div className="hero-grid">
          <div>
            <h1 className="hero-title" style={{ marginTop: 0 }}>
              Grown slow,<br />
              <span className="highlight">picked sweet.</span>
            </h1>
            <p className="hero-lede">
              Ananas is the pineapple brand of Globura Pvt Ltd. We farm our own
              fruit and bring it to markets, hotels and kitchens at the ripeness
              it was meant to be eaten.
            </p>
            <div className="hero-actions" style={{ marginTop: 32 }}>
              <a href="/contact" className="btn btn-gold">Order in bulk</a>
              <a href="#services" className="btn btn-ghost">Our services</a>
            </div>
          </div>

          <div className="media-slot" role="img" aria-label="Ananas plantation media slot" />
        </div>
      </div>
    </section>
  )
}
