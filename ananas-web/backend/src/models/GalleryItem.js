import mongoose from 'mongoose'

const galleryItemSchema = new mongoose.Schema({
  title:    { type: String },
  imageUrl: { type: String, required: true },
  category: { type: String, enum: ['field','harvest','packing','product','people'] },
  alt:      { type: String, required: true },
}, { timestamps: true })

export default mongoose.model('GalleryItem', galleryItemSchema)

