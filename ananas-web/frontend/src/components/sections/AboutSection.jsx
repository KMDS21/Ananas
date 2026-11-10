import { PERCENTS } from '../../content/site'
import useReveal from '../../hooks/useReveal'

/* About section: 3-photo collage on the left, percentage metrics on the right */
export default function AboutSection() {
  const { ref, className } = useReveal()

  return (
    <section id="about" className="section-pad">
      <div className={`container-width grid-2 about-grid-balanced ${className}`} ref={ref}>
        <div className="about-left-col">
          {/* 3-Photo Collage matching user reference layout */}
          <div className="about-photo-collage">
            <div className="about-collage-item item-tall">
              <img
                src="/images/C2.jpg"
                alt="Plantation team and harvest across Giriulla fields"
                className="about-collage-img"
                loading="lazy"
              />
            </div>

            <div className="about-collage-item item-top-right">
              <img
                src="/images/B2.jpg"
                alt="Pineapple field cultivation and selective picking"
                className="about-collage-img"
                loading="lazy"
              />
            </div>

            <div className="about-collage-item item-bottom-right">
              <img
                src="/images/P1.jpg"
                alt="Freshly harvested export-grade pineapples"
                className="about-collage-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="about-right-col">
          {PERCENTS.map((item) => (
            <div key={item.label} className="pct">
              <div className="val">
                {item.value}
                <span className="pct-sign">%</span> {item.label}
              </div>
              <div className="desc small">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

