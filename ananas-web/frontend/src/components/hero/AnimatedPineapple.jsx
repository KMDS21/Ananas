import { useEffect, useRef } from 'react'

export default function AnimatedPineapple() {
  const wrapRef = useRef(null)

  /* Pointer parallax */
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      el.style.transform = `translate(${x * 14}px,${y * 10}px) rotate(${x * 3}deg)`
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  /* Juice splash on click / keyboard */
  const splash = (e) => {
    const colours = ['#FFC93C','#9BE564','#19C3C3','#FF6B6B','#FF7B00','#C79BFF']
    const cx = e.clientX ?? window.innerWidth  / 2
    const cy = e.clientY ?? window.innerHeight / 2
    for (let i = 0; i < 10; i++) {
      const drop = document.createElement('div')
      drop.className = 'juice-drop'
      const angle = (Math.PI * 2 * i) / 10
      drop.style.setProperty('--dx', `${Math.cos(angle) * 70}px`)
      drop.style.setProperty('--dy', `${Math.sin(angle) * 70}px`)
      drop.style.background = colours[i % colours.length]
      drop.style.left = `${cx - 5}px`
      drop.style.top  = `${cy - 5}px`
      document.body.appendChild(drop)
      setTimeout(() => drop.remove(), 700)
    }
  }

  return (
    <div
      ref={wrapRef}
      className="float cursor-pointer select-none"
      onClick={splash}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && splash(e)}
      tabIndex={0}
      role="img"
      aria-label="Animated Anans pineapple — click for a surprise"
      style={{ width: 'clamp(200px,30vw,420px)' }}
    >
      <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg"
           width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#FFC93C"/>
            <stop offset="100%" stopColor="#FF7B00"/>
          </linearGradient>
          <linearGradient id="sheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"  stopColor="rgba(255,255,255,0.35)"/>
            <stop offset="60%" stopColor="rgba(255,255,255,0)"/>
          </linearGradient>
        </defs>

        {/* Leaves */}
        <g className="leaf">
          <ellipse cx="150" cy="85" rx="10" ry="58" fill="#2d7a3a" transform="rotate(-30,150,125)"/>
          <ellipse cx="150" cy="78" rx="12" ry="70" fill="#3a9e4c" transform="rotate(0,150,120)"/>
          <ellipse cx="150" cy="85" rx="10" ry="58" fill="#2d7a3a" transform="rotate(30,150,125)"/>
          <ellipse cx="150" cy="90" rx="8"  ry="50" fill="#9BE564" transform="rotate(-50,150,135)"/>
          <ellipse cx="150" cy="90" rx="8"  ry="50" fill="#9BE564" transform="rotate(50,150,135)"/>
        </g>

        {/* Body */}
        <ellipse cx="150" cy="255" rx="92" ry="132" fill="url(#bodyGrad)"/>

        {/* Diamond texture */}
        {[0,1,2,3,4].map(row =>
          [0,1,2,3].map(col => {
            const x = 76 + col*38 + (row%2)*19
            const y = 152 + row*38
            return (
              <rect key={`${row}-${col}`}
                x={x} y={y} width="22" height="22" rx="4"
                fill="rgba(0,0,0,0.11)"
                transform={`rotate(45,${x+11},${y+11})`}
              />
            )
          })
        )}

        {/* Sheen */}
        <ellipse cx="128" cy="225" rx="38" ry="78" fill="url(#sheen)"/>

        {/* Crown ring */}
        <ellipse cx="150" cy="132" rx="30" ry="10" fill="#2a6630"/>
      </svg>
    </div>
  )
}

