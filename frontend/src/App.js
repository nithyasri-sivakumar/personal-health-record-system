import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import MedicalRecords from './pages/MedicalRecords';
import UploadReports from './pages/UploadReports';
import MedicineTracker from './pages/MedicineTracker';
import MedicineCalendar from './pages/MedicineCalendar';
import HealthMetrics from './pages/HealthMetrics';
import AppointmentTracker from './pages/AppointmentTracker';
import VaccinationTracker from './pages/VaccinationTracker';
import Profile from './pages/Profile';
import MedicalHistory from './pages/MedicalHistory';
import './App.css';

function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/';

  return (
    <div className="App">
      {!isAuthPage && <Sidebar />}
      <div style={{ 
        marginLeft: isAuthPage ? '0px' : '220px', 
        paddingLeft: '30px',
        paddingRight: '30px',
        paddingTop: '30px',
        paddingBottom: '30px',
        minHeight: '100vh',
        boxSizing: 'border-box',
        width: '100%',
        overflow: 'hidden'
      }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/records" element={<MedicalRecords />} />
          <Route path="/reports" element={<UploadReports />} />
          <Route path="/medicines" element={<MedicineTracker />} />
          <Route path="/calendar" element={<MedicineCalendar />} />
          <Route path="/metrics" element={<HealthMetrics />} />
          <Route path="/appointments" element={<AppointmentTracker />} />
          <Route path="/vaccines" element={<VaccinationTracker />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/history" element={<MedicalHistory />} />
          <Route path="/" element={<Login />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

