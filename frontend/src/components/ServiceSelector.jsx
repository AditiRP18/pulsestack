import React from 'react';

export default function ServiceSelector({ services, selectedService, onChange }) {
  return (
    <div className="service-selector">
      <label htmlFor="service-select">Service:</label>
      <select
        id="service-select"
        value={selectedService}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="all">All services</option>
        {services.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}

