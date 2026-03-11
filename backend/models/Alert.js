const mongoose = require('mongoose');

// Alert schema representing an anomaly detected by the analytics engine
const AlertSchema = new mongoose.Schema({
  service: { type: String, required: true, index: true },
  anomaly: { type: Boolean, default: true },
  reason: { type: String, required: true },
  metricSnapshot: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now, index: true },
});

module.exports = mongoose.model('Alert', AlertSchema);

