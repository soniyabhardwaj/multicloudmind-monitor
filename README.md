# MultiCloudMind Monitor

An AI-Powered Multi-Cloud Monitoring, Prediction, and Cost Optimization Platform across **AWS**, **Microsoft Azure**, and **Google Cloud Platform (GCP)**.

## Project Structure

```text
multicloudmind-monitor/
├── frontend/       # React + Vite interactive dashboard
├── backend/        # (Planned) Node.js + Express API & cloud collectors
└── ml-service/     # (Planned) Python + Scikit-learn prediction & anomaly service
```

## Run the Frontend Locally

```bash
cd frontend
npm install
npm run dev
```

By default, the dashboard runs in **Demo Mode (Mock Data)** so you can explore all charts, AI forecasts, anomaly alerts, and cost optimization recommendations immediately. Once your Express backend is running on `http://localhost:5000/api`, the frontend automatically switches to **Live Backend Connected** mode.
