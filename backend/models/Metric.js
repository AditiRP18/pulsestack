const mongoose = require('mongoose');

// Metric schema representing a single telemetry datapoint
const MetricSchema = new mongoose.Schema({
  service: { type: String, required: true, index: true },
  cpu_usage: { type: Number, required: true },
  memory_usage: { type: Number, required: true },
  request_rate: { type: Number, required: true },
  error_rate: { type: Number, required: true },
  response_time: { type: Number, required: false },
  timestamp: { type: Date, required: true, index: true },
});

module.exports = mongoose.model('Metric', MetricSchema);

