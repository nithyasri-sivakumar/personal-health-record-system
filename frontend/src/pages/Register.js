import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    gender: '',
  });
  const navigate = useNavigate();

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      await API.post('/auth/register', formData);
      navigate('/login');
    } catch (err) {
      console.error(err);
      const msg = err.response && err.response.data ? err.response.data.msg || JSON.stringify(err.response.data) : err.message;
      alert('Registration failed: ' + msg);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #f8f9fa 0%, #e5e7eb 100%)', padding: '20px' }}>
      <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
        <h2 style={{ textAlign: 'center', marginTop: 0 }}>🏥 Create Account</h2>
        <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '30px' }}>Join HealthHub to manage your health records</p>
        <form onSubmit={onSubmit}>
          <label>Full Name</label>
          <input type="text" name="fullName" placeholder="John Doe" onChange={onChange} required />
          
          <label>Email Address</label>
          <input type="email" name="email" placeholder="your.email@example.com" onChange={onChange} required />
          
          <label>Age</label>
          <input type="number" name="age" placeholder="30" onChange={onChange} />
          
          <label>Gender</label>
          <select name="gender" onChange={onChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          
          <label>Password</label>
          <input type="password" name="password" placeholder="Create a strong password" onChange={onChange} required />
          
          <label>Confirm Password</label>
          <input type="password" name="confirmPassword" placeholder="Re-enter your password" onChange={onChange} required />
          
          <button type="submit" className="btn btn-secondary" style={{ width: '100%' }}>Create Account</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '20px', color: '#6b7280' }}>
          Already have an account? <a href="/login" style={{ color: '#1e40af', textDecoration: 'none', fontWeight: '600' }}>Sign in here</a>
        </p>
      </div>
    </div>
  );
};

export default Register;