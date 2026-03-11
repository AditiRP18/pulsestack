const axios = require('axios');

const BACKEND_URL = process.env.BACKEND_URL || 'http://127.0.0.1:4000/metrics';
const SERVICE_NAME = 'auth-service';

function generateMetric() {
  const now = new Date().toISOString();
  return {
    service: SERVICE_NAME,
    cpu_usage: 30 + Math.random() * 60,
    memory_usage: 35 + Math.random() * 50,
    request_rate: 150 + Math.floor(Math.random() * 200),
    error_rate: Math.random() < 0.9 ? Math.random() * 0.03 : 0.1 + Math.random() * 0.1,
    response_time: 50 + Math.random() * 150,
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

