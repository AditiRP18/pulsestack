import React, { useEffect, useState } from 'react';
import ServiceSelector from './components/ServiceSelector.jsx';
import MetricCharts from './components/MetricCharts.jsx';
import AlertsPanel from './components/AlertsPanel.jsx';

const API_BASE = 'http://localhost:4000';

export default function App() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState('all');
  const [metrics, setMetrics] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // Fetch initial list of services + metrics and alerts, then poll
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metricsRes, alertsRes] = await Promise.all([
          fetch(`${API_BASE}/metrics`),
          fetch(`${API_BASE}/alerts`),
        ]);
        const metricsData = await metricsRes.json();
        const alertsData = await alertsRes.json();
        setMetrics(metricsData);
        setAlerts(alertsData);
        const uniqueServices = Array.from(
          new Set(metricsData.map((m) => m.service))
        );
        setServices(uniqueServices);
      } catch (err) {
        console.error('Error fetching initial data', err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredMetrics =
    selectedService === 'all'
      ? metrics
      : metrics.filter((m) => m.service === selectedService);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>PulseStack</h1>
        <p>Distributed Telemetry Monitoring System</p>
      </header>
      <main className="app-main">
        <section className="top-panel">
          <div>
            <h2>System Overview</h2>
            <p>
              Live metrics and anomaly alerts from simulated distributed
              services.
            </p>
          </div>
          <ServiceSelector
            services={services}
            selectedService={selectedService}
            onChange={setSelectedService}
          />
        </section>

        <section className="content-grid">
          <div className="charts-panel">
            <MetricCharts metrics={filteredMetrics} />
          </div>
          <div className="alerts-panel">
            <AlertsPanel alerts={alerts} />
          </div>
        </section>
      </main>
    </div>
  );
}

