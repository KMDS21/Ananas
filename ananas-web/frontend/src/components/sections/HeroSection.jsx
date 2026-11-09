/* Opening view, laid out like the reference: eyebrow brand line, one bold
   headline, short paragraph, two actions, media slot on the right. */
export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="container-width">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Anans — Pineapples of Sri Lanka</p>
            <h1 style={{ margin: '18px 0 22px' }}>
              Grown slow,<br />
              picked sweet.
            </h1>
            <p className="lede">
              Anans is the pineapple brand of Globura Pvt Ltd. We farm our own
              fruit and bring it to markets, hotels and kitchens at the ripeness
              it was meant to be eaten.
            </p>
            <div className="hero-actions" style={{ marginTop: 30 }}>
              <a href="#contact" className="btn btn-gold">Order in bulk</a>
              <a href="#services" className="btn btn-ghost">Our services</a>
            </div>
          </div>

          <div className="media-slot" role="img" aria-label="Placeholder for plantation photography — MD2 field rows">
            <span className="slot-tag">MD2 plantation — photo pending</span>
          </div>
        </div>
      </div>
    </section>
  )
}
