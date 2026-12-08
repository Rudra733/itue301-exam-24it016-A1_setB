export default function DoctorPanel() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Doctor Panel</h1>
        <p className="muted-text">
          Manage patient visit statuses (checked-in, in-consultation, completed).
        </p>
      </div>

      <div className="form-card" style={{ maxWidth: '100%' }}>
        <p className="muted-text" style={{ marginBottom: 0 }}>
          Doctor status-update tools will connect here once the backend queue endpoints are wired.
        </p>
      </div>
    </div>
  );
}
