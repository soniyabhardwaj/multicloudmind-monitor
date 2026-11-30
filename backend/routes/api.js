import axios from 'axios';
import express from 'express';
import { isDatabaseConnected } from '../config/db.js';
import {
  getAnomalies,
  getCostForecast,
  getRecommendations,
  getResources,
  getUtilizationSeries,
} from '../services/store.js';

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: isDatabaseConnected() ? 'mongodb' : 'in-memory',
    timestamp: new Date().toISOString(),
  });
});

router.get('/dashboard/summary', async (req, res) => {
  const provider = req.query.provider || 'ALL';
  const resources = await getResources(provider);
  const totalDailyCost = resources.reduce((sum, r) => sum + r.dailyCost, 0);

  res.json({
    provider,
    totalResources: resources.length,
    totalDailyCost: Number(totalDailyCost.toFixed(2)),
    resources,
  });
});

router.get('/metrics', async (req, res) => {
  const range = req.query.range || '7D';
  res.json({
    range,
    utilizationSeries: getUtilizationSeries(range),
  });
});

router.get('/predictions', async (req, res) => {
  const provider = req.query.provider || 'ALL';
  const anomalies = await getAnomalies(provider);
  let costForecast = getCostForecast();

  // Optional integration: if Python ML service is running, fetch live ML predictions
  const mlUrl = process.env.ML_SERVICE_URL?.trim();
  if (mlUrl) {
    try {
      const mlResponse = await axios.post(
        `${mlUrl}/predict`,
        { provider, history: costForecast },
        { timeout: 1200 }
      );
      if (Array.isArray(mlResponse.data?.costForecast)) {
        costForecast = mlResponse.data.costForecast;
      }
    } catch {
      // Python ML service not started yet -> use backend baseline forecast
    }
  }

  res.json({
    provider,
    costForecast,
    anomalies,
  });
});

router.get('/recommendations', async (req, res) => {
  const provider = req.query.provider || 'ALL';
  const recommendations = await getRecommendations(provider);
  res.json({
    provider,
    recommendations,
  });
});

export default router;
