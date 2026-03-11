import React from 'react';

export default function AlertsPanel({ alerts }) {
  return (
    <div className="alerts">
      <h2>Alerts</h2>
      {alerts.length === 0 ? (
        <p className="muted">No recent anomalies detected.</p>
      ) : (
        <ul className="alerts-list">
          {alerts.map((a) => (
            <li key={a._id} className="alert-item">
              <div className="alert-header">
                <span className="alert-service">{a.service}</span>
                <span className="alert-time">
                  {new Date(a.createdAt).toLocaleTimeString()}
                </span>
              </div>
              <div className="alert-reason">{a.reason}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

