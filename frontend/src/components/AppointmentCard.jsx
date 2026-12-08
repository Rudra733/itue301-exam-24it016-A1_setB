const STATUS_COLORS = {
  booked: { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' },
  'checked-in': { bg: '#ccfbf1', text: '#0f766e', border: '#5eead4' },
  'in-consultation': { bg: '#ffedd5', text: '#c2410c', border: '#fdba74' },
  completed: { bg: '#dcfce7', text: '#15803d', border: '#86efac' },
  cancelled: { bg: '#f3f4f6', text: '#4b5563', border: '#d1d5db' },
};

function formatDateDDMMYYYY(dateInput) {
  if (!dateInput) return '';
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateInput)) return dateInput;

  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) return String(dateInput);

  const day = String(parsed.getDate()).padStart(2, '0');
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const year = parsed.getFullYear();
  return `${day}/${month}/${year}`;
}

export default function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) {
  const badgeStyle = STATUS_COLORS[status] || STATUS_COLORS.cancelled;

  return (
    <div className="appointment-card">
      <div className="card-header">
        <div className="card-title-row">
          <span className="appointment-no">{appointmentNo}</span>
          {visitType === 'video' && <span className="video-tag">VIDEO</span>}
        </div>
        <span
          className="status-pill"
          style={{
            backgroundColor: badgeStyle.bg,
            color: badgeStyle.text,
            borderColor: badgeStyle.border,
          }}
        >
          {status}
        </span>
      </div>

      <div className="card-body">
        <p>
          <strong>Doctor:</strong> {doctorName}
        </p>
        <p>
          <strong>Date:</strong> {formatDateDDMMYYYY(date)}
        </p>
        <p>
          <strong>Time Slot:</strong> {timeSlot}
        </p>
        <p>
          <strong>Visit Type:</strong> {visitType}
        </p>
        <p>
          <strong>Fee:</strong> ₹{fee}
        </p>
      </div>

      {status === 'booked' && (
        <div className="card-actions">
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onCancel(appointmentNo)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
