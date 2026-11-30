import mongoose from 'mongoose';

const costRecommendationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    provider: { type: String, enum: ['AWS', 'Azure', 'GCP'], required: true },
    resource: { type: String, required: true },
    issue: { type: String, required: true },
    action: { type: String, required: true },
    monthlySavings: { type: Number, required: true },
    impact: { type: String, required: true },
  },
  { timestamps: true }
);

export const CostRecommendation = mongoose.model('CostRecommendation', costRecommendationSchema);
