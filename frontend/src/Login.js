import React, { useState } from 'react';

function Login({ onLogin, onSwitchToRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:8000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (res.ok) {
        onLogin();
      } else {
        const data = await res.json();
        setError(data.detail || 'Invalid credentials');
      }
    } catch (err) {
      setError('Server error');
    }
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh',
      background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.95)',
        borderRadius: 16,
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        padding: 40,
        width: 340,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        <h2 style={{ color: '#2575fc', marginBottom: 24, fontWeight: 700, letterSpacing: 1 }}>Login</h2>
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
            background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)',
            color: '#fff',
            fontWeight: 600,
            fontSize: 16,
            cursor: 'pointer',
            marginBottom: 8,
            boxShadow: '0 2px 8px rgba(37,117,252,0.15)'
          }}>Login</button>
          {error && <div style={{ color: '#e74c3c', marginTop: 8, textAlign: 'center', fontWeight: 500 }}>{error}</div>}
        </form>
        <button onClick={onSwitchToRegister} style={{
          marginTop: 18,
          background: 'none',
          border: 'none',
          color: '#6a11cb',
          fontWeight: 600,
          cursor: 'pointer',
          fontSize: 15,
          textDecoration: 'underline',
        }}>Register</button>
      </div>
    </div>
  );
}

export default Login;
