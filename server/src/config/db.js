import mongoose from 'mongoose';
export async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/unbox_unusual', { serverSelectionTimeoutMS: 10000 });
  console.log('MongoDB connected.');
}
