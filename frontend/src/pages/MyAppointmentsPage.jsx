import { useState } from 'react';
import AppointmentCard from '../components/AppointmentCard';
import { loadAppointments, saveAppointments } from '../data/mockData';

const STATUS_OPTIONS = [
  'all',
  'booked',
  'checked-in',
  'in-consultation',
  'completed',
  'cancelled',
];

const VISIT_TYPE_OPTIONS = ['all', 'in-person', 'video'];

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState(() => loadAppointments());
  const [statusFilter, setStatusFilter] = useState('all');
  const [visitTypeFilter, setVisitTypeFilter] = useState('all');

  const handleCancel = (appointmentNo) => {
    const updated = appointments.map((appt) =>
      appt.appointmentNo === appointmentNo
        ? { ...appt, status: 'cancelled' }
        : appt
    );
    setAppointments(updated);
    saveAppointments(updated);
  };

  const filteredAppointments = appointments.filter((appt) => {
    const matchesStatus = statusFilter === 'all' || appt.status === statusFilter;
    const matchesVisitType =
      visitTypeFilter === 'all' || appt.visitType === visitTypeFilter;
    return matchesStatus && matchesVisitType;
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Appointments</h1>
        <p className="muted-text">
          View your scheduled consultations or cancel upcoming booked visits.
        </p>
      </div>

      <div className="filters-bar">
        <label className="filter-field">
          <span>Status</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Statuses' : status}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>Visit Type</span>
          <select
            value={visitTypeFilter}
            onChange={(e) => setVisitTypeFilter(e.target.value)}
          >
            {VISIT_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type}>
                {type === 'all' ? 'All Visit Types' : type}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredAppointments.length === 0 ? (
        <p className="muted-text">No appointments match the selected filters.</p>
      ) : (
        <div className="appointments-grid">
          {filteredAppointments.map((appt) => (
            <AppointmentCard
              key={appt.appointmentNo}
              appointmentNo={appt.appointmentNo}
              doctorName={appt.doctorName}
              date={appt.date}
              timeSlot={appt.timeSlot}
              visitType={appt.visitType}
              status={appt.status}
              fee={appt.fee}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
