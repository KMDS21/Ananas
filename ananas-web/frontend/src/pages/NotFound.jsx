export default function NotFound() {
  return (
    <section className="section-pad" style={{ paddingTop: 'clamp(140px, 20vh, 200px)' }}>
      <div className="container-width center">
        <p className="eyebrow">404</p>
        <h1 style={{ margin: '18px 0 20px' }}>This page does not exist</h1>
        <p className="lede mx-auto">
          The page you were looking for is not here — head back to the front.
        </p>
        <a href="/" className="btn btn-gold" style={{ marginTop: 30 }}>
          Back home
        </a>
      </div>
    </section>
  )
}