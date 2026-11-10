/**
 * Seed script — run once to populate the database with starter data.
 * Usage: npm run seed  (from ananas-web/backend/)
 * Requires a .env with MONGODB_URI set.
 */
import 'dotenv/config'
import mongoose  from 'mongoose'
import bcrypt    from 'bcryptjs'
import Variety   from '../models/Variety.js'
import Admin     from '../models/Admin.js'

const URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ananas'
await mongoose.connect(URI)
console.log('Connected to MongoDB for seeding…')

// ── Varieties ────────────────────────────────────────────
await Variety.deleteMany({})
await Variety.insertMany([
  {
    name: 'MD2',
    description: 'Golden, very sweet and low in acid. It keeps well, so it travels well.',
    tags:  ['Sweet', 'Long shelf life', 'Export favourite'],
    color: '#FFC93C', emoji: '🌟', order: 0,
  },
  {
    name: 'Mauritius',
    description: 'Aromatic and firm with a bright, balanced taste. Loved in local markets.',
    tags:  ['Fragrant', 'Firm flesh', 'Local favourite'],
    color: '#9BE564', emoji: '🌿', order: 1,
  },
  {
    name: 'Kew',
    description: 'Large and juicy with a tangy edge. A good fit for juice and processing.',
    tags:  ['Juicy', 'Tangy', 'Great for juice'],
    color: '#FF8A5C', emoji: '🧃', order: 2,
  },
])
console.log('✅ Varieties seeded')

// ── Admin user ───────────────────────────────────────────
const existing = await Admin.findOne({ email: 'admin@globura.lk' })
if (!existing) {
  await Admin.create({
    email:        'admin@globura.lk',
    passwordHash: await bcrypt.hash('ChangeMe123!', 10),
  })
  console.log('✅ Admin created  →  admin@globura.lk / ChangeMe123!')
} else {
  console.log('ℹ️  Admin already exists — skipped')
}

await mongoose.disconnect()
console.log('🌿 Seed complete')

