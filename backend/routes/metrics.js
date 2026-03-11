const express = require('express');
const router = express.Router();
const metricsController = require('../controllers/metricsController');

// POST /metrics - receive telemetry data
router.post('/', metricsController.createMetric);

// GET /metrics - all metrics
router.get('/', metricsController.getAllMetrics);

// GET /metrics/latest - latest metric per service
router.get('/latest', metricsController.getLatestMetrics);

// GET /metrics/service/:serviceName - metrics for a specific service
router.get('/service/:serviceName', metricsController.getMetricsByService);

module.exports = router;

