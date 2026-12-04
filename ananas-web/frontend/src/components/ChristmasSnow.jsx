import { useEffect, useState } from 'react'
import { applySnowPref, isChristmasSeason, readSnowPref, SNOW_EVENT } from '../lib/snow'

const GLYPHS = ['❄', '❆']
const FONT =
  '"Segoe UI Symbol", "Apple Symbols", "Noto Sans Symbols 2", "DejaVu Sans", sans-serif'

/* A tiny seeded generator keeps the field identical on every start, so React
   re-renders (and StrictMode's double pass) never reshuffle the snow mid-fall. */
const mulberry32 = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))

/* Fine dots in two size bands plus ❄ / ❆ flakes: no balls, no glow, solid and
   crisp. Counts scale with the viewport area so a phone gets a lighter field. */
const buildFlakes = (w, h, rnd) => {
  const k = clamp(Math.sqrt((w * h) / (1440 * 900)), 0.45, 1)
  const out = []

  const add = (n, size, speed, alpha, kind) => {
    for (let i = 0; i < Math.round(n * k); i++) {
      out.push({
        x: rnd() * w,
        y: rnd() * h,
        size: size[0] + rnd() * (size[1] - size[0]),
        speed: speed[0] + rnd() * (speed[1] - speed[0]),
        drift: rnd() * Math.PI * 2,
        alpha: alpha[0] + rnd() * (alpha[1] - alpha[0]),
        kind,
        angle: rnd() * Math.PI * 2,
        spin: (rnd() - 0.5) * 0.03,
        shape: kind === 'glyph' ? GLYPHS[Math.floor(rnd() * GLYPHS.length)] : '',
      })
    }
  }

  add(26, [1, 2], [0.45, 1], [0.62, 0.9], 'dot')
  add(26, [2.5, 4], [0.35, 0.9], [0.52, 0.78], 'dot')
  add(18, [10, 24], [0.25, 0.6], [0.5, 0.8], 'glyph')

  return out
}

/* Shared season, preference and motion state. Re-checks when the tab comes
   back (a page left open across midnight on 30 November picks December up
   without a reload) and hourly. */
const useSnow = () => {
  const [inSeason, setInSeason] = useState(() => isChristmasSeason())
  const [on, setOn] = useState(() => readSnowPref())
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [motionOff, setMotionOff] = useState(
    () => document.documentElement.getAttribute('data-motion') === 'off',
  )

  useEffect(() => {
    const checkSeason = () => setInSeason(isChristmasSeason())
    const syncPref = () => setOn(readSnowPref())

    document.addEventListener('visibilitychange', checkSeason)
    window.addEventListener(SNOW_EVENT, syncPref)
    const timer = window.setInterval(checkSeason, 60 * 60 * 1000)

    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const onQueryChange = (event) => setReduced(event.matches)
    query?.addEventListener('change', onQueryChange)

    const observer = new MutationObserver(() => {
      setMotionOff(document.documentElement.getAttribute('data-motion') === 'off')
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-motion'],
    })

    return () => {
      document.removeEventListener('visibilitychange', checkSeason)
      window.removeEventListener(SNOW_EVENT, syncPref)
      window.clearInterval(timer)
      query?.removeEventListener('change', onQueryChange)
      observer.disconnect()
    }
  }, [])

  return { inSeason, on, reduced, motionOff }
}

/* One fixed, full-viewport canvas appended to <body>: a single continuous
   field over the whole page, so flakes keep falling while the page scrolls.
   It sits above cards and text (z-index 40) but below the fixed navbar and
   dialogs, and never takes pointer events. */
export const Snowfall = () => {
  const { inSeason, on, reduced, motionOff } = useSnow()

  /* Mirror the stored choice on <html> so the CSS can cut the layer at once. */
  useEffect(() => {
    document.documentElement.setAttribute('data-snow', on ? 'on' : 'off')
  }, [on])

  useEffect(() => {
    if (!inSeason || !on || reduced || motionOff) return undefined

    const canvas = document.createElement('canvas')
    canvas.className = 'snow'
    canvas.setAttribute('aria-hidden', 'true')
    document.body.appendChild(canvas)

    let ctx = null
    try {
      ctx = canvas.getContext('2d')
    } catch {
      ctx = null
    }
    if (!ctx) {
      canvas.remove()
      return undefined
    }

    const rnd = mulberry32(20261201)
    const sprites = new Map()
    let ink = '#ffffff'
    let flakes = []
    let w = 0
    let h = 0
    let raf = 0

    const readInk = () => {
      const value = getComputedStyle(canvas).getPropertyValue('--snow-ink').trim()
      ink = value || '#ffffff'
    }

    /* draw each (shape, size) once into a sprite, then blit it each frame */
    const glyphSprite = (shape, size) => {
      const px = Math.max(10, Math.round(size))
      const key = `${shape}:${px}`
      const hit = sprites.get(key)
      if (hit) return hit

      const pad = 2
      const box = px + pad * 2
      const sprite = document.createElement('canvas')
      sprite.width = sprite.height = box
      const g = sprite.getContext('2d')
      if (g) {
        g.textAlign = 'center'
        g.textBaseline = 'middle'
        g.font = `${px}px ${FONT}`
        g.fillStyle = ink
        g.fillText(shape, box / 2, box / 2)
      }
      sprites.set(key, sprite)
      return sprite
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0) // draw in css pixels, stay crisp on retina
      readInk()
      sprites.clear()
      flakes = buildFlakes(w, h, rnd)
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = ink

      for (const f of flakes) {
        f.y += f.speed
        f.drift += 0.01
        f.x += Math.sin(f.drift) * 0.6

        if (f.y > h + 16) {
          f.y = -16
          f.x = rnd() * w
        }
        if (f.x < -16) f.x = w + 16
        else if (f.x > w + 16) f.x = -16

        if (f.kind === 'glyph') {
          const sprite = glyphSprite(f.shape || GLYPHS[0], f.size)
          ctx.save()
          ctx.globalAlpha = f.alpha
          ctx.translate(f.x, f.y)
          ctx.rotate(f.angle)
          ctx.drawImage(sprite, -sprite.width / 2, -sprite.height / 2)
          ctx.restore()
          f.angle += f.spin
        } else {
          ctx.globalAlpha = f.alpha
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    const frame = () => {
      draw()
      raf = window.requestAnimationFrame(frame)
    }
    const play = () => {
      if (!raf && !document.hidden) raf = window.requestAnimationFrame(frame)
    }
    const pause = () => {
      if (raf) {
        window.cancelAnimationFrame(raf)
        raf = 0
      }
    }

    let resizeTimer = 0
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, 150)
    }
    const onVisibility = () => {
      if (document.hidden) pause()
      else play()
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    resize()
    play()

    return () => {
      pause()
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.remove()
    }
  }, [inSeason, on, reduced, motionOff])

  return null
}

/* The seasonal layer starts on its own and runs for more than five seconds,
   so it ships with a word-sized pause in the footer (only in December). */
export const SnowToggle = () => {
  const { inSeason, on } = useSnow()

  if (!inSeason) return null

  return (
    <span className="footer-snow-slot">
      <span className="footer-copy-sep" aria-hidden="true">•</span>
      <button
        type="button"
        className="footer-snow-toggle"
        /* the visible word is the action ("Snow off"); the accessible name says
           what it pauses, so assistive tech and the motion audit both find it */
        aria-label={on ? 'Turn off the snow animation' : 'Turn on the snow animation'}
        onClick={() => applySnowPref(!on)}
      >
        {on ? 'Snow off' : 'Snow on'}
      </button>
    </span>
  )
}
