const axios = require('axios');

const BACKEND_URL = process.env.BACKEND_URL || 'http://127.0.0.1:4000/metrics';
const SERVICE_NAME = 'payments-service';

function generateMetric() {
  const now = new Date().toISOString();
  return {
    service: SERVICE_NAME,
    cpu_usage: 20 + Math.random() * 50,
    memory_usage: 40 + Math.random() * 40,
    request_rate: 80 + Math.floor(Math.random() * 120),
    error_rate: Math.random() < 0.95 ? Math.random() * 0.02 : 0.06 + Math.random() * 0.08,
    response_time: 80 + Math.random() * 180,
    timestamp: now,
  };
}

async function sendMetric() {
  const metric = generateMetric();
  try {
    await axios.post(BACKEND_URL, metric);
    console.log(`[${SERVICE_NAME}] sent metric at ${metric.timestamp}`);
  } catch (err) {
    console.error(`[${SERVICE_NAME}] failed to send metric`, err.message);
  }
}

console.log(`Starting simulator for ${SERVICE_NAME} -> ${BACKEND_URL}`);
setInterval(sendMetric, 3000 + Math.random() * 2000);

