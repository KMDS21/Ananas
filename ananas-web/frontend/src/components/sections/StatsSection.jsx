import { useEffect, useRef, useState } from 'react'
import { STATS } from '../../content/site'
import useReveal from '../../hooks/useReveal'
import usePrefersReduced from '../../hooks/usePrefersReduced'

/* Figures that count 0 → value once the strip scrolls into view. What to show
   is *derived* (reduced-motion visitors get the final value immediately, no
   animation); the animated path only ever sets state from rAF ticks, so no
   synchronous set-state ever happens inside an effect. */
function StatValue({ stat, visible }) {
  const reduced = usePrefersReduced()
  const [anim, setAnim] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!visible || reduced || startedRef.current) return undefined
    startedRef.current = true // once

    const duration = 1400
    const t0 = performance.now()
    let frame = 0
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3) // ease-out cubic
      setAnim(Math.round(stat.value * eased))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [visible, reduced, stat.value])

  const shown = reduced ? (visible ? stat.value : 0) : anim

  return (
    <>
      {shown}
      {stat.suffix && <span className="suffix">{stat.suffix}</span>}
    </>
  )
}

export default function StatsSection() {
  const { ref, visible, className } = useReveal()

  return (
    <section aria-label="Key figures">
      <div className="container-width" style={{ paddingBlock: 'clamp(40px, 6vw, 72px)' }}>
        <div ref={ref} className={`stats ${className}`}>
          {STATS.map((stat) => (
            <div key={stat.label} className="stat">
              <div className="num"><StatValue stat={stat} visible={visible} /></div>
              <div className="label">{stat.label}</div>
            </div>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 18 }}>
          Placeholder figures — [Confirm with Globura]
        </p>
      </div>
    </section>
  )
}