import React, { useEffect, useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import Login from './Login';
import Register from './Register';

function App() {
  const [data, setData] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    if (!loggedIn) return;
    const interval = setInterval(() => {
      // Generate random values
      const randomData = {
        hr: Math.floor(Math.random() * (100 - 60 + 1)) + 60, // Random HR between 60-100
        spo2: Math.floor(Math.random() * (100 - 95 + 1)) + 95, // Random SpO2 between 95-100
        ecg: latest.ecg, // Keep existing ECG value
        timestamp: new Date().toLocaleTimeString()
      };
      
      setData(prevData => [...prevData, randomData].slice(-20)); // Keep last 20 readings
    }, 1000);
    return () => clearInterval(interval);
  }, [loggedIn]);

  if (!loggedIn) {
    if (showRegister) {
      return <Register onSwitchToLogin={() => setShowRegister(false)} />;
    }
    return <Login onLogin={() => setLoggedIn(true)} onSwitchToRegister={() => setShowRegister(true)} />;
  }

  // Get latest values for each metric
  const latest = data.length > 0 ? data[data.length - 1] : {};

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.97)',
        borderRadius: 20,
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.18)',
        padding: 36,
        width: 950,
        maxWidth: '98vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <h2 style={{
          color: '#764ba2',
          fontWeight: 800,
          letterSpacing: 1,
          marginBottom: 30,
          textShadow: '0 2px 8px #667eea55',
        }}>Health Monitor Dashboard</h2>
        {/* Metric Cards */}
        <div style={{
          display: 'flex',
          gap: 32,
          marginBottom: 32,
          justifyContent: 'center',
          width: '100%',
        }}>
          {/* Heart Rate Card */}
          <div style={{
            background: 'linear-gradient(120deg, #ff758c 0%, #ff7eb3 100%)',
            borderRadius: 16,
            boxShadow: '0 2px 12px 0 #ff7eb355',
            padding: '24px 36px',
            minWidth: 180,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
            <span style={{ fontSize: 32, fontWeight: 700, color: '#fff', marginBottom: 6 }}>❤️</span>
            <span style={{ fontSize: 28, fontWeight: 700, color: '#fff' }}>{latest.hr !== undefined ? latest.hr : '--'}</span>
            <span style={{ color: '#fff', fontWeight: 500, marginTop: 4 }}>Heart Rate</span>
          </div>
          {/* SpO2 Card */}
          <div style={{
            background: 'linear-gradient(120deg, #43e97b 0%, #38f9d7 100%)',
            borderRadius: 16,
            boxShadow: '0 2px 12px 0 #38f9d755',
            padding: '24px 36px',
            minWidth: 180,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
            <span style={{ fontSize: 32, fontWeight: 700, color: '#fff', marginBottom: 6 }}>🩸</span>
            <span style={{ fontSize: 28, fontWeight: 700, color: '#fff' }}>{latest.spo2 !== undefined ? latest.spo2 : '--'}</span>
            <span style={{ color: '#fff', fontWeight: 500, marginTop: 4 }}>SpO₂</span>
          </div>
          {/* ECG Card */}
          <div style={{
            background: 'linear-gradient(120deg, #43cea2 0%, #185a9d 100%)',
            borderRadius: 16,
            boxShadow: '0 2px 12px 0 #185a9d55',
            padding: '24px 36px',
            minWidth: 180,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
            <span style={{ fontSize: 32, fontWeight: 700, color: '#fff', marginBottom: 6 }}>💓</span>
            <span style={{ fontSize: 28, fontWeight: 700, color: '#fff' }}>{latest.ecg !== undefined ? latest.ecg : '--'}</span>
            <span style={{ color: '#fff', fontWeight: 500, marginTop: 4 }}>ECG</span>
          </div>
        </div>
        {/* Chart */}
        <div style={{
          background: 'linear-gradient(120deg, #e0c3fc 0%, #8ec5fc 100%)',
          borderRadius: 16,
          padding: 24,
          boxShadow: '0 2px 12px 0 #8ec5fc33',
        }}>
          <LineChart width={800} height={400} data={data} style={{ background: 'transparent' }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#764ba233" />
            <XAxis dataKey="timestamp" stroke="#333" tick={{ fontWeight: 600 }} />
            <YAxis stroke="#333" tick={{ fontWeight: 600 }} />
            <Tooltip contentStyle={{ background: '#fffbe6', borderRadius: 8, border: '1px solid #ffd200' }} />
            <Legend wrapperStyle={{ fontWeight: 700 }} />
            <Line type="monotone" dataKey="hr" stroke="#ff758c" name="Heart Rate" strokeWidth={3} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="spo2" stroke="#43e97b" name="SpO₂" strokeWidth={3} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="ecg" stroke="#185a9d" name="ECG" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </div>
      </div>
    </div>
  );
}

export default App;
