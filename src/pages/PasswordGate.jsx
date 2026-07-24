import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import '../styles/PasswordGate.css';

export default function PasswordGate({ onVerify }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Change this to your master password
  const MASTER_PASSWORD = import.meta.env.VITE_MASTER_PASSWORD || 'welcome123';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate a small delay for security
    await new Promise(resolve => setTimeout(resolve, 500));

    if (password === MASTER_PASSWORD) {
      sessionStorage.setItem('passwordVerified', 'true');
      onVerify();
    } else {
      setError('Invalid password. Please try again.');
      setPassword('');
    }
    setLoading(false);
  };

  return (
    <div className="password-gate">
      <div className="password-container">
        <div className="password-header">
          <Lock size={48} />
          <h1>10X Ultra Network</h1>
          <p>Exclusive group for business, finance, AI & entrepreneurship</p>
        </div>

        <form onSubmit={handleSubmit} className="password-form">
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            autoFocus
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Verifying...' : 'Enter'}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
}
