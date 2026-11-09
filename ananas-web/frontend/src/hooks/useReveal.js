import { useEffect, useRef, useState } from 'react'

/* One calm reveal per element: gets `.is-visible` when it first enters the
   viewport (IntersectionObserver, then unobserves). State starts derived
   (reduced-motion visitors are simply visible from render) and the only
   setState left sits inside the observer's async callback. */
export default function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (visible) return undefined // already revealed (reduced motion)
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target) // once
          }
        })
      },
      { rootMargin: '-8% 0px', threshold: 0.1, ...options },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps — run once

  return { ref, visible, className: visible ? 'reveal is-visible' : 'reveal' }
}