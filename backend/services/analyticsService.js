const axios = require('axios');

// Simple wrapper around the Python analytics microservice
// The URL can be configured via ANALYTICS_URL env var.
const ANALYTICS_URL = process.env.ANALYTICS_URL || 'http://127.0.0.1:5001/analyze';

async function analyzeMetric(metric) {
  try {
    const { data } = await axios.post(ANALYTICS_URL, metric, {
      timeout: 2000,
    });
    return data;
  } catch (err) {
    console.error('Analytics service error:', err.message);
    // Fail-open: return no anomaly if analytics is unavailable
    return { service: metric.service, anomaly: false, reason: 'analytics_unavailable' };
  }
}

module.exports = {
  analyzeMetric,
};

