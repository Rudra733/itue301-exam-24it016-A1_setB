import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, token, user, role } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const performLogin = async (loginEmail, loginPassword) => {
    setError('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Invalid email or password.');
      }

      const userData = data.user || { email: loginEmail.trim() };
      const userRole = data.role || userData.role || 'patient';

      login({
        user: userData,
        token: data.token,
        role: userRole,
      });

      navigate(userRole === 'doctor' ? '/doctor' : '/book');
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performLogin(email, password);
  };

  const handleDemoLogin = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    performLogin(demoEmail, demoPassword);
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

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
          <p className="muted-text" style={{ marginBottom: '0.6rem', fontSize: '0.85rem' }}>
            Quick Demo Logins:
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={loading}
              onClick={() => handleDemoLogin('patient@medislot.demo', 'password123')}
            >
              Demo Patient
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={loading}
              onClick={() => handleDemoLogin('doctor@medislot.demo', 'password123')}
            >
              Demo Doctor (Dr. Aarav)
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={loading}
              onClick={() => handleDemoLogin('admin@medislot.demo', 'password123')}
            >
              Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
