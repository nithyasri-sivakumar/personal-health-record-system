import React, { useEffect, useState } from 'react';
import API from '../services/api';

const VaccinationTracker = () => {
  const [vaccinations, setVaccinations] = useState([]);
  const [form, setForm] = useState({
    vaccineName: '',
    dateTaken: '',
    nextDoseDate: '',
    hospitalClinic: '',
    notes: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchVaccinations();
  }, []);

  const fetchVaccinations = async () => {
    try {
      const res = await API.get('/vaccines');
      setVaccinations(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/vaccines/${editingId}`, form);
        setEditingId(null);
      } else {
        await API.post('/vaccines', form);
      }
      setForm({
        vaccineName: '',
        dateTaken: '',
        nextDoseDate: '',
        hospitalClinic: '',
        notes: '',
      });
      fetchVaccinations();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (vaccination) => {
    setForm({
      vaccineName: vaccination.vaccineName,
      dateTaken: vaccination.dateTaken.split('T')[0],
      nextDoseDate: vaccination.nextDoseDate ? vaccination.nextDoseDate.split('T')[0] : '',
      hospitalClinic: vaccination.hospitalClinic,
      notes: vaccination.notes,
    });
    setEditingId(vaccination._id);
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/vaccines/${id}`);
      fetchVaccinations();
    } catch (err) {
      console.error(err);
    }
  };

  const upcomingVaccinations = vaccinations.filter(vac => vac.nextDoseDate && new Date(vac.nextDoseDate) >= new Date()).sort((a, b) => new Date(a.nextDoseDate) - new Date(b.nextDoseDate));

  return (
    <div style={{ padding: '20px' }}>
      <h2>Vaccination Tracker</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '40px', border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
        <h3>{editingId ? 'Edit Vaccination' : 'Add New Vaccination'}</h3>
        <div style={{ marginBottom: '10px' }}>
          <label>Vaccine Name:</label>
          <input
            type="text"
            value={form.vaccineName}
            onChange={(e) => setForm({ ...form, vaccineName: e.target.value })}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Date Taken:</label>
          <input
            type="date"
            value={form.dateTaken}
            onChange={(e) => setForm({ ...form, dateTaken: e.target.value })}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Next Dose Date (optional):</label>
          <input
            type="date"
            value={form.nextDoseDate}
            onChange={(e) => setForm({ ...form, nextDoseDate: e.target.value })}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Hospital/Clinic:</label>
          <input
            type="text"
            value={form.hospitalClinic}
            onChange={(e) => setForm({ ...form, hospitalClinic: e.target.value })}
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
        <button type="submit" style={{ padding: '10px 20px' }}>{editingId ? 'Update' : 'Add'} Vaccination</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ vaccineName: '', dateTaken: '', nextDoseDate: '', hospitalClinic: '', notes: '' }); }} style={{ marginLeft: '10px', padding: '10px 20px' }}>Cancel</button>}
      </form>

      <div>
        <h3>Vaccination History</h3>
        {vaccinations.length > 0 ? (
          <ul>
            {vaccinations.map(vac => (
              <li key={vac._id} style={{ marginBottom: '10px', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
                <strong>{vac.vaccineName}</strong> taken on {new Date(vac.dateTaken).toLocaleDateString()}
                {vac.nextDoseDate && <p>Next Dose: {new Date(vac.nextDoseDate).toLocaleDateString()}</p>}
                {vac.hospitalClinic && <p>Hospital/Clinic: {vac.hospitalClinic}</p>}
                {vac.notes && <p>Notes: {vac.notes}</p>}
                <button onClick={() => handleEdit(vac)} style={{ marginRight: '10px' }}>Edit</button>
                <button onClick={() => handleDelete(vac._id)}>Delete</button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No vaccinations recorded.</p>
        )}
      </div>

      <div style={{ marginTop: '40px' }}>
        <h3>Upcoming Vaccination Reminders</h3>
        {upcomingVaccinations.length > 0 ? (
          <ul>
            {upcomingVaccinations.map(vac => (
              <li key={vac._id}>
                <strong>{vac.vaccineName}</strong> next dose on {new Date(vac.nextDoseDate).toLocaleDateString()}
              </li>
            ))}
          </ul>
        ) : (
          <p>No upcoming vaccinations.</p>
        )}
      </div>
    </div>
  );
};

export default VaccinationTracker;