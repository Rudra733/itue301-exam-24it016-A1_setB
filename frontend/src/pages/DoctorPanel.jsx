import { useCallback, useEffect, useState } from 'react';
import { API_BASE_URL } from '../api';
import { useAuth } from '../context/AuthContext';

const NEXT_STATUS_LABEL = {
  booked: 'Check In',
  'checked-in': 'Start Consultation',
  'in-consultation': 'Mark Completed',
};

export default function DoctorPanel() {
  const { token, user } = useAuth();
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState('');

  const fetchDoctorBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/appointments/doctor`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to load doctor bookings.');
      }
      setDoctor(data.doctor);
      setAppointments(Array.isArray(data.appointments) ? data.appointments : []);
    } catch (err) {
      setError(err.message || 'Unable to load doctor bookings.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchDoctorBookings();
    }
  }, [token, fetchDoctorBookings]);

  const handleAdvanceStatus = async (appointmentId) => {
    setUpdatingId(appointmentId);
    setError('');
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/v1/appointments/${appointmentId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to update status.');
      }

      setAppointments((prev) =>
        prev.map((appt) =>
          appt._id === appointmentId
            ? { ...appt, status: data.appointment.status }
            : appt
        )
      );
    } catch (err) {
      setError(err.message || 'Unable to advance appointment status.');
    } finally {
      setUpdatingId('');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Doctor Panel — {doctor?.name || user?.name || 'Doctor'}</h1>
        <p className="muted-text">
          {doctor?.specialization ? `${doctor.specialization} · ` : ''}
          Manage patient visit statuses (booked → checked-in → in-consultation → completed).
        </p>
      </div>

      {loading && <p className="loading-text">Loading bookings...</p>}
      {!loading && error && <div className="error-banner">{error}</div>}

      {!loading && !error && appointments.length === 0 && (
        <div className="form-card" style={{ maxWidth: '100%' }}>
          <p className="muted-text" style={{ marginBottom: 0 }}>
            No appointments booked yet.
          </p>
        </div>
      )}

      {!loading && appointments.length > 0 && (
        <div className="appointments-grid">
          {appointments.map((appt) => {
            const nextLabel = NEXT_STATUS_LABEL[appt.status];
            const dateStr = appt.date ? String(appt.date).slice(0, 10) : '';
            return (
              <div key={appt._id} className="appointment-card">
                <div className="card-header">
                  <span className="appointment-no">{appt.appointmentNo}</span>
                  <span className={`status-badge status-${appt.status}`}>
                    {appt.status}
                  </span>
                </div>
                <h3 style={{ margin: '0.4rem 0 0.2rem' }}>
                  {appt.patientId?.name || 'Patient'}
                </h3>
                <p className="muted-text" style={{ margin: '0 0 0.6rem', fontSize: '0.85rem' }}>
                  {appt.patientId?.email || ''} {appt.patientId?.phone ? `· ${appt.patientId.phone}` : ''}
                </p>
                <div className="card-meta">
                  <span>Date: {dateStr}</span>
                  <span>Slot: {appt.timeSlot}</span>
                  <span>Type: {appt.visitType}</span>
                  <span>Fee: ₹{appt.fee}</span>
                </div>
                {nextLabel && (
                  <div style={{ marginTop: '0.85rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={updatingId === appt._id}
                      onClick={() => handleAdvanceStatus(appt._id)}
                    >
                      {updatingId === appt._id ? 'Updating...' : nextLabel}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
