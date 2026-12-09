import mongoose from 'mongoose';
export async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri && process.env.NODE_ENV === 'production') {
    throw new Error('MONGODB_URI is required in production.');
  }

  await mongoose.connect(uri || 'mongodb://127.0.0.1:27017/unbox_unusual', { serverSelectionTimeoutMS: 10000 });
  console.log('MongoDB connected.');
}
