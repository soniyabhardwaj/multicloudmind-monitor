# MultiCloudMind Monitor

An AI-Powered Multi-Cloud Monitoring, Prediction, and Cost Optimization Platform across **AWS**, **Microsoft Azure**, and **Google Cloud Platform (GCP)**.

## Project Structure

```text
multicloudmind-monitor/
├── frontend/       # React + Vite interactive dashboard (Vercel-ready)
├── backend/        # Node.js + Express API, Supabase/MongoDB store & cloud normalizer
└── ml-service/     # (Planned) Python + Scikit-learn prediction & anomaly service
```

## Database Setup (Supabase)
1. Create a free project on [Supabase](https://supabase.com).
2. Open **SQL Editor** and run `backend/supabase/schema.sql`.
3. Copy `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` from **Project Settings -> API** into `backend/.env`.

## Run Locally
### 1. Backend (Port 5000)
```bash
cd backend
npm install
npm start
```

### 2. Frontend (Port 5173)
```bash
cd frontend
npm install
npm run dev
```

## Deploy Frontend on Vercel
1. Import this GitHub repository on [Vercel](https://vercel.com).
2. Set **Root Directory** to `frontend`.
3. Add Environment Variable `VITE_API_BASE_URL` pointing to your deployed backend URL (e.g. `https://your-backend.onrender.com/api`).
4. Deploy!
