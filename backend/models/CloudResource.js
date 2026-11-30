import mongoose from 'mongoose';

const cloudResourceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    provider: { type: String, enum: ['AWS', 'Azure', 'GCP'], required: true },
    service: { type: String, required: true },
    region: { type: String, required: true },
    cpu: { type: Number, required: true, min: 0, max: 100 },
    memory: { type: Number, required: true, min: 0, max: 100 },
    dailyCost: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ['healthy', 'warning', 'idle'], required: true },
  },
  { timestamps: true }
);

export const CloudResource = mongoose.model('CloudResource', cloudResourceSchema);
