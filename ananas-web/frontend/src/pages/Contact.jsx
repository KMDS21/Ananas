import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { PhoneCall, Mail, MapPin, CheckCircle2 } from 'lucide-react'
import { inquirySchema } from '../schemas/inquiry'
import useReveal from '../hooks/useReveal'

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:5000'

const INTEREST_OPTIONS = [
  { id: 'Fresh', label: 'Fresh Pineapples (Wholesale)' },
  { id: 'Export', label: 'Container Export (Sea / Air)' },
  { id: 'Processed', label: 'Processed Fruit & Pulp' },
  { id: 'Partnership', label: 'Farm Visit & Partnership' },
]

export default function Contact() {
  const { ref: refHero, className: classHero } = useReveal()
  const { ref: refMain, className: classMain } = useReveal()

  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [selectedInterest, setSelectedInterest] = useState('Fresh')

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      interest: 'Fresh',
    },
  })

  const handleInterestChange = (val) => {
    setSelectedInterest(val)
    setValue('interest', val, { shouldValidate: true })
  }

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
      console.error('Contact submission error:', error)
      setStatus('error')
    }
  }

  return (
    <div className="contact-page">
      {/* ── 1. Hero Header ─────────────────────────────── */}
      <section className="contact-container section-pad" style={{ paddingTop: 0, paddingBottom: 'clamp(24px, 3.5vw, 44px)' }}>
        <div ref={refHero} className={classHero} style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
          <span className="eyebrow" style={{ marginBottom: 14 }}>Direct Plantation Desk</span>
          <h1 className="contact-hero-title">
            Let’s Grow a Sweet Partnership
          </h1>
        </div>
      </section>

      {/* ── 2. Interactive Form & Direct Channels ───────── */}
      <section className="section-pad band-surface" style={{ paddingTop: 'clamp(36px, 4.5vw, 64px)', paddingBottom: 'clamp(56px, 7vw, 96px)' }}>
        <div className={`contact-container contact-layout-grid ${classMain}`} ref={refMain}>
          {/* Left Column: Direct Reach & Telemetry */}
          <div style={{ display: 'grid', gap: 20 }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: 8, display: 'block' }}>Direct Contacts</span>
              <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)', lineHeight: 1.15, marginBottom: 12 }}>
                Talk directly to the growers
              </h2>
              <p className="lede" style={{ fontSize: '1rem', color: 'var(--ink-70)' }}>
                Skip middlemen. Get transparent orchard-gate pricing, harvest calendars, and custom logistics support.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="contact-channel-card">
              <div className="contact-channel-icon">
                <PhoneCall size={22} style={{ color: 'var(--gold-deep)' }} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.02rem', color: 'var(--ink)' }}>Commercial Export Hotline</strong>
                <a href="tel:+94112345678" style={{ display: 'block', margin: '3px 0', fontSize: '1.1rem', fontWeight: 600, color: 'var(--gold-deep)', textDecoration: 'none' }}>
                  +94 (0) 11 234 5678
                </a>
                <p className="small muted">Direct WhatsApp &amp; Voice (Mon–Sat, 8:00 AM – 6:00 PM IST)</p>
              </div>
            </div>

            <div className="contact-channel-card">
              <div className="contact-channel-icon">
                <Mail size={22} style={{ color: 'var(--gold-deep)' }} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.02rem', color: 'var(--ink)' }}>Wholesale &amp; Tender Enquiries</strong>
                <a href="mailto:info@globura.lk" style={{ display: 'block', margin: '3px 0', fontSize: '1rem', fontWeight: 600, color: 'var(--ink)', textDecoration: 'none' }}>
                  info@globura.lk / export@globura.lk
                </a>
                <p className="small muted">Guaranteed response within 24 hours with complete spec sheet</p>
              </div>
            </div>

            <div className="contact-channel-card">
              <div className="contact-channel-icon">
                <MapPin size={22} style={{ color: 'var(--gold-deep)' }} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.02rem', color: 'var(--ink)' }}>Plantation &amp; Packing House</strong>
                <p style={{ margin: '3px 0', fontSize: '0.96rem', color: 'var(--ink)' }}>
                  Globura Agro Estates, Giriulla Pineapple Belt, Western Province, Sri Lanka
                </p>
                <p className="small muted">GPS: 7.3245° N, 80.1284° E · 68 km to Colombo International Harbour</p>
              </div>
            </div>

            {/* Live Field Status Widget */}
            <div className="contact-telemetry-box">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                  Live Field Telemetry
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: '#86efac', fontWeight: 500 }}>
                  <span className="telemetry-status-dot" /> Harvest Active
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#ffffff', margin: '2px 0 8px' }}>
                Block 04 &amp; 07 Ripe for Harvest
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.72)', lineHeight: 1.5, margin: 0 }}>
                High brix accumulation ongoing under 32°C equatorial sun. Next Colombo reefer vessel loading window open for Friday departure.
              </p>
            </div>
          </div>

          {/* Right Column: Creative Interactive Inquiry Form */}
          <div className="contact-form-shell">
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 6 }}>
              Request Commercial Quote
            </h3>
            <p className="small muted" style={{ marginBottom: 20 }}>
              Select your requirement category below and our export director will prepare customized volume pricing.
            </p>

            {status === 'sent' ? (
              <div role="status" style={{ padding: '36px 12px', textAlign: 'center' }}>
                <CheckCircle2 size={44} style={{ color: 'var(--leaf)', margin: '0 auto 14px' }} />
                <h3 style={{ color: 'var(--leaf)', fontSize: '1.6rem', marginBottom: 8 }}>
                  Inquiry Received with Thanks!
                </h3>
                <p style={{ maxWidth: '44ch', margin: '0 auto', color: 'var(--ink-70)', lineHeight: 1.6 }}>
                  Our commercial export desk has received your specifications. A senior representative will contact you via email or phone within 24 hours with exact harvest availability and freight schedules.
                </p>
                <button
                  type="button"
                  className="btn btn-gold"
                  style={{ marginTop: 24 }}
                  onClick={() => setStatus('idle')}
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Interest Pills Selector */}
                <div>
                  <label className="field-label">I am inquiring for: *</label>
                  <input type="hidden" {...register('interest')} />
                  <div className="interest-pill-group">
                    {INTEREST_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`interest-pill-btn ${selectedInterest === opt.id ? 'active' : ''}`}
                        onClick={() => handleInterestChange(opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {errors.interest && <p className="field-error">{errors.interest.message}</p>}
                </div>

                {/* Form Fields Grid */}
                <div className="form-grid-2">
                  <div>
                    <label className="field-label" htmlFor="c-name">Your Full Name *</label>
                    <input
                      id="c-name"
                      className={`field ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="e.g. Ruwan Silva"
                      autoComplete="name"
                      {...register('name')}
                    />
                    {errors.name && <p className="field-error">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="field-label" htmlFor="c-company">Company / Hotel / Brand</label>
                    <input
                      id="c-company"
                      className="field"
                      placeholder="e.g. Tropical Imports LLC"
                      autoComplete="organization"
                      {...register('company')}
                    />
                  </div>

                  <div>
                    <label className="field-label" htmlFor="c-email">Business Email *</label>
                    <input
                      id="c-email"
                      type="email"
                      className={`field ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="e.g. procurement@company.com"
                      autoComplete="email"
                      {...register('email')}
                    />
                    {errors.email && <p className="field-error">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="field-label" htmlFor="c-phone">Phone / WhatsApp *</label>
                    <input
                      id="c-phone"
                      type="tel"
                      className="field"
                      placeholder="+94 77 123 4567"
                      autoComplete="tel"
                      {...register('phone')}
                    />
                  </div>
                </div>

                <div style={{ marginTop: 16 }}>
                  <label className="field-label" htmlFor="c-quantity">
                    Estimated Volume or Frequency
                  </label>
                  <input
                    id="c-quantity"
                    className="field"
                    placeholder="e.g. 2,000 kg weekly, or 1x 40ft Reefer monthly"
                    {...register('quantity')}
                  />
                </div>

                <div style={{ marginTop: 16 }}>
                  <label className="field-label" htmlFor="c-message">
                    Specific Requirements or Destination Port
                  </label>
                  <textarea
                    id="c-message"
                    className={`field ${errors.message ? 'is-invalid' : ''}`}
                    rows={4}
                    placeholder="Provide details such as preferred pineapple variety (Mauritius / MD2 / Kew), sizing, delivery timeline, or questions..."
                    {...register('message')}
                  />
                  {errors.message && <p className="field-error">{errors.message.message}</p>}
                </div>

                {status === 'error' && (
                  <div style={{ marginTop: 16, padding: '12px 16px', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid #ef4444', borderRadius: 12 }}>
                    <p style={{ color: '#b91c1c', fontSize: '0.9rem', margin: 0 }}>
                      Unable to dispatch directly to the server right now. Please email us directly at <strong>info@globura.lk</strong> or contact our hotline.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-gold btn-block"
                  style={{ marginTop: 24, padding: '16px 28px', fontSize: '1.05rem' }}
                  disabled={isSubmitting || status === 'sending'}
                >
                  {status === 'sending' ? 'Dispatching to Plantation Desk…' : 'Submit Commercial Inquiry →'}
                </button>

                <p className="small muted" style={{ textAlign: 'center', marginTop: 14 }}>
                  Your contact and trade information is kept strictly confidential by Globura Pvt Ltd.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
