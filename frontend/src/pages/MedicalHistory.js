import React, { useEffect, useState } from 'react';
import API from '../services/api';

const MedicalHistory = () => {
  const [history, setHistory] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    eventTitle: '',
    eventType: 'Diagnosis',
    description: '',
    date: '',
  });

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await API.get('/medical-history');
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/medical-history', form);
      setForm({ eventTitle: '', eventType: 'Diagnosis', description: '', date: '' });
      setShowForm(false);
      fetchHistory();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this medical event?')) {
      try {
        await API.delete(`/medical-history/${id}`);
        fetchHistory();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'Surgery': return '🏥';
      case 'Accident': return '🚨';
      case 'Hospital Visit': return '🏨';
      case 'Diagnosis': return '🔬';
      default: return '📋';
    }
  };

  const getEventColor = (type) => {
    switch (type) {
      case 'Surgery': return '#ef4444';
      case 'Accident': return '#f97316';
      case 'Hospital Visit': return '#8b5cf6';
      case 'Diagnosis': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <div className="main-content">
      <div className="container fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>🏥 Medical History Timeline</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? 'Cancel' : '+ Add Event'}
          </button>
        </div>

        {showForm && (
          <div className="card" style={{ marginBottom: '20px' }}>
            <h3>Add Medical Event</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div>
                  <label>Event Title:</label>
                  <input
                    type="text"
                    value={form.eventTitle}
                    onChange={(e) => setForm({ ...form, eventTitle: e.target.value })}
                    placeholder="e.g., Appendectomy"
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>Event Type:</label>
                  <select
                    value={form.eventType}
                    onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  >
                    <option value="Surgery">Surgery</option>
                    <option value="Accident">Accident</option>
                    <option value="Hospital Visit">Hospital Visit</option>
                    <option value="Diagnosis">Diagnosis</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
              </div>
              <div style={{ marginTop: '15px' }}>
                <label>Description:</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe the event, treatment, outcome, etc."
                  rows={3}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '15px' }}>Save Event</button>
            </form>
          </div>
        )}

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '20px',
            top: '0',
            bottom: '0',
            width: '4px',
            backgroundColor: '#e5e7eb',
            borderRadius: '2px'
          }}></div>

          {history.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
              <p style={{ color: '#6b7280', fontSize: '18px' }}>No medical history events recorded yet.</p>
              <p style={{ color: '#9ca3af' }}>Click "Add Event" to record your first medical event.</p>
            </div>
          ) : (
            history.map((event, index) => (
              <div key={event._id} style={{
                position: 'relative',
                marginBottom: '30px',
                marginLeft: '50px',
              }}>
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute',
                  left: '-39px',
                  top: '0',
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: getEventColor(event.eventType),
                  border: '4px solid white',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                }}>
                  {getEventIcon(event.eventType)}
                </div>

                <div className="card" style={{ borderLeft: `4px solid ${getEventColor(event.eventType)}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{ margin: '0 0 5px 0' }}>{event.eventTitle}</h3>
                      <span style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: getEventColor(event.eventType),
                        marginBottom: '10px'
                      }}>
                        {event.eventType}
                      </span>
                      <p style={{ color: '#6b7280', marginTop: '5px' }}>
                        📅 {new Date(event.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                      {event.description && (
                        <p style={{ marginTop: '10px', lineHeight: '1.6' }}>{event.description}</p>
                      )}
                    </div>
                    <button 
                      onClick={() => handleDelete(event._id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#9ca3af',
                        cursor: 'pointer',
                        padding: '5px'
                      }}
                      title="Delete event"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicalHistory;

