import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name: { type: String, required: true, unique: true }, image: { type: String, required: true }, available: { type: Boolean, default: false }, sortOrder: { type: Number, default: 0 } }, { timestamps: true });
export default mongoose.model('Category', schema);
