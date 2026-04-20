import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <h2>🏥 HealthHub</h2>
      <nav>
        <ul>
          <li><Link to="/dashboard">📊 Dashboard</Link></li>
          <li><Link to="/records">📋 Medical Records</Link></li>
          <li><Link to="/reports">📄 Reports</Link></li>
          <li><Link to="/medicines">💊 Medicines</Link></li>
          <li><Link to="/calendar">📅 Calendar</Link></li>
          <li><Link to="/metrics">📈 Metrics</Link></li>
          <li><Link to="/appointments">👨‍⚕️ Appointments</Link></li>
<li><Link to="/vaccines">💉 Vaccinations</Link></li>
          <li><Link to="/history">🏥 History</Link></li>
          <li><Link to="/profile">👤 Profile</Link></li>
        </ul>
      </nav>
      <button className="logout-btn" onClick={logout}>Logout</button>
    </div>
  );
};

export default Sidebar;