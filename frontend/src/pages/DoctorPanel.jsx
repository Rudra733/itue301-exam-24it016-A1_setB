import { useState } from 'react';
import { loadAppointments } from '../data/mockData';

export default function DoctorPanel() {
  const [queue] = useState(() => loadAppointments());

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Doctor Panel</h1>
        <p className="muted-text">
          Lazy-loaded workspace for doctors to manage patient visit statuses.
        </p>
      </div>

      <div className="table-card">
        <table className="queue-table">
          <thead>
            <tr>
              <th>Appointment No</th>
              <th>Date</th>
              <th>Time Slot</th>
              <th>Visit Type</th>
              <th>Status</th>
              <th>Fee</th>
            </tr>
          </thead>
          <tbody>
            {queue.map((item) => (
              <tr key={item.appointmentNo}>
                <td>{item.appointmentNo}</td>
                <td>{item.date}</td>
                <td>{item.timeSlot}</td>
                <td>{item.visitType}</td>
                <td>{item.status}</td>
                <td>₹{item.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
