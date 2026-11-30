import { isDatabaseConnected } from '../config/db.js';
import { AnomalyAlert } from '../models/AnomalyAlert.js';
import { CloudResource } from '../models/CloudResource.js';
import { CostRecommendation } from '../models/CostRecommendation.js';

const memoryStore = {
  resources: [],
  anomalies: [],
  recommendations: [],
  utilizationSeries: [
    { label: 'Mon', AWS: 54, Azure: 42, GCP: 48 },
    { label: 'Tue', AWS: 59, Azure: 46, GCP: 52 },
    { label: 'Wed', AWS: 67, Azure: 51, GCP: 60 },
    { label: 'Thu', AWS: 63, Azure: 49, GCP: 58 },
    { label: 'Fri', AWS: 76, Azure: 58, GCP: 71 },
    { label: 'Sat', AWS: 48, Azure: 39, GCP: 45 },
    { label: 'Sun', AWS: 55, Azure: 44, GCP: 51 },
  ],
  costForecast: [
    { day: 'Day 1', actual: 152, predicted: null },
    { day: 'Day 3', actual: 158, predicted: null },
    { day: 'Day 5', actual: 164, predicted: null },
    { day: 'Day 7', actual: 161, predicted: null },
    { day: 'Day 9', actual: 173, predicted: null },
    { day: 'Day 11', actual: 219, predicted: null, anomaly: true },
    { day: 'Day 13', actual: 170, predicted: 170 },
    { day: 'Day 15 (AI)', actual: null, predicted: 176 },
    { day: 'Day 17 (AI)', actual: null, predicted: 182 },
    { day: 'Day 19 (AI)', actual: null, predicted: 188 },
    { day: 'Day 21 (AI)', actual: null, predicted: 194 },
  ],
};

function filterProvider(items, provider) {
  if (!provider || provider === 'ALL') return items;
  return items.filter((item) => item.provider === provider);
}

export async function saveResources(normalizedResources) {
  if (isDatabaseConnected()) {
    for (const resource of normalizedResources) {
      await CloudResource.findOneAndUpdate({ id: resource.id }, resource, {
        upsert: true,
        new: true,
      });
    }
    return;
  }
  memoryStore.resources = normalizedResources;
}

export async function saveAnomalies(anomalies) {
  if (isDatabaseConnected()) {
    for (const alert of anomalies) {
      await AnomalyAlert.findOneAndUpdate({ id: alert.id }, alert, {
        upsert: true,
        new: true,
      });
    }
    return;
  }
  memoryStore.anomalies = anomalies;
}

export async function saveRecommendations(recommendations) {
  if (isDatabaseConnected()) {
    for (const rec of recommendations) {
      await CostRecommendation.findOneAndUpdate({ id: rec.id }, rec, {
        upsert: true,
        new: true,
      });
    }
    return;
  }
  memoryStore.recommendations = recommendations;
}

export async function getResources(provider = 'ALL') {
  if (isDatabaseConnected()) {
    const query = provider && provider !== 'ALL' ? { provider } : {};
    return CloudResource.find(query).lean();
  }
  return filterProvider(memoryStore.resources, provider);
}

export async function getAnomalies(provider = 'ALL') {
  if (isDatabaseConnected()) {
    const query = provider && provider !== 'ALL' ? { provider } : {};
    return AnomalyAlert.find(query).lean();
  }
  return filterProvider(memoryStore.anomalies, provider);
}

export async function getRecommendations(provider = 'ALL') {
  if (isDatabaseConnected()) {
    const query = provider && provider !== 'ALL' ? { provider } : {};
    return CostRecommendation.find(query).lean();
  }
  return filterProvider(memoryStore.recommendations, provider);
}

export function getUtilizationSeries(range = '7D') {
  const multiplier = range === '24H' ? 0.94 : range === '30D' ? 1.07 : 1;
  return memoryStore.utilizationSeries.map((point) => ({
    ...point,
    AWS: Math.min(98, Math.round(point.AWS * multiplier)),
    Azure: Math.min(98, Math.round(point.Azure * multiplier)),
    GCP: Math.min(98, Math.round(point.GCP * multiplier)),
  }));
}

export function getCostForecast() {
  return memoryStore.costForecast;
}
