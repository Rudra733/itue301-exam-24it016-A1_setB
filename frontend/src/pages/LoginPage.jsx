import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, token, user, role } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('patient');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    const displayName = email.split('@')[0] || 'User';
    login({
      user: { name: displayName, email: email.trim() },
      token: `mock-jwt-${selectedRole}-${Date.now()}`,
      role: selectedRole,
    });

    navigate(selectedRole === 'doctor' ? '/doctor' : '/book');
  };

  const handleQuickDemo = (demoRole) => {
    const demoUser =
      demoRole === 'doctor'
        ? { name: 'Dr. Aarav Mehta', email: 'aarav.mehta@medislot.in' }
        : { name: 'Riya Patel', email: 'riya.patel@medislot.in' };

    login({
      user: demoUser,
      token: `mock-jwt-${demoRole}-${Date.now()}`,
      role: demoRole,
    });

    navigate(demoRole === 'doctor' ? '/doctor' : '/book');
  };

  return (
    <div className="page-container">
      <div className="auth-card">
        <h1>Sign in to MediSlot</h1>
        <p className="muted-text">
          Book clinic or video consultations, track your queue, and manage visits.
        </p>

        {token && (
          <div className="info-banner">
            Signed in as <strong>{user?.name || user?.email}</strong> ({role}).
          </div>
        )}

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          <label className="form-field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="form-field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </label>

          <label className="form-field">
            <span>Role (Demo Mode)</span>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <button type="submit" className="btn btn-primary">
            Sign In
          </button>
        </form>

        <div className="demo-actions">
          <span className="muted-text">Quick test login:</span>
          <div className="demo-buttons">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => handleQuickDemo('patient')}
            >
              Demo Patient
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => handleQuickDemo('doctor')}
            >
              Demo Doctor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
