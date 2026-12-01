import mongoose from 'mongoose';
const { Schema } = mongoose;
const variant = new Schema({ name: { type: String, required: true }, price: { type: Number, min: 0, required: true }, note: String, qty: String, points: { type: [String], default: undefined } }, { _id: false });
const textPair = new Schema({ title: String, text: String }, { _id: false });
const gallery = new Schema({ src: String, alt: String, caption: String, ratio: String, w: Number, h: Number }, { _id: false });
const faq = new Schema({ q: String, a: String }, { _id: false });
const schema = new Schema({
  slug: { type: String, required: true, unique: true, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  name: { type: String, required: true }, category: { type: String, required: true }, short: String, headline: String, sub: String, intro: String,
  startingPrice: { type: Number, required: true, min: 0 }, variantLabel: String, image: String, altImage: String, heroAlt: String,
  variants: [variant], features: [textPair], included: [String], galleryTitle: String, galleryText: String, gallery: [gallery],
  stepsTitle: String, steps: [textPair], applications: [String], custom: String, support: String, faqs: [faq], dark: Boolean,
  sortOrder: { type: Number, default: 0 }
}, { timestamps: true });
export default mongoose.model('Product', schema);
