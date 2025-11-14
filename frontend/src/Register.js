import React, { useState } from 'react';

function Register({ onRegister, onSwitchToLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (res.ok) {
        setSuccess('Registration successful! Please login.');
        setUsername('');
        setPassword('');
        setTimeout(onSwitchToLogin, 1000);
      } else {
        const data = await res.json();
        setError(data.detail || 'Registration failed');
      }
    } catch (err) {
      setError('Server error');
    }
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh',
      background: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)',
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.95)',
        borderRadius: 16,
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        padding: 40,
        width: 340,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        <h2 style={{ color: '#185a9d', marginBottom: 24, fontWeight: 700, letterSpacing: 1 }}>Register</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{
              marginBottom: 16,
              padding: '12px 16px',
              borderRadius: 8,
              border: '1px solid #d1d5db',
              fontSize: 16,
              outline: 'none',
              background: '#f4f8fb',
              transition: 'border 0.2s',
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{
              marginBottom: 16,
              padding: '12px 16px',
              borderRadius: 8,
              border: '1px solid #d1d5db',
              fontSize: 16,
              outline: 'none',
              background: '#f4f8fb',
              transition: 'border 0.2s',
            }}
          />
          <button type="submit" style={{
            padding: '12px 0',
            borderRadius: 8,
            border: 'none',
            background: 'linear-gradient(90deg, #43cea2 0%, #185a9d 100%)',
            color: '#fff',
            fontWeight: 600,
            fontSize: 16,
            cursor: 'pointer',
            marginBottom: 8,
            boxShadow: '0 2px 8px rgba(24,90,157,0.15)'
          }}>Register</button>
          {error && <div style={{ color: '#e74c3c', marginTop: 8, textAlign: 'center', fontWeight: 500 }}>{error}</div>}
          {success && <div style={{ color: '#27ae60', marginTop: 8, textAlign: 'center', fontWeight: 500 }}>{success}</div>}
        </form>
        <button onClick={onSwitchToLogin} style={{
          marginTop: 18,
          background: 'none',
          border: 'none',
          color: '#185a9d',
          fontWeight: 600,
          cursor: 'pointer',
          fontSize: 15,
          textDecoration: 'underline',
        }}>Back to Login</button>
      </div>
    </div>
  );
}

export default Register;
