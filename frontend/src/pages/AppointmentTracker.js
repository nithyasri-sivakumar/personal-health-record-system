import React, { useEffect, useState } from 'react';
import API from '../services/api';

const AppointmentTracker = () => {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    doctorName: '',
    hospitalClinic: '',
    date: '',
    time: '',
    purpose: '',
    notes: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await API.get('/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/appointments/${editingId}`, form);
        setEditingId(null);
      } else {
        await API.post('/appointments', form);
      }
      setForm({
        doctorName: '',
        hospitalClinic: '',
        date: '',
        time: '',
        purpose: '',
        notes: '',
      });
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (appointment) => {
    setForm({
      doctorName: appointment.doctorName,
      hospitalClinic: appointment.hospitalClinic,
      date: appointment.date.split('T')[0],
      time: appointment.time,
      purpose: appointment.purpose,
      notes: appointment.notes,
    });
    setEditingId(appointment._id);
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/appointments/${id}`);
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  const upcomingAppointments = appointments.filter(app => new Date(app.date) >= new Date()).sort((a, b) => new Date(a.date) - new Date(b.date));
  const pastAppointments = appointments.filter(app => new Date(app.date) < new Date()).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div style={{ padding: '20px' }}>
      <h2>Appointment Tracker</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '40px', border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
        <h3>{editingId ? 'Edit Appointment' : 'Add New Appointment'}</h3>
        <div style={{ marginBottom: '10px' }}>
          <label>Doctor Name:</label>
          <input
            type="text"
            value={form.doctorName}
            onChange={(e) => setForm({ ...form, doctorName: e.target.value })}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Hospital/Clinic Name:</label>
          <input
            type="text"
            value={form.hospitalClinic}
            onChange={(e) => setForm({ ...form, hospitalClinic: e.target.value })}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Date:</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Time:</label>
          <input
            type="time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Purpose of Visit:</label>
          <input
            type="text"
            value={form.purpose}
            onChange={(e) => setForm({ ...form, purpose: e.target.value })}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Notes:</label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px' }}>{editingId ? 'Update' : 'Add'} Appointment</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ doctorName: '', hospitalClinic: '', date: '', time: '', purpose: '', notes: '' }); }} style={{ marginLeft: '10px', padding: '10px 20px' }}>Cancel</button>}
      </form>

      <div>
        <h3>Upcoming Appointments</h3>
        {upcomingAppointments.length > 0 ? (
          <ul>
            {upcomingAppointments.map(app => (
              <li key={app._id} style={{ marginBottom: '10px', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
                <strong>{app.doctorName}</strong> at {app.hospitalClinic} on {new Date(app.date).toLocaleDateString()} at {app.time}
                {app.purpose && <p>Purpose: {app.purpose}</p>}
                {app.notes && <p>Notes: {app.notes}</p>}
                <button onClick={() => handleEdit(app)} style={{ marginRight: '10px' }}>Edit</button>
                <button onClick={() => handleDelete(app._id)}>Delete</button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No upcoming appointments.</p>
        )}
      </div>

      <div style={{ marginTop: '40px' }}>
        <h3>Past Appointments</h3>
        {pastAppointments.length > 0 ? (
          <ul>
            {pastAppointments.map(app => (
              <li key={app._id} style={{ marginBottom: '10px', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
                <strong>{app.doctorName}</strong> at {app.hospitalClinic} on {new Date(app.date).toLocaleDateString()} at {app.time}
                {app.purpose && <p>Purpose: {app.purpose}</p>}
                {app.notes && <p>Notes: {app.notes}</p>}
                <button onClick={() => handleEdit(app)} style={{ marginRight: '10px' }}>Edit</button>
                <button onClick={() => handleDelete(app._id)}>Delete</button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No past appointments.</p>
        )}
      </div>
    </div>
  );
};

export default AppointmentTracker;