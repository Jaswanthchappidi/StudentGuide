// src/GuideDashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function GuideDashboard({ user }) {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', techStack: '' });

  // Fetch projects when the component loads
  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:5000/projects');
      setProjects(res.data);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  const createProject = async () => {
    if(!formData.title) return alert("Please enter a title");
    
    try {
      await axios.post('http://localhost:5000/projects', { 
        ...formData, 
        guideName: user.username 
      });
      setFormData({ title: '', description: '', techStack: '' }); // Clear form
      fetchProjects(); // Refresh list
      alert("Project Posted Successfully!");
    } catch (err) {
      alert("Failed to post project");
    }
  };

  const acceptBid = async (projectId, studentName) => {
    try {
      await axios.put(`http://localhost:5000/projects/${projectId}/assign`, { studentName });
      fetchProjects();
      alert(`Project assigned to ${studentName}!`);
    } catch (err) {
      alert("Failed to assign project");
    }
  };

  return (
    <div className="dashboard-grid">
      
      {/* --- LEFT COLUMN: Post Project Form (Sticky) --- */}
      <div className="form-column">
        <div className="form-card" style={{position: 'sticky', top: '20px'}}> 
          <h3>🚀 Post New Project</h3>
          
          <div className="form-group">
              <label>Project Title</label>
              <input 
                placeholder="Title..." 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})} 
              />
          </div>
          
          <div className="form-group">
              <label>Description</label>
              <textarea 
                rows="5"
                placeholder="Describe the requirements..." 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})} 
              />
          </div>
          
          <div className="form-group">
              <label>Tech Stack</label>
              <input 
                placeholder="React, Node, Python..." 
                value={formData.techStack}
                onChange={(e) => setFormData({...formData, techStack: e.target.value})} 
              />
          </div>
          
          <button className="btn-primary" onClick={createProject}>Post Project</button>
        </div>
      </div>

      {/* --- RIGHT COLUMN: My Projects List --- */}
      <div className="projects-list-container">
        <h3 style={{marginTop: 0}}>📂 My Projects & Bids</h3>
        
        {projects.length === 0 && <p style={{color:'#666'}}>No projects posted yet.</p>}

        {/* Filter to show only THIS Guide's projects */}
        {projects.filter(p => p.guideName === user.username).map((p) => (
          <div key={p._id} className={`project-card status-${p.status}`}>
            
            {/* Project Header */}
            <div className="project-header">
              <div>
                <h4 style={{margin:0}}>{p.title}</h4>
                <div className="tech-stack-tag">🛠 {p.techStack}</div>
              </div>
              <span className={`status-badge status-${p.status}`}>{p.status}</span>
            </div>
            
            <p style={{fontSize:'1rem', marginTop:'15px'}}>{p.description}</p>
            
            {/* 1. PROGRESS SECTION (Visible if Assigned) */}
            {p.status === 'Assigned' && (
               <div style={{marginTop:'20px', padding:'20px', background:'#f0fdf4', borderRadius:'12px', border:'2px solid #bbf7d0'}}>
                 <strong style={{color:'#15803d'}}>🚧 Student Progress ({p.assignedStudent}):</strong>
                 <ul style={{marginTop:'10px', paddingLeft:'20px', color:'#14532d'}}>
                   {p.progressUpdates.length === 0 && <li>No updates yet.</li>}
                   {p.progressUpdates.map((u, i) => <li key={i}>{u.message}</li>)}
                 </ul>
               </div>
            )}

            {/* 2. BIDS SECTION (Visible if Open) */}
            {p.bids.length > 0 && p.status === 'Open' && (
              <div className="bid-section" style={{marginTop:'20px', padding:'20px', background:'#f8fafc', borderRadius:'12px', border:'2px dashed #cbd5e1'}}>
                <strong style={{color:'#475569'}}>🔔 New Bids Received:</strong>
                
                {p.bids.map((bid, i) => (
                  <div key={i} style={{
                    display:'flex', 
                    justifyContent:'space-between', 
                    alignItems:'center', 
                    marginTop:'15px', 
                    background:'white', 
                    padding:'15px', 
                    borderRadius:'10px', 
                    border:'1px solid #e2e8f0',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                  }}>
                    <div>
                      <span style={{fontSize:'1.1rem'}}>👤 <strong>{bid.studentName}</strong> <small>(CGPA: {bid.cgpa})</small></span>
                      <div style={{color:'#64748b', marginTop:'5px', fontStyle:'italic'}}>"{bid.pitch}"</div>
                    </div>
                    
                    <button 
                      className="btn-primary" 
                      style={{width: 'auto', padding: '10px 20px', fontSize: '0.9rem'}} 
                      onClick={() => acceptBid(p._id, bid.studentName)}
                    >
                      Accept Proposal
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}

export default GuideDashboard;