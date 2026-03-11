import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

function formatTimestamp(ts) {
  try {
    return new Date(ts).toLocaleTimeString();
  } catch {
    return ts;
  }
}

function buildSeries(metrics) {
  return metrics.map((m) => ({
    ...m,
    timeLabel: formatTimestamp(m.timestamp),
  }));
}

export default function MetricCharts({ metrics }) {
  const data = useMemo(() => buildSeries(metrics), [metrics]);

  return (
    <div className="metric-charts">
      <h2>Telemetry Metrics</h2>
      <div className="chart-grid">
        <ChartCard title="CPU Usage (%)">
          <TimeSeriesChart data={data} dataKey="cpu_usage" />
        </ChartCard>
        <ChartCard title="Memory Usage (%)">
          <TimeSeriesChart data={data} dataKey="memory_usage" />
        </ChartCard>
        <ChartCard title="Request Rate (req/s)">
          <TimeSeriesChart data={data} dataKey="request_rate" />
        </ChartCard>
        <ChartCard title="Error Rate">
          <TimeSeriesChart data={data} dataKey="error_rate" />
        </ChartCard>
      </div>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="chart-card">
      <h3>{title}</h3>
      <div className="chart-inner">{children}</div>
    </div>
  );
}

function TimeSeriesChart({ data, dataKey }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="timeLabel" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke="#4F46E5"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

