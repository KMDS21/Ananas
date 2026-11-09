import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import { validate }     from '../middleware/validate.js'
import { requireAuth }  from '../middleware/auth.js'
import Inquiry          from '../models/Inquiry.js'
import { sendInquiryEmail } from '../utils/mailer.js'

const router = Router()

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: 'Too many requests' })

const schema = z.object({
  name:     z.string().min(1).max(100),
  company:  z.string().max(100).optional(),
  email:    z.string().email(),
  phone:    z.string().max(30).optional(),
  interest: z.enum(['Fresh','Processed','Export','Partnership']),
  quantity: z.string().max(100).optional(),
  message:  z.string().max(2000).optional(),
})

// POST /api/inquiries — public, rate-limited
router.post('/', limiter, validate(schema), async (req, res, next) => {
  try {
    const doc = await Inquiry.create(req.body)
    // Fire-and-forget email (don't block response if email fails)
    sendInquiryEmail(doc).catch(e => console.error('Email error:', e.message))
    res.status(201).json({ message: 'Inquiry received' })
  } catch (err) { next(err) }
})

// GET /api/inquiries — admin only
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const list = await Inquiry.find().sort({ createdAt: -1 })
    res.json(list)
  } catch (err) { next(err) }
})

// PATCH /api/inquiries/:id — admin only
router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    const doc = await Inquiry.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(doc)
  } catch (err) { next(err) }
})

export default router

