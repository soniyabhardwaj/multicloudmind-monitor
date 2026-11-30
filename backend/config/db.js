import mongoose from 'mongoose';

let dbConnected = false;

export async function connectDatabase() {
  const uri = process.env.MONGO_URI?.trim();
  if (!uri) {
    console.log('[DB] MONGO_URI not set -> running in In-Memory Store mode.');
    dbConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri);
    dbConnected = true;
    console.log('[DB] Connected to MongoDB successfully.');
    return true;
  } catch (error) {
    console.warn('[DB] MongoDB connection failed, falling back to In-Memory Store:', error.message);
    dbConnected = false;
    return false;
  }
}

export function isDatabaseConnected() {
  return dbConnected;
}
