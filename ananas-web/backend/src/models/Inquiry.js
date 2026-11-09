import mongoose from 'mongoose'

const inquirySchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  company:  { type: String, trim: true },
  email:    { type: String, required: true, lowercase: true },
  phone:    { type: String },
  interest: { type: String, enum: ['Fresh','Processed','Export','Partnership'], required: true },
  quantity: { type: String },
  message:  { type: String },
  status:   { type: String, enum: ['NEW','REPLIED','CLOSED'], default: 'NEW' },
}, { timestamps: true })

export default mongoose.model('Inquiry', inquirySchema)

