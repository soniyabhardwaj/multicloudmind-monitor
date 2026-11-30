# MultiCloudMind Monitor

An AI-Powered Multi-Cloud Monitoring, Prediction, and Cost Optimization Platform across **AWS**, **Microsoft Azure**, and **Google Cloud Platform (GCP)**.

---

## 🌟 Key Features
- **Multi-Cloud Data Normalizer**: Standardizes disparate metrics, instance models, and billing formats from AWS, Azure, and GCP into a single schema.
- **Real AWS CloudWatch & EC2 Live Ingestion**: Dynamically fetches real EC2 instances, CPU utilization, network traffic, and cost estimates using `@aws-sdk`.
- **Supabase Cloud Persistence**: Automatic schema migrations, periodic metric snapshotting, and cloud sync.
- **Automated Anomaly Detection & Cost Recommendations**: Identifies idle instances, CPU saturation, and egress cost spikes with immediate remediation advice.
- **Vercel & Render Ready**: Decoupled full-stack architecture built for zero-cost cloud deployment.

---

## 📂 Project Architecture

```text
multicloudmind-monitor/
├── frontend/               # React 19 + Vite + Recharts + Lucide Dashboard (Vercel)
│   ├── src/components/     # SummaryCards, ChartsSection, ResourceTable, AnomalyFeed
│   └── src/services/api.js # Live backend client with automatic resilient fallback
├── backend/                # Node.js + Express API + Cloud Ingestion Engine (Render/Cloud)
│   ├── services/           # awsService.js, cloudCollector.js, cloudNormalizer.js, store.js
│   ├── config/db.js        # Supabase PostgreSQL client (with in-memory fallback)
│   └── supabase/schema.sql # PostgreSQL schema (tables, indexes, RLS policies)
└── README.md
```

---

## 🚀 Quickstart (Local Development)

### 1. Database Setup (Supabase)
1. Create a free project on [Supabase](https://supabase.com).
2. Go to **SQL Editor** and execute `backend/supabase/schema.sql`.
3. In **Project Settings -> API**, copy:
   - `Project URL`
   - `service_role secret key`

### 2. Backend Setup
1. Open terminal:
   ```bash
   cd backend
   npm install
   ```
2. Create `.env` based on `.env.example`:
   ```ini
   PORT=5000
   FRONTEND_URL=*
   SUPABASE_URL=https://<your-project>.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>

   # AWS Live Integration
   USE_MOCK_CLOUD=false
   AWS_REGION=ap-southeast-2
   AWS_ACCESS_KEY_ID=<your-iam-access-key>
   AWS_SECRET_ACCESS_KEY=<your-iam-secret-key>
   ```
3. Start the backend:
   ```bash
   npm start
   ```
   *The backend will automatically start polling your AWS account every 30 seconds and syncing state to Supabase.*

### 3. Frontend Setup
1. In another terminal:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Open [http://localhost:5173](http://localhost:5173). The dashboard will display live metrics directly from your backend and AWS instance!

---

## ☁️ Cloud Deployment Guide

### Deploying Backend to Render (Free)
1. Push your repository to GitHub.
2. Sign up / Log in to [Render](https://render.com).
3. Click **New +** -> **Web Service** -> Connect `multicloudmind-monitor`.
4. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Under **Environment Variables**, add:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `USE_MOCK_CLOUD=false`
   - `AWS_REGION=ap-southeast-2` (or your chosen AWS region)
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`
   - `FRONTEND_URL=*`
6. Click **Deploy**. Note down your service URL (e.g., `https://multicloudmind-api.onrender.com`).

### Deploying Frontend to Vercel (Free)
1. Import repository on [Vercel](https://vercel.com).
2. Set **Root Directory** to `frontend`.
3. In **Environment Variables**, add:
   - `VITE_API_BASE_URL` = `https://<your-render-url>/api`
4. Click **Deploy**.

---

## 🔒 Security Best Practices
- Never commit `.env` or credential files to GitHub (enforced by `.gitignore`).
- For AWS, always use a dedicated IAM user (`multicloud-reader`) restricted strictly to read-only policies:
  - `CloudWatchReadOnlyAccess`
  - `AmazonEC2ReadOnlyAccess`
