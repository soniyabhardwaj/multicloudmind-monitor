import mongoose from 'mongoose';

const anomalyAlertSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    provider: { type: String, enum: ['AWS', 'Azure', 'GCP'], required: true },
    resource: { type: String, required: true },
    title: { type: String, required: true },
    detail: { type: String, required: true },
    severity: { type: String, enum: ['high', 'medium', 'low'], required: true },
    time: { type: String, required: true },
  },
  { timestamps: true }
);

export const AnomalyAlert = mongoose.model('AnomalyAlert', anomalyAlertSchema);
