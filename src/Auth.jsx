// src/Auth.jsx
import React, { useState } from 'react';
import axios from 'axios';
// IMPORT YOUR IMAGE HERE
// Make sure the image is named 'college.png' and is in src/assets/
import bgImage from './assets/college.jpg'; 

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', password: '', role: 'student', cgpa: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/login' : '/register';
    try {
      if (isLogin) {
        const res = await axios.post(`http://localhost:5000${endpoint}`, formData);
        onLogin(res.data); 
      } else {
        await axios.post(`http://localhost:5000${endpoint}`, formData);
        alert("Registration Successful! Please login.");
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.response?.data?.error || "An error occurred");
    }
  };

  // FULL SCREEN STYLES
  const containerStyle = {
    position: 'fixed', // Force it to stay fixed on screen
    top: 0,
    left: 0,
    width: '100vw',    // 100% of Viewport Width
    height: '100vh',   // 100% of Viewport Height
    display: 'flex',
    justifyContent: 'center', // Center Horizontally
    alignItems: 'center',     // Center Vertically
    
    // Background Image with Dark Overlay
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    zIndex: 1000 // Ensure it sits on top of everything
  };

  const loginBoxStyle = {
    width: '100%',
    maxWidth: '420px',
    padding: '40px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
    textAlign: 'left'
  };

  return (
    <div style={containerStyle}>
      <div style={loginBoxStyle}>
        <h2 style={{textAlign: 'center', color: '#4f46e5', marginBottom: '10px', fontSize: '2rem'}}>
          🎓 CampusLance
        </h2>
        <p style={{textAlign: 'center', color: '#666', marginBottom: '30px'}}>
          {isLogin ? 'Welcome back! Please login.' : 'Join the community today.'}
        </p>
        
        <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
          <div>
            <label style={{fontSize: '0.9rem', fontWeight: 'bold', color: '#333'}}>Username</label>
            <input 
              placeholder="Enter your username" 
              value={formData.username}
              onChange={e => setFormData({...formData, username: e.target.value})}
              required 
              style={{width: '100%', marginTop: '5px'}}
            />
          </div>

          <div>
            <label style={{fontSize: '0.9rem', fontWeight: 'bold', color: '#333'}}>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
              required 
              style={{width: '100%', marginTop: '5px'}}
            />
          </div>
          
          {!isLogin && (
            <div>
                <label style={{fontSize: '0.9rem', fontWeight: 'bold', color: '#333'}}>I am a...</label>
                <select 
                value={formData.role} 
                onChange={e => setFormData({...formData, role: e.target.value})}
                style={{width: '100%', marginTop: '5px', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db'}}
                >
                <option value="student">Student</option>
                <option value="guide">Guide</option>
                <option value="admin">Admin</option>
                </select>
            </div>
          )}

          {!isLogin && formData.role === 'student' && (
             <input 
               type="number" 
               placeholder="Your CGPA" 
               value={formData.cgpa}
               onChange={e => setFormData({...formData, cgpa: e.target.value})}
               style={{marginTop: '5px'}}
             />
          )}

          <button type="submit" className="btn-primary" style={{marginTop: '15px', padding: '15px', fontSize: '1rem'}}>
            {isLogin ? 'Login Securely' : 'Create Account'}
          </button>
        </form>

        <p style={{textAlign: 'center', marginTop: '25px', fontSize: '0.9rem', color: '#666'}}>
          {isLogin ? "Don't have an account?" : "Already have an account?"} 
          <span 
            onClick={() => setIsLogin(!isLogin)} 
            style={{color: '#4f46e5', cursor: 'pointer', fontWeight: 'bold', marginLeft: '5px', textDecoration: 'underline'}}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Auth;