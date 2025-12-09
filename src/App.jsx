// src/App.jsx
import React, { useState } from 'react';
import GuideDashboard from './GuideDashboard';
import StudentDashboard from './StudentDashboard';
import AdminDashboard from './AdminDashboard';
import Auth from './Auth';
import './App.css';

function App() {
  const [user, setUser] = useState(null); 

  const handleLogout = () => setUser(null);

  if (!user) {
    return <Auth onLogin={(userData) => setUser(userData)} />;
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div style={{display: 'flex', alignItems: 'center'}}>
          <h2 style={{margin:0}}>🎓 CampusLance</h2>
          <span className="role-tag">{user.role}</span>
        </div>
        
        <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
          <span style={{fontSize:'0.9rem', color:'#666'}}>
            Welcome, <strong>{user.username}</strong>
          </span>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {/* PASS THE USER PROP HERE! */}
      {user.role === 'guide' && <GuideDashboard user={user} />}
      {user.role === 'student' && <StudentDashboard user={user} />}
      {user.role === 'admin' && <AdminDashboard />}
    </div>
  );
}

export default App;