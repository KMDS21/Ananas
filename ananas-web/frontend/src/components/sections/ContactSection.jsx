import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { inquirySchema } from '../../schemas/inquiry'
import useReveal from '../../hooks/useReveal'

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:5000'

/* Closing contact band: details on the left, form card on the right.
   Validates with the shared schema, POSTs to the backend inquiries route,
   and reports idle · sending · sent · error in place inline. */
export default function ContactSection() {
  const { ref, className } = useReveal()
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const formRef = useRef(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(inquirySchema) })

  const onSubmit = async (values) => {
    try {
      setStatus('sending')
      const res = await fetch(`${API}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('sent')
      reset()
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-pad" style={{ paddingTop: 'clamp(48px, 7vw, 88px)' }}>
      <div className={`container-width grid-2 ${className}`} ref={ref}>
        <div>
          <p className="eyebrow">Contact</p>
          <h2 style={{ margin: '16px 0 20px' }}>Talk to the people who grow it</h2>
          <p className="lede">
            Wholesale, retail and export enquiries — we reply within one
            working day.
          </p>

          <div className="card" style={{ marginTop: 26 }}>
            <p><strong>Address</strong> <span className="muted">[Confirm with Globura]</span></p>
            <p style={{ marginTop: 10 }}><strong>Phone</strong> <span className="muted">[Confirm with Globura]</span></p>
            <p style={{ marginTop: 10 }}><strong>Email</strong> <span className="muted">[Confirm with Globura]</span></p>
          </div>
        </div>

        <div className="card">
          {status === 'sent' ? (
            <div role="status" style={{ padding: '18px 4px' }}>
              <h3 style={{ color: 'var(--leaf)' }}>Message received.</h3>
              <p className="muted" style={{ marginTop: 8 }}>
                We will be back to you within one working day.
              </p>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ marginTop: 18 }}
                onClick={() => setStatus('idle')}
              >
                Send another
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="grid-2" style={{ gap: 16 }}>
                <div>
                  <label className="field-label" htmlFor="c-name">Name *</label>
                  <input
                    id="c-name"
                    className={`field ${errors.name ? 'is-invalid' : ''}`}
                    autoComplete="name"
                    {...register('name')}
                  />
                  {errors.name && <p className="field-error">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="c-company">Company</label>
                  <input
                    id="c-company"
                    className="field"
                    autoComplete="organization"
                    {...register('company')}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="c-email">Email *</label>
                  <input
                    id="c-email"
                    type="email"
                    className={`field ${errors.email ? 'is-invalid' : ''}`}
                    autoComplete="email"
                    {...register('email')}
                  />
                  {errors.email && <p className="field-error">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="c-phone">Phone</label>
                  <input
                    id="c-phone"
                    type="tel"
                    className="field"
                    autoComplete="tel"
                    {...register('phone')}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="c-interest">Interested in *</label>
                  <select
                    id="c-interest"
                    className={`field ${errors.interest ? 'is-invalid' : ''}`}
                    {...register('interest')}
                  >
                    <option value="">Select…</option>
                    <option value="Fresh">Fresh pineapples</option>
                    <option value="Processed">Processed products</option>
                    <option value="Export">Export</option>
                    <option value="Partnership">Partnership</option>
                  </select>
                  {errors.interest && <p className="field-error">{errors.interest.message}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="c-quantity">Quantity</label>
                  <input
                    id="c-quantity"
                    className="field"
                    placeholder="e.g. 500 kg / week"
                    {...register('quantity')}
                  />
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <label className="field-label" htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  className={`field ${errors.message ? 'is-invalid' : ''}`}
                  rows={4}
                  {...register('message')}
                />
                {errors.message && <p className="field-error">{errors.message.message}</p>}
              </div>

              {status === 'error' && (
                <p className="field-error" style={{ marginTop: 12 }}>
                  That did not go through — please try again or email us
                  directly.
                </p>
              )}

              <button
                type="submit"
                className="btn btn-gold btn-block"
                style={{ marginTop: 20 }}
                disabled={isSubmitting || status === 'sending'}
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}