import { Router } from 'express'
import Variety from '../models/Variety.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// GET /api/varieties — public
router.get('/', async (req, res, next) => {
  try {
    res.json(await Variety.find().sort({ order: 1 }))
  } catch (err) { next(err) }
})

// POST /api/varieties — admin
router.post('/', requireAuth, async (req, res, next) => {
  try { res.status(201).json(await Variety.create(req.body)) }
  catch (err) { next(err) }
})

// PUT /api/varieties/:id — admin
router.put('/:id', requireAuth, async (req, res, next) => {
  try { res.json(await Variety.findByIdAndUpdate(req.params.id, req.body, { new: true })) }
  catch (err) { next(err) }
})

// DELETE /api/varieties/:id — admin
router.delete('/:id', requireAuth, async (req, res, next) => {
  try { await Variety.findByIdAndDelete(req.params.id); res.json({ ok: true }) }
  catch (err) { next(err) }
})

export default router

