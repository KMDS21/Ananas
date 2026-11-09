import { PERCENTS } from '../../content/site'
import useReveal from '../../hooks/useReveal'

/* About / proof band: running prose on the left, stacked percentage facts
   (the way the reference organization presents them) on the right. */
export default function AboutSection() {
  const { ref, className } = useReveal()

  return (
    <section id="about" className="section-pad">
      <div className={`container-width grid-2 ${className}`} ref={ref}>
        <div>
          <p className="eyebrow">About Us</p>
          <h2 style={{ margin: '16px 0 20px' }}>
            Farming the way we would want to buy it
          </h2>
          <p className="lede">
            Grown on our own plantation, picked by hand, cooled on the day it
            leaves the field. No shortcuts, no gassed ripening, no surprises
            between the farm and the buyer.
          </p>
          <a href="#contact" className="btn btn-gold" style={{ marginTop: 28 }}>
            Visit the plantation
          </a>
        </div>

        <div>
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