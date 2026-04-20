import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', formData);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      const msg = err.response && err.response.data ? err.response.data.msg || JSON.stringify(err.response.data) : err.message;
      alert('Login failed: ' + msg);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #f8f9fa 0%, #e5e7eb 100%)', padding: '20px' }}>
      <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
        <h2 style={{ textAlign: 'center', marginTop: 0 }}>🏥 Welcome Back</h2>
        <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '30px' }}>Sign in to your health account</p>
        <form onSubmit={onSubmit}>
          <label>Email Address</label>
          <input type="email" name="email" placeholder="your.email@example.com" onChange={onChange} required />
          
          <label>Password</label>
          <input type="password" name="password" placeholder="Enter your password" onChange={onChange} required />
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign In</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '20px', color: '#6b7280' }}>
          Don't have an account? <a href="/register" style={{ color: '#1e40af', textDecoration: 'none', fontWeight: '600' }}>Register here</a>
        </p>
      </div>
    </div>
  );
};

export default Login;