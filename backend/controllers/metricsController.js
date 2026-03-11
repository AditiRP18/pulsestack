const Metric = require('../models/Metric');
const Alert = require('../models/Alert');
const { analyzeMetric } = require('../services/analyticsService');

// Basic validation of incoming metric payload
function validateMetricPayload(payload) {
  const requiredFields = [
    'service',
    'cpu_usage',
    'memory_usage',
    'request_rate',
    'error_rate',
    'timestamp',
  ];

  for (const field of requiredFields) {
    if (payload[field] === undefined || payload[field] === null) {
      return `Missing required field: ${field}`;
    }
  }
  return null;
}

exports.createMetric = async (req, res) => {
  const error = validateMetricPayload(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const metric = await Metric.create({
      service: req.body.service,
      cpu_usage: req.body.cpu_usage,
      memory_usage: req.body.memory_usage,
      request_rate: req.body.request_rate,
      error_rate: req.body.error_rate,
      response_time: req.body.response_time,
      timestamp: new Date(req.body.timestamp),
    });

    // Asynchronously analyze the metric and store an alert if needed
    (async () => {
      const analysis = await analyzeMetric(metric.toObject());
      if (analysis && analysis.anomaly) {
        await Alert.create({
          service: analysis.service || metric.service,
          anomaly: true,
          reason: analysis.reason || 'Unknown anomaly',
          metricSnapshot: metric.toObject(),
        });
      }
    })().catch((e) => console.error('Error during async analytics:', e));

    return res.status(201).json(metric);
  } catch (err) {
    console.error('Error saving metric:', err);
    return res.status(500).json({ error: 'Failed to save metric' });
  }
};

exports.getAllMetrics = async (req, res) => {
  try {
    const metrics = await Metric.find().sort({ timestamp: 1 }).limit(1000);
    return res.json(metrics);
  } catch (err) {
    console.error('Error fetching metrics:', err);
    return res.status(500).json({ error: 'Failed to fetch metrics' });
  }
};

exports.getMetricsByService = async (req, res) => {
  try {
    const { serviceName } = req.params;
    const metrics = await Metric.find({ service: serviceName })
      .sort({ timestamp: 1 })
      .limit(1000);
    return res.json(metrics);
  } catch (err) {
    console.error('Error fetching service metrics:', err);
    return res.status(500).json({ error: 'Failed to fetch service metrics' });
  }
};

exports.getLatestMetrics = async (req, res) => {
  try {
    // Aggregation to get latest metric per service
    const latest = await Metric.aggregate([
      { $sort: { service: 1, timestamp: -1 } },
      {
        $group: {
          _id: '$service',
          doc: { $first: '$$ROOT' },
        },
      },
      { $replaceRoot: { newRoot: '$doc' } },
    ]);
    return res.json(latest);
  } catch (err) {
    console.error('Error fetching latest metrics:', err);
    return res.status(500).json({ error: 'Failed to fetch latest metrics' });
  }
};

