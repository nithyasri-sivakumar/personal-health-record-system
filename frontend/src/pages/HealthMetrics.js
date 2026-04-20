import React, { useEffect, useState } from 'react';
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

const HealthMetrics = () => {
  const [metrics, setMetrics] = useState([]);
  const [formData, setFormData] = useState({
    type: '',
    value: '',
    date: '',
  });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const res = await API.get('/metrics');
      setMetrics(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const getPlaceholder = () => {
    switch (formData.type) {
      case 'Weight': return 'e.g., 70 kg';
      case 'Blood Pressure': return 'e.g., 120/80';
      case 'Blood Sugar': return 'e.g., 90 mg/dL';
      case 'Heart Rate': return 'e.g., 72 bpm';
      default: return 'Enter value';
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await API.put(`/metrics/${editing}`, formData);
        setEditing(null);
      } else {
        await API.post('/metrics', formData);
      }
      setFormData({ type: '', value: '', date: '' });
      fetchMetrics();
    } catch (err) {
      console.error(err);
    }
  };

  const editMetric = (metric) => {
    setFormData({
      type: metric.type,
      value: metric.value,
      date: metric.date.split('T')[0],
    });
    setEditing(metric._id);
  };

  const deleteMetric = async (id) => {
    if (window.confirm('Are you sure you want to delete this metric?')) {
      try {
        await API.delete(`/metrics/${id}`);
        fetchMetrics();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const getChartData = (type) => {
    const filtered = metrics.filter(m => m.type === type).sort((a, b) => new Date(a.date) - new Date(b.date));
    const colors = {
      'Weight': { border: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
      'Blood Pressure': { border: '#f97316', bg: 'rgba(249, 115, 22, 0.1)' },
      'Blood Sugar': { border: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' },
      'Heart Rate': { border: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' },
    };
    return {
      labels: filtered.map(m => new Date(m.date).toLocaleDateString()),
      datasets: [
        {
          label: type,
          data: filtered.map(m => parseFloat(m.value)),
          borderColor: colors[type]?.border || '#6b7280',
          backgroundColor: colors[type]?.bg || 'rgba(0,0,0,0.1)',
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
      legend: { position: 'top' },
    },
    scales: {
      y: { beginAtZero: false },
    },
  };

  const metricTypes = ['Weight', 'Blood Pressure', 'Blood Sugar', 'Heart Rate'];

  return (
    <div className="main-content">
      <div className="container fade-in">
        <h1>📈 Health Metrics Tracker</h1>
        
        {/* Add/Edit Form */}
        <div className="card" style={{ marginBottom: '30px' }}>
          <h3>{editing ? '✏️ Edit Metric' : '➕ Add New Metric'}</h3>
          <form onSubmit={onSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
              <div>
                <label>Type:</label>
                <select 
                  name="type" 
                  value={formData.type} 
                  onChange={onChange} 
                  required
                  style={{ width: '100%', padding: '10px', marginTop: '5px' }}
                >
                  <option value="">Select Type</option>
                  {metricTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label>Value:</label>
                <input 
                  type="text" 
                  name="value" 
                  placeholder={getPlaceholder()} 
                  value={formData.value} 
                  onChange={onChange} 
                  required 
                  style={{ width: '100%', padding: '10px', marginTop: '5px' }}
                />
              </div>
              <div>
                <label>Date:</label>
                <input 
                  type="date" 
                  name="date" 
                  value={formData.date} 
                  onChange={onChange} 
                  required 
                  style={{ width: '100%', padding: '10px', marginTop: '5px' }}
                />
              </div>
            </div>
            <div style={{ marginTop: '15px' }}>
              <button type="submit" className="btn btn-primary">
                {editing ? 'Update Metric' : 'Add Metric'}
              </button>
              {editing && (
                <button 
                  type="button" 
                  onClick={() => { setEditing(null); setFormData({ type: '', value: '', date: '' }); }}
                  className="btn btn-secondary"
                  style={{ marginLeft: '10px' }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Charts */}
        <div style={{ marginBottom: '40px' }}>
          <h2>📊 Health Trends</h2>
          <div className="card-grid">
            {metricTypes.map(type => {
              const filtered = metrics.filter(m => m.type === type);
              if (filtered.length === 0) return null;
              return (
                <div key={type} className="chart-container">
                  <h4>{type} Progress</h4>
                  <Line data={getChartData(type)} options={chartOptions} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Metrics List */}
        <div className="card">
          <h2>📋 All Metrics</h2>
          {metrics.length === 0 ? (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '20px' }}>
              No health metrics recorded yet. Add your first metric above.
            </p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Type</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Value</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {metrics.sort((a, b) => new Date(b.date) - new Date(a.date)).map(metric => (
                  <tr key={metric._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '12px' }}>{metric.type}</td>
                    <td style={{ padding: '12px' }}>{metric.value}</td>
                    <td style={{ padding: '12px' }}>{new Date(metric.date).toLocaleDateString()}</td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      <button 
                        onClick={() => editMetric(metric)}
                        style={{ marginRight: '10px', padding: '6px 12px', cursor: 'pointer' }}
                      >
                        ✏️ Edit
                      </button>
                      <button 
                        onClick={() => deleteMetric(metric._id)}
                        style={{ padding: '6px 12px', cursor: 'pointer', color: 'red' }}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default HealthMetrics;

