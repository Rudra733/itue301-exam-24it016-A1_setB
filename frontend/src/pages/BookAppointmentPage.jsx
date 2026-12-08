import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ALLOWED_TIME_SLOTS,
  MOCK_DOCTORS,
  loadAppointments,
  saveAppointments,
} from '../data/mockData';

export default function BookAppointmentPage() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);

  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState(ALLOWED_TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState('in-person');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let ignore = false;

    async function fetchDoctors() {
      setLoadingDoctors(true);
      try {
        const res = await fetch('/api/v1/doctors');
        if (!res.ok) throw new Error('API unavailable');
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.doctors || [];
        if (!ignore && list.length > 0) {
          setDoctors(list);
          setDoctorId(list[0]._id);
          return;
        }
      } catch {
        // Backend is added in later tasks; fall back to sample doctors for Task 1.
      } finally {
        if (!ignore) setLoadingDoctors(false);
      }

      if (!ignore) {
        setDoctors(MOCK_DOCTORS);
        setDoctorId(MOCK_DOCTORS[0]._id);
      }
    }

    fetchDoctors();
    return () => {
      ignore = true;
    };
  }, []);

  // Derive payable fee during render from selected doctor and visitType (no separate state).
  const selectedDoctor = doctors.find((doc) => doc._id === doctorId);
  const payableFee = selectedDoctor
    ? visitType === 'video'
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDoctor) return;

    const existing = loadAppointments();
    const nextNumber = `MS-${1001 + existing.length}`;
    const newAppointment = {
      appointmentNo: nextNumber,
      doctorName: selectedDoctor.name,
      date,
      timeSlot,
      visitType,
      status: 'booked',
      fee: payableFee,
    };

    saveAppointments([newAppointment, ...existing]);
    setMessage(
      `Booked ${nextNumber} with ${selectedDoctor.name} (${visitType}) for ₹${payableFee}.`
    );
    setTimeout(() => navigate('/my-appointments'), 700);
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Book Appointment</h1>
        <p className="muted-text">
          Video consultations receive a 20% discount off the doctor&apos;s consultation fee.
        </p>

        {message && <div className="success-banner">{message}</div>}

        {loadingDoctors ? (
          <p className="loading-text">Loading available doctors...</p>
        ) : (
          <form onSubmit={handleSubmit} className="form-stack">
            <label className="form-field">
              <span>Doctor</span>
              <select
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                required
              >
                {doctors.map((doc) => (
                  <option key={doc._id} value={doc._id}>
                    {doc.name} — {doc.specialization} (₹{doc.consultationFee})
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>

            <label className="form-field">
              <span>Time Slot</span>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                required
              >
                {ALLOWED_TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>

            <div className="form-field">
              <span>Visit Type</span>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="visitType"
                    value="in-person"
                    checked={visitType === 'in-person'}
                    onChange={(e) => setVisitType(e.target.value)}
                  />
                  <span>In-Person</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="visitType"
                    value="video"
                    checked={visitType === 'video'}
                    onChange={(e) => setVisitType(e.target.value)}
                  />
                  <span>Video (80% fee)</span>
                </label>
              </div>
            </div>

            <div className="fee-summary">
              Payable fee: ₹{payableFee}
            </div>

            <button type="submit" className="btn btn-primary">
              Confirm Booking
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
