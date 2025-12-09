// src/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const userRes = await axios.get('http://localhost:5000/users');
    const projectRes = await axios.get('http://localhost:5000/projects');
    setUsers(userRes.data);
    setProjects(projectRes.data);
  };

  return (
    <div className="dashboard-grid">
      <div className="card" style={{borderLeft: '5px solid #ef4444'}}>
        <h2>🛡️ Admin Control Center</h2>
        <p>Total Users: {users.length} | Total Projects: {projects.length}</p>
      </div>

      <div style={{display: 'flex', gap: '20px'}}>
        {/* User List */}
        <div style={{flex: 1, background: 'white', padding: '20px', borderRadius: '12px'}}>
            <h3>👥 All Users</h3>
            <ul style={{listStyle: 'none', padding: 0}}>
                {users.map(u => (
                    <li key={u._id} style={{padding: '10px', borderBottom: '1px solid #eee'}}>
                        <strong>{u.username}</strong> 
                        <span className="role-tag" style={{float: 'right', fontSize: '10px'}}>{u.role}</span>
                    </li>
                ))}
            </ul>
        </div>

        {/* Project List */}
        <div style={{flex: 1, background: 'white', padding: '20px', borderRadius: '12px'}}>
            <h3>📂 All Projects</h3>
            <ul style={{listStyle: 'none', padding: 0}}>
                {projects.map(p => (
                    <li key={p._id} style={{padding: '10px', borderBottom: '1px solid #eee'}}>
                        {p.title} <small>({p.status})</small>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;