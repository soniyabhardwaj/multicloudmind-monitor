# MultiCloudMind Monitor

An AI-Powered Multi-Cloud Monitoring, Prediction, and Cost Optimization Platform across **AWS**, **Microsoft Azure**, and **Google Cloud Platform (GCP)**.

## Project Structure

```text
multicloudmind-monitor/
├── frontend/       # React + Vite interactive dashboard (Port 5173)
├── backend/        # Node.js + Express API, MongoDB models & cloud normalizer (Port 5000)
└── ml-service/     # (Planned) Python + Scikit-learn prediction & anomaly service (Port 8000)
```

## Run Locally (Frontend + Backend Connected)

### 1. Start the Backend (Port 5000)
```bash
cd backend
npm install
npm start
```
> By default, the backend runs with an **In-Memory Store** and simulated AWS/Azure/GCP payloads so it works immediately. To persist data in **MongoDB Atlas**, create `backend/.env` (from `backend/.env.example`) and add your `MONGO_URI`.

### 2. Start the Frontend (Port 5173)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`. When the backend is running on port `5000`, the sidebar badge switches from **Demo Mode** to **Live Backend Connected**.
