import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [user, setUser] = useState({});
  const [metrics, setMetrics] = useState([]);
  const [todayMedicines, setTodayMedicines] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [upcomingVaccinations, setUpcomingVaccinations] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await API.get('/auth/profile');
        setUser(profileRes.data);

        const metricsRes = await API.get('/metrics');
        setMetrics(metricsRes.data);

        const medicinesRes = await API.get('/medicines');
        // setMedicines(medicinesRes.data);

        // Filter today's medicines
        const today = new Date().toISOString().split('T')[0];
        const todaysMeds = medicinesRes.data.filter(med => {
          const start = new Date(med.startDate).toISOString().split('T')[0];
          const end = med.endDate ? new Date(med.endDate).toISOString().split('T')[0] : null;
          return today >= start && (!end || today <= end);
        });
        setTodayMedicines(todaysMeds);

        const appointmentsRes = await API.get('/appointments');
        const upcoming = appointmentsRes.data.filter(app => new Date(app.date) >= new Date()).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 5); // Next 5
        setUpcomingAppointments(upcoming);

        const vaccinesRes = await API.get('/vaccines');
        const upcomingVac = vaccinesRes.data.filter(vac => vac.nextDoseDate && new Date(vac.nextDoseDate) >= new Date()).sort((a, b) => new Date(a.nextDoseDate) - new Date(b.nextDoseDate)).slice(0, 5);
        setUpcomingVaccinations(upcomingVac);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const getLatestMetric = (type) => {
    const filtered = metrics.filter(m => m.type === type).sort((a, b) => new Date(b.date) - new Date(a.date));
    return filtered.length > 0 ? filtered[0] : null;
  };

  const getChartData = (type) => {
    const filtered = metrics.filter(m => m.type === type).sort((a, b) => new Date(a.date) - new Date(b.date));
    const labels = filtered.map(m => new Date(m.date).toLocaleDateString());
    const data = filtered.map(m => parseFloat(m.value));
    return {
      labels,
      datasets: [
        {
          label: type,
          data,
          borderColor: type === 'Weight' ? '#3b82f6' : type === 'Blood Pressure' ? '#ff7722' : '#10b981',
          backgroundColor: type === 'Weight' ? 'rgba(59, 130, 246, 0.1)' : type === 'Blood Pressure' ? 'rgba(255, 119, 34, 0.1)' : 'rgba(16, 185, 129, 0.1)',
          borderWidth: 3,
          tension: 0.4,
          fill: true,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  const latestWeight = getLatestMetric('Weight');
  const latestBP = getLatestMetric('Blood Pressure');
  const latestSugar = getLatestMetric('Blood Sugar');

  return (
    <div className="main-content">
      <div className="container fade-in">
        <h1>📊 Welcome back, {user.fullName}!</h1>
        <p style={{ color: '#6b7280', marginBottom: '30px' }}>Here's your health overview at a glance</p>

        {/* Health Summary Cards */}
        <div className="card-grid">
          <div className="health-card">
            <h3>⚖️ Latest Weight</h3>
            <div className="value">{latestWeight ? `${latestWeight.value} kg` : 'No data'}</div>
          </div>
          <div className="health-card">
            <h3>🫀 Blood Pressure</h3>
            <div className="value">{latestBP ? latestBP.value : 'No data'}</div>
          </div>
          <div className="health-card">
            <h3>🩸 Blood Sugar</h3>
            <div className="value">{latestSugar ? `${latestSugar.value} mg/dL` : 'No data'}</div>
          </div>
        </div>

        {/* Health Graphs */}
        <div style={{ marginBottom: '40px' }}>
          <h2>📈 Health Trends</h2>
          <div className="card-grid">
            <div className="chart-container">
              <h4>Weight Progress</h4>
              <Line data={getChartData('Weight')} />
            </div>
            <div className="chart-container">
              <h4>Blood Pressure Trend</h4>
              <Line data={getChartData('Blood Pressure')} />
            </div>
            <div className="chart-container">
              <h4>Blood Sugar Trend</h4>
              <Line data={getChartData('Blood Sugar')} />
            </div>
          </div>
        </div>

        {/* Quick Navigation Buttons */}
        <div className="card" style={{ marginBottom: '40px' }}>
          <h2>⚡ Quick Actions</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link to="/records"><button className="btn btn-primary">📋 Medical Record</button></Link>
            <Link to="/reports"><button className="btn btn-primary">📄 Upload Report</button></Link>
            <Link to="/medicines"><button className="btn btn-secondary">💊 Medicines</button></Link>
            <Link to="/calendar"><button className="btn btn-secondary">📅 Calendar</button></Link>
            <Link to="/metrics"><button className="btn btn-secondary">📊 Metrics</button></Link>
            <Link to="/appointments"><button className="btn btn-primary">👨‍⚕️ Appointments</button></Link>
            <Link to="/vaccines"><button className="btn btn-primary">💉 Vaccinations</button></Link>
            <Link to="/profile"><button className="btn btn-outline">👤 Profile</button></Link>
          </div>
        </div>

        {/* Upcoming Reminders */}
        <div className="card">
          <h2>🔔 Today's Reminders</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <div>
              <h4>💊 Medicines Today</h4>
              {todayMedicines.length > 0 ? (
                <ul>
                  {todayMedicines.map(med => (
                    <li key={med._id}>{med.name} - {med.dosage} ({med.frequency})</li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: '#9ca3af' }}>No medicines scheduled for today.</p>
              )}
            </div>
            <div>
              <h4>👨‍⚕️ Upcoming Appointments</h4>
              {upcomingAppointments.length > 0 ? (
                <ul>
                  {upcomingAppointments.map(app => (
                    <li key={app._id}>{app.doctorName} at {app.hospitalClinic} on {new Date(app.date).toLocaleDateString()} at {app.time}</li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: '#9ca3af' }}>No upcoming appointments.</p>
              )}
            </div>
            <div>
              <h4>💉 Upcoming Vaccinations</h4>
              {upcomingVaccinations.length > 0 ? (
                <ul>
                  {upcomingVaccinations.map(vac => (
                    <li key={vac._id}>{vac.vaccineName} next dose on {new Date(vac.nextDoseDate).toLocaleDateString()}</li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: '#9ca3af' }}>No upcoming vaccinations.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;