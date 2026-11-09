import mongoose from 'mongoose'

const varietySchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, required: true },
  tags:        [String],
  color:       { type: String, default: '#FFC93C' },
  emoji:       { type: String, default: '🍍' },
  order:       { type: Number, default: 0 },
}, { timestamps: true })

export default mongoose.model('Variety', varietySchema)

