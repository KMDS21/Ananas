import { useEffect, useRef, useState } from 'react'
import useReveal from '../../hooks/useReveal'

/* Big centred CTA with a video opener (the reference's "Good day" section).
   The opener hosts a modal: backdrop click or Esc closes, focus starts on
   the close control. Actual film footage arrives with the media pass. */
export default function VideoCtaSection() {
  const { ref, className } = useReveal()
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <section className="section-pad">
      <div className={`container-width center ${className}`} ref={ref}>
        <p className="eyebrow">A good day to grow</p>
        <h2 style={{ margin: '16px auto 34px', maxWidth: '18ch' }}>
          Watch a season in the fields
        </h2>

        <div
          className="media-slot mx-auto"
          style={{ aspectRatio: '16 / 9', maxWidth: 900 }}
        >
          <span className="slot-tag">Plantation film — Anans, Sri Lanka</span>
          <button
            type="button"
            className="play-btn"
            style={{ position: 'absolute', inset: 0, margin: 'auto', width: 78, height: 78 }}
            aria-label="Play the plantation film"
            onClick={() => setOpen(true)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div
          className="modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false)
          }}
        >
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Plantation film"
            data-testid="video-modal"
          >
            <div className="modal-frame">Film pending — [Confirm with Globura]</div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
              <button
                ref={closeRef}
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setOpen(false)}
              >
                Close (Esc)
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}