import React, { useEffect, useState } from 'react';
import API from '../services/api';

const MedicineTracker = () => {
  const [medicines, setMedicines] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    startDate: '',
    endDate: '',
    notes: '',
  });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await API.get('/medicines');
      setMedicines(res.data);
      const uniqueNames = [...new Set(res.data.map(m => m.name))];
      setSuggestions(uniqueNames);
    } catch (err) {
      console.error(err);
    }
  };

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await API.put(`/medicines/${editing}`, formData);
        setEditing(null);
      } else {
        await API.post('/medicines', formData);
      }
      setFormData({
        name: '',
        dosage: '',
        frequency: '',
        startDate: '',
        endDate: '',
        notes: '',
      });
      fetchMedicines();
    } catch (err) {
      console.error(err);
    }
  };

  const editMedicine = (medicine) => {
    setFormData({
      name: medicine.name,
      dosage: medicine.dosage,
      frequency: medicine.frequency,
      startDate: medicine.startDate.split('T')[0],
      endDate: medicine.endDate ? medicine.endDate.split('T')[0] : '',
      notes: medicine.notes,
    });
    setEditing(medicine._id);
  };

  const deleteMedicine = async (id) => {
    try {
      await API.delete(`/medicines/${id}`);
      fetchMedicines();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Medicine Tracker</h2>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Medicine Name"
          value={formData.name}
          onChange={onChange}
          list="medicine-suggestions"
          required
        />
        <datalist id="medicine-suggestions">
          {suggestions.map((name, index) => (
            <option key={index} value={name} />
          ))}
        </datalist>
        <input type="text" name="dosage" placeholder="Dosage" value={formData.dosage} onChange={onChange} required />
        <select name="frequency" value={formData.frequency} onChange={onChange} required>
          <option value="">Select Frequency</option>
          <option value="Once a day">Once a day</option>
          <option value="Twice a day">Twice a day</option>
          <option value="Three times a day">Three times a day</option>
          <option value="As needed">As needed</option>
        </select>
        <input type="date" name="startDate" value={formData.startDate} onChange={onChange} required />
        <input type="date" name="endDate" value={formData.endDate} onChange={onChange} />
        <textarea name="notes" placeholder="Notes" value={formData.notes} onChange={onChange}></textarea>
        <button type="submit">{editing ? 'Update' : 'Add'} Medicine</button>
        {editing && <button onClick={() => setEditing(null)}>Cancel</button>}
      </form>
      <ul>
        {medicines.map(medicine => (
          <li key={medicine._id}>
            <h3>{medicine.name}</h3>
            <p>Dosage: {medicine.dosage}</p>
            <p>Frequency: {medicine.frequency}</p>
            <p>Start: {new Date(medicine.startDate).toLocaleDateString()}</p>
            <p>End: {medicine.endDate ? new Date(medicine.endDate).toLocaleDateString() : 'Ongoing'}</p>
            <p>Notes: {medicine.notes}</p>
            <button onClick={() => editMedicine(medicine)}>Edit</button>
            <button onClick={() => deleteMedicine(medicine._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MedicineTracker;