import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import useReducedMotion from '../../hooks/useReducedMotion'

const SPRING = { stiffness: 150, damping: 16, mass: 0.5 }
const MAX_DEG = 8 // tilt ceiling on each axis (spec: about -8/+8)

// Frosted panel. On desktop + fine pointer it tilts toward the cursor (≤ ±8°)
// and springs level on leave, and it gets out of the way entirely for touch or
// reduced-motion users. The tilt lives on an *inner* motion wrapper so card
// class hooks (hover:scale-105 etc.) keep working — framer writes transforms
// inline and would otherwise beat those rules.
export default function GlassCard({ children, className = '', tilt = true, ref, ...props }) {
  const prefersReduced = useReducedMotion()
  const [fine] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
  )
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, SPRING)
  const springY = useSpring(rotateY, SPRING)
  const tiltable = tilt && fine && !prefersReduced

  const onPointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateX.set(Math.max(-0.5, Math.min(0.5, py)) * MAX_DEG * 2)
    rotateY.set(Math.max(-0.5, Math.min(0.5, px)) * MAX_DEG * 2)
  }

  const onPointerLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  if (!tiltable) {
    return (
      <div ref={ref} className={`glass p-6 ${className}`} {...props}>
        {children}
      </div>
    )
  }

  return (
    <div ref={ref} className={`glass p-6 ${className}`} {...props}>
      <motion.div
        className="h-full w-full"
        style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {children}
      </motion.div>
    </div>
  )
}