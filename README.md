## PulseStack – Distributed Telemetry Monitoring System

PulseStack simulates a modern observability stack (similar to Prometheus or Datadog) for collecting, storing, analyzing, and visualizing telemetry from distributed services.

### Project Structure

- **backend**: Node.js + Express API, MongoDB metrics storage, integration with analytics.
- **analytics**: Python microservice (Flask) performing anomaly detection on metrics.
- **frontend**: React + Vite + Recharts dashboard for real-time visualization.
- **simulators**: Node.js scripts simulating three services sending metrics every few seconds.

### Prerequisites

- Node.js (v18+ recommended)
- npm
- Python 3.10+
- MongoDB running locally at `mongodb://127.0.0.1:27017`

---

## 1. Backend – Telemetry Collector API

Location: `backend`

### Install dependencies

```bash
cd pulsestack/backend
npm install
```

### Run the backend

```bash
npm start
```

The backend will start on `http://localhost:4000`.

#### Key endpoints

- **POST** `/metrics` – receive telemetry datapoints from services.
- **GET** `/metrics` – list all metrics (limited to latest 1000).
- **GET** `/metrics/service/:serviceName` – metrics for a specific service.
- **GET** `/metrics/latest` – latest metric per service.
- **GET** `/alerts` – recent anomaly alerts.

---

## 2. Analytics – Python Anomaly Detection Service

Location: `analytics`

### Install dependencies

```bash
cd pulsestack/analytics
pip install -r requirements.txt
```

### Run the analytics service

```bash
python anomaly_detector.py
```

The analytics service listens on `http://localhost:5001`.

The backend calls `POST /analyze` with metric JSON and receives:

```json
{
  "service": "auth-service",
  "anomaly": true,
  "reason": "CPU spike detected (> 80%)",
  "evaluated_at": "2026-03-11T10:00:00Z"
}
```

---

## 3. Frontend – Dashboard

Location: `frontend`

### Install dependencies

```bash
cd pulsestack/frontend
npm install
```

### Run the frontend

```bash
npm start
```

The dashboard is served by Vite on `http://localhost:3000`.

Features:

- Service selector to filter metrics by service or show all.
- Line charts for:
  - CPU usage
  - Memory usage
  - Request rate
  - Error rate
- Alerts panel showing recent anomalies produced by the analytics service.

The frontend polls the backend every few seconds for `/metrics` and `/alerts`.

---

## 4. Telemetry Simulators

Location: `simulators`

Simulated services:

- `auth-service`
- `payments-service`
- `search-service`

Each simulator sends metrics every 3–5 seconds to `POST /metrics`.

### Install dependencies

```bash
cd pulsestack/simulators
npm install
```

### Run all simulators in parallel

```bash
npm start
```

You can also run them individually:

```bash
npm run auth
npm run payments
npm run search
```

Environment variable `BACKEND_URL` can override the backend metrics endpoint (defaults to `http://127.0.0.1:4000/metrics`).

---

## 5. Typical Local Workflow

1. **Start MongoDB** locally.
2. **Start analytics service**:
   - `cd pulsestack/analytics`
   - `python anomaly_detector.py`
3. **Start backend**:
   - `cd pulsestack/backend`
   - `npm install` (first time)
   - `npm start`
4. **Start simulators**:
   - `cd pulsestack/simulators`
   - `npm install` (first time)
   - `npm start`
5. **Start frontend dashboard**:
   - `cd pulsestack/frontend`
   - `npm install` (first time)
   - `npm start`

Then open `http://localhost:3000` in your browser to view PulseStack.

