import { useEffect, useRef } from 'react'
import useReducedMotion from '../../hooks/useReducedMotion'

/* Blobs drift via CSS (`@keyframes drift` animates `transform`). The pointer
   parallax writes each blob's *independent* `translate` property instead, so
   the browser-animated transform and our offset compose rather than fight.
   Desktop pointers only (overlay blobs move on their own everywhere). */
const BLOBS = [
  { className: 'b1', x: 26, y: 18 },
  { className: 'b2', x: -20, y: 14 },
  { className: 'b3', x: 16, y: -22 },
  { className: 'b4', x: -14, y: -13 },
]

export default function Blobs() {
  const wrapRef = useRef(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (prefersReduced || !fine) return undefined

    const els = Array.from(wrapRef.current.children)
    let target = { x: 0, y: 0 }
    let current = { x: 0, y: 0 }
    let frame = 0

    const paint = () => {
      els.forEach((el, i) => {
        const f = BLOBS[i]
        el.style.translate = `${(current.x * f.x).toFixed(2)}px ${(current.y * f.y).toFixed(2)}px`
      })
    }

    const tick = () => {
      current.x += (target.x - current.x) * 0.08 // ~rAF lerp, keeps it buttery
      current.y += (target.y - current.y) * 0.08
      paint()
      if (Math.abs(target.x - current.x) > 0.001 || Math.abs(target.y - current.y) > 0.001) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
      }
    }

    const onPointerMove = (event) => {
      target.x = event.clientX / window.innerWidth - 0.5 // -0.5 … 0.5
      target.y = event.clientY / window.innerHeight - 0.5
      if (!frame) frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      if (frame) cancelAnimationFrame(frame)
      els.forEach((el) => {
        el.style.translate = ''
      })
    }
  }, [prefersReduced])

  return (
    <div ref={wrapRef} aria-hidden="true">
      {BLOBS.map((blob) => (
        <div key={blob.className} className={`blob ${blob.className}`} />
      ))}
    </div>
  )
}