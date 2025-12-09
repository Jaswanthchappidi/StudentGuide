// src/StudentDashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function StudentDashboard({ user }) {
  const [projects, setProjects] = useState([]);
  const [pitch, setPitch] = useState('');
  const [updateMsg, setUpdateMsg] = useState(''); // ✅ State for progress text

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    const res = await axios.get('http://localhost:5000/projects');
    setProjects(res.data);
  };

  const placeBid = async (projectId) => {
    if(!pitch) return alert("Please write a pitch!");
    await axios.post(`http://localhost:5000/projects/${projectId}/bid`, {
      studentName: user.username,
      cgpa: user.cgpa,
      pitch: pitch
    });
    setPitch('');
    fetchProjects();
    alert('Bid Placed Successfully!');
  };

  // ✅ NEW: Function to Send Progress
  const sendProgress = async (projectId) => {
    if(!updateMsg) return alert("Please write an update!");
    await axios.post(`http://localhost:5000/projects/${projectId}/progress`, { 
      message: updateMsg 
    });
    setUpdateMsg('');
    fetchProjects();
    alert('Progress Sent!');
  };

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3>🔥 Available Projects</h3>
        <button onClick={fetchProjects} style={{background:'none', border:'none', color:'#4f46e5', textDecoration:'underline', cursor:'pointer'}}>🔄 Refresh List</button>
      </div>

      {projects.map((p) => (
        <div key={p._id} className={`project-card status-${p.status}`}>
          <div className="project-header">
            <div>
              <h4 style={{margin:0, fontSize:'1.2rem'}}>{p.title}</h4>
              <small style={{color:'#666'}}>Posted by: <strong>{p.guideName}</strong></small>
            </div>
            <span className={`status-badge status-${p.status}`}>{p.status}</span>
          </div>
          
          <p>{p.description}</p>
          <div className="tech-stack-tag">🛠 {p.techStack}</div>

          {/* 1. Bid Form (Only if Open) */}
          {p.status === 'Open' && (
            <div className="bid-section">
              <input 
                placeholder="Why are you the best fit? (Pitch yourself)" 
                value={pitch}
                onChange={(e) => setPitch(e.target.value)} 
                style={{marginBottom:'10px'}}
              />
              <button className="btn-primary" onClick={() => placeBid(p._id)}>Place Bid</button>
            </div>
          )}

          {/* 2. Progress Form (Only if Assigned to ME) */}
          {p.assignedStudent === user.username && (
             <div className="assigned-banner" style={{display:'block', background:'#ecfdf5', color:'#064e3b'}}>
               <div style={{marginBottom:'10px'}}>✅ <strong>You are working on this!</strong></div>
               
               {/* Input Area */}
               <textarea 
                 rows="2"
                 placeholder="What did you complete today?"
                 value={updateMsg}
                 onChange={(e) => setUpdateMsg(e.target.value)}
                 style={{marginBottom:'10px'}}
               />
               <button className="btn-primary" onClick={() => sendProgress(p._id)}>Send Update</button>

               {/* History List */}
               <div style={{marginTop: '15px', borderTop:'1px solid #a7f3d0', paddingTop:'10px'}}>
                 <small><strong>Your History:</strong></small>
                 <ul style={{paddingLeft:'20px', margin:'5px 0'}}>
                    {p.progressUpdates.map((u, i) => <li key={i}>{u.message}</li>)}
                 </ul>
               </div>
             </div>
          )}
        </div>
      ))}
      
      {projects.length === 0 && <p style={{textAlign:'center', color:'#999'}}>No projects posted yet.</p>}
    </div>
  );
}

export default StudentDashboard;