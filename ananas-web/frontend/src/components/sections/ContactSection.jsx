import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { inquirySchema } from '../../schemas/inquiry'
import Input    from '../ui/Input'
import Button   from '../ui/Button'
import GlassCard from '../ui/GlassCard'

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:5000'

const INTERESTS = ['Fresh', 'Processed', 'Export', 'Partnership']

export default function ContactSection() {
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(inquirySchema) })

  const onSubmit = async (data) => {
    setStatus('loading')
    try {
      const res = await fetch(`${API}/api/inquiries`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(data),
      })
      if (!res.ok) throw new Error('server')
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-spacing">
      <div className="max-content">
        <h2 className="mb-4">Let's talk pineapples</h2>
        <p className="text-ink/70 mb-12 max-w-prose">
          Ready to place a bulk order or explore a partnership?
          Send us a message and we'll reply within 1–2 working days.
        </p>

        <div className="grid md:grid-cols-2 gap-12">

          {/* ── Inquiry form ─────────────────────── */}
          <GlassCard>
            {status === 'success' ? (
              <div className="text-center py-10 space-y-4">
                <div className="text-6xl">🍍</div>
                <h3 className="text-lime">Message received!</h3>
                <p className="text-ink/70 text-sm">
                  Thanks — we've got your message and will reply within 1–2 working days.
                </p>
                <Button variant="ghost" onClick={() => setStatus('idle')}>Send another</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Name *"   id="name"    placeholder="Your name"     {...register('name')}    error={errors.name?.message} />
                  <Input label="Company"  id="company" placeholder="Optional"      {...register('company')} error={errors.company?.message} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Email *"            id="email" type="email" placeholder="you@example.com" {...register('email')} error={errors.email?.message} />
                  <Input label="Phone / WhatsApp"   id="phone"              placeholder="+94 77 …"        {...register('phone')} error={errors.phone?.message} />
                </div>

                {/* Interest select */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="interest" className="text-sm text-ink/70 font-medium">Interest *</label>
                  <select
                    id="interest"
                    className={`glass px-4 py-3 text-ink bg-transparent w-full rounded-glass ${errors.interest ? 'border-coral/80' : ''}`}
                    {...register('interest')}
                  >
                    <option value="" className="bg-bg">Select…</option>
                    {INTERESTS.map(o => (
                      <option key={o} value={o} className="bg-bg">{o}</option>
                    ))}
                  </select>
                  {errors.interest && <span className="text-coral text-xs">{errors.interest.message}</span>}
                </div>

                <Input label="Quantity" id="quantity" placeholder="e.g. 5 tons, 100 crates" {...register('quantity')} />
                <Input label="Message"  id="message"  as="textarea" rows={4} placeholder="Tell us more…" {...register('message')} error={errors.message?.message} />

                {status === 'error' && (
                  <p className="text-coral text-sm">
                    We couldn't send your message. Check your email address and try again.
                  </p>
                )}

                <Button type="submit" disabled={status === 'loading'} className="w-full">
                  {status === 'loading' ? 'Sending…' : 'Send inquiry'}
                </Button>
              </form>
            )}
          </GlassCard>

          {/* ── Contact info card ─────────────────── */}
          <GlassCard className="space-y-6 self-start">
            <div>
              <div className="text-4xl mb-2" aria-hidden="true">🌿</div>
              <h3 className="text-xl font-display">Globura Pvt Ltd</h3>
              <p className="text-ink/50 text-sm mt-1">Sri Lanka</p>
            </div>
            <div className="space-y-3 text-sm text-ink/70">
              <p>📍 Address: <span className="text-sun">[CONFIRM]</span></p>
              <p>📞 Phone:   <span className="text-sun">[CONFIRM]</span></p>
              <p>✉️  Email:   <span className="text-sun">[CONFIRM]</span></p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <a
                href="https://wa.me/94XXXXXXXXX"
                className="btn flex items-center gap-2 justify-center w-full"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span aria-hidden="true">💬</span> WhatsApp us
              </a>
            </div>
          </GlassCard>

        </div>
      </div>
    </section>
  )
}

