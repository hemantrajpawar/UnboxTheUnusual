import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, maxlength: 200 },
  phone: { type: String, trim: true, maxlength: 30, default: '' },
  product: { type: String, trim: true, maxlength: 100, default: '' },
  message: { type: String, required: true, trim: true, maxlength: 2000 },
  status: { type: String, enum: ['new','contacted','closed'], default: 'new' },
  emailStatus: { type: String, enum: ['not_configured','pending','sent','failed'], default: 'not_configured' }
}, { timestamps: true });
export default mongoose.model('Enquiry', schema);
