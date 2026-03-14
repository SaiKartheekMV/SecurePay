# BlockShield AI Frontend

This frontend is a Next.js App Router application for the live fraud detection system. It connects to the real backend on port `8000`, which in turn calls the AI engine on port `8001`.

## Features

- Live dashboard backed by `/analytics/dashboard`
- Real transaction submission to `/transactions/`
- Alerts queue with acknowledgement support
- Transaction list and detail views
- Charts powered by `recharts`
- Polling via `swr`

## Setup

1. Copy `.env.local.example` to `.env.local`
2. Keep this value unless your backend is on a different host:
   `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000`
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the backend:
   ```bash
   cd backend
   .\venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
   ```
5. Start the AI engine:
   ```bash
   cd ai-engine
   .\venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8001
   ```
6. Start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```
7. Open `http://localhost:3000`

## Connection Checklist

If the frontend cannot reach the backend, verify:

1. The backend is running on `127.0.0.1:8000`
2. The AI engine is running on `127.0.0.1:8001`
3. `.env.local` contains the correct `NEXT_PUBLIC_API_URL`
4. The backend `.env` includes `http://localhost:3000` or `http://127.0.0.1:3000` in `ALLOWED_ORIGINS`

## Notes

- The frontend uses real API calls only; there is no dummy data path.
- Alerts and dashboard data are refreshed on polling intervals from the frontend config.
