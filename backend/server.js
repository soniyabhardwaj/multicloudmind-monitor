import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import cron from 'node-cron';
import { connectDatabase } from './config/db.js';
import apiRouter from './routes/api.js';
import { collectAndNormalizeCloudData } from './services/cloudCollector.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'MultiCloudMind Monitor Backend API is running.' });
});

app.use('/api', apiRouter);

async function startServer() {
  await connectDatabase();
  await collectAndNormalizeCloudData();

  // Refresh simulated/live cloud metrics every 30 seconds
  cron.schedule('*/30 * * * * *', async () => {
    await collectAndNormalizeCloudData();
  });

  app.listen(PORT, () => {
    console.log(`[Server] MultiCloudMind Backend listening on http://localhost:${PORT}`);
  });
}

startServer();
