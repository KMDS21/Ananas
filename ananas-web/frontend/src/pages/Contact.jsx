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
      {/* ── Contact Hero Cover Banner ── */}
      <section className="contact-hero-section">
        <div className="contact-hero-overlay" />
        <div className={`container-width contact-hero-content ${classHero}`} ref={refHero}>
          <div className="contact-hero-inner">
            <h1 className="contact-hero-title">
              Connect Directly with Our Harvest Team
            </h1>
            <p className="contact-hero-lede">
              Skip middlemen. Secure wholesale harvest allocations, schedule Giriulla plantation visits, and discuss international cold-chain export contracts.
            </p>
          </div>
        </div>
      </section>

      {/* ── Contact Channels & Form ── */}
      <section className="contact-main-section">
        <div className={`contact-container contact-layout-grid ${classMain}`} ref={refMain}>
        {/* ── Left Column: Direct Reach & Live Telemetry ── */}
        <div className="contact-left-col">
          <div className="contact-header-block">
            <span className="eyebrow contact-eyebrow">Direct Contacts</span>
            <h1 className="contact-main-heading">
              Talk directly to the growers
            </h1>
            <p className="contact-main-lede">
              Skip middlemen. Get transparent orchard-gate pricing, harvest calendars, and custom logistics support.
            </p>
          </div>

          {/* Direct Channel Cards */}
          <div className="contact-cards-stack">
            <div className="contact-channel-card">
              <div className="contact-channel-icon">
                <PhoneCall size={20} strokeWidth={2.2} />
              </div>
              <div className="contact-channel-body">
                <strong className="contact-channel-title">Commercial Export Hotline</strong>
                <a href="tel:+94112345678" className="contact-channel-link">
                  +94 (0) 11 234 5678
                </a>
                <p className="contact-channel-sub">
                  Direct WhatsApp &amp; Voice (Mon–Sat, 8:00 AM – 6:00 PM IST)
                </p>
              </div>
            </div>

            <div className="contact-channel-card">
              <div className="contact-channel-icon">
                <Mail size={20} strokeWidth={2.2} />
              </div>
              <div className="contact-channel-body">
                <strong className="contact-channel-title">Wholesale &amp; Tender Enquiries</strong>
                <a href="mailto:info@globura.lk" className="contact-channel-link text-ink">
                  info@globura.lk / export@globura.lk
                </a>
                <p className="contact-channel-sub">
                  Guaranteed response within 24 hours with complete spec sheet
                </p>
              </div>
            </div>

            <div className="contact-channel-card">
              <div className="contact-channel-icon">
                <MapPin size={20} strokeWidth={2.2} />
              </div>
              <div className="contact-channel-body">
                <strong className="contact-channel-title">Plantation &amp; Packing House</strong>
                <p className="contact-channel-address">
                  Globura Agro Estates, Giriulla Pineapple Belt, Western Province, Sri Lanka
                </p>
                <p className="contact-channel-sub">
                  GPS: 7.3245° N, 80.1284° E · 68 km to Colombo International Harbour
                </p>
              </div>
            </div>

            {/* Live Field Status Widget */}
            <div className="contact-telemetry-box">
              <div className="telemetry-topbar">
                <span className="telemetry-eyebrow">
                  Live Field Telemetry
                </span>
                <span className="telemetry-status-tag">
                  <span className="telemetry-status-dot" /> Harvest Active
                </span>
              </div>
              <h3 className="telemetry-heading">
                Block 04 &amp; 07 Ripe for Harvest
              </h3>
              <p className="telemetry-desc">
                High brix accumulation ongoing under 32°C equatorial sun. Next Colombo reefer vessel loading window open for Friday departure.
              </p>
            </div>
          </div>
        </div>

        {/* ── Right Column: Interactive Commercial Inquiry Form ── */}
        <div className="contact-form-shell">
          <h2 className="contact-form-heading">
            Request Commercial Quote
          </h2>
          <p className="contact-form-sub">
            Select your requirement category below and our export director will prepare customized volume pricing.
          </p>

          {status === 'sent' ? (
            <div role="status" className="contact-sent-box">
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
              <div className="form-field-group">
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

              <div className="form-field-group">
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

              <div className="form-field-group">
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
                <div className="contact-error-notice">
                  <p>
                    Unable to dispatch directly to the server right now. Please email us directly at <strong>info@globura.lk</strong> or contact our hotline.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-gold btn-block contact-submit-btn"
                disabled={isSubmitting || status === 'sending'}
              >
                {status === 'sending' ? 'Dispatching to Plantation Desk…' : 'Submit Commercial Inquiry →'}
              </button>

              <p className="contact-confidentiality-notice">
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
