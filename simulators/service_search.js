const axios = require('axios');

const BACKEND_URL = process.env.BACKEND_URL || 'http://127.0.0.1:4000/metrics';
const SERVICE_NAME = 'search-service';

function generateMetric() {
  const now = new Date().toISOString();
  return {
    service: SERVICE_NAME,
    cpu_usage: 25 + Math.random() * 55,
    memory_usage: 30 + Math.random() * 55,
    request_rate: 200 + Math.floor(Math.random() * 300),
    error_rate: Math.random() < 0.9 ? Math.random() * 0.015 : 0.07 + Math.random() * 0.05,
    response_time: 40 + Math.random() * 120,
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

