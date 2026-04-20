import React, { useEffect, useState } from 'react';
import API from '../services/api';

const MedicineCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [medicines, setMedicines] = useState([]);
  const [allMedicines, setAllMedicines] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMedicine, setNewMedicine] = useState({
    name: '',
    dosage: '',
    frequency: 'Once daily',
    startDate: selectedDate,
    endDate: '',
    time: '09:00',
    notes: '',
  });

  useEffect(() => {
    fetchMedicinesForDate();
    fetchAllMedicines();
  }, [selectedDate]);

  const fetchMedicinesForDate = async () => {
    try {
      const res = await API.get(`/medicines/taken/${selectedDate}`);
      setMedicines(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAllMedicines = async () => {
    try {
      const res = await API.get('/medicines');
      setAllMedicines(res.data);
      // Get unique medicine names for suggestions
      const uniqueNames = [...new Set(res.data.map(med => med.name))];
      setSuggestions(uniqueNames);
    } catch (err) {
      console.error(err);
    }
  };

  const handleTakenChange = async (medicineId, taken, notes) => {
    try {
      await API.post('/medicines/taken', {
        medicineId,
        date: selectedDate,
        taken,
        notes,
      });
      fetchMedicinesForDate();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddMedicine = async (e) => {
    e.preventDefault();
    try {
      await API.post('/medicines', newMedicine);
      setShowAddForm(false);
      setNewMedicine({
        name: '',
        dosage: '',
        frequency: 'Once daily',
        startDate: selectedDate,
        endDate: '',
        time: '09:00',
        notes: '',
      });
      fetchMedicinesForDate();
      fetchAllMedicines();
    } catch (err) {
      console.error(err);
    }
  };

  const handleNameChange = (value) => {
    setNewMedicine({ ...newMedicine, name: value });
    // Filter suggestions based on input
    const filtered = allMedicines
      .map(med => med.name)
      .filter(name => name.toLowerCase().includes(value.toLowerCase()));
    setSuggestions([...new Set(filtered)]);
  };

  const getDayName = (date) => {
    return new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
  };

  const getNext7Days = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  return (
    <div className="main-content">
      <div className="container fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>📅 Medicine Calendar</h1>
          <button onClick={() => setShowAddForm(!showAddForm)} className="btn btn-primary">
            {showAddForm ? 'Cancel' : '+ Add Medicine'}
          </button>
        </div>

        {/* Add Medicine Form */}
        {showAddForm && (
          <div className="card" style={{ marginBottom: '20px' }}>
            <h3>Add New Medicine</h3>
            <form onSubmit={handleAddMedicine}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div>
                  <label>Medicine Name:</label>
                  <input
                    type="text"
                    value={newMedicine.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    onFocus={() => setSuggestions(suggestions)}
                    placeholder="Enter medicine name"
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                    list="medicine-suggestions"
                  />
                  <datalist id="medicine-suggestions">
                    {suggestions.map((name, index) => (
                      <option key={index} value={name} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label>Dosage:</label>
                  <input
                    type="text"
                    value={newMedicine.dosage}
                    onChange={(e) => setNewMedicine({ ...newMedicine, dosage: e.target.value })}
                    placeholder="e.g., 500mg, 2 tablets"
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>Frequency:</label>
                  <select
                    value={newMedicine.frequency}
                    onChange={(e) => setNewMedicine({ ...newMedicine, frequency: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  >
                    <option value="Once daily">Once daily</option>
                    <option value="Twice daily">Twice daily</option>
                    <option value="Three times daily">Three times daily</option>
                    <option value="Every 8 hours">Every 8 hours</option>
                    <option value="As needed">As needed</option>
                  </select>
                </div>
                <div>
                  <label>Time:</label>
                  <input
                    type="time"
                    value={newMedicine.time}
                    onChange={(e) => setNewMedicine({ ...newMedicine, time: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>Start Date:</label>
                  <input
                    type="date"
                    value={newMedicine.startDate}
                    onChange={(e) => setNewMedicine({ ...newMedicine, startDate: e.target.value })}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>End Date (Optional):</label>
                  <input
                    type="date"
                    value={newMedicine.endDate}
                    onChange={(e) => setNewMedicine({ ...newMedicine, endDate: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
              </div>
              <div style={{ marginTop: '15px' }}>
                <label>Notes:</label>
                <input
                  type="text"
                  value={newMedicine.notes}
                  onChange={(e) => setNewMedicine({ ...newMedicine, notes: e.target.value })}
                  placeholder="Additional notes"
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '15px' }}>Add Medicine</button>
            </form>
          </div>
        )}

        {/* Week Navigation */}
        <div className="card" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3>{getDayName(selectedDate)} - {new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</h3>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{ padding: '8px' }}
            />
          </div>
          
          {/* Quick Day Selection */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {getNext7Days().map((date) => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                style={{
                  padding: '10px 15px',
                  border: selectedDate === date ? '2px solid #3b82f6' : '1px solid #e5e7eb',
                  borderRadius: '8px',
                  backgroundColor: selectedDate === date ? '#3b82f6' : 'white',
                  color: selectedDate === date ? 'white' : '#374151',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: '12px' }}>{new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{new Date(date).getDate()}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Daily Medicines List */}
        <div className="card">
          <h3>💊 Medicines for Today</h3>
          {medicines.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <p style={{ fontSize: '18px' }}>No medicines scheduled for this date.</p>
              <p>Click "Add Medicine" to schedule medicines for today.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '15px' }}>
              {medicines.map((med) => (
                <div
                  key={med._id}
                  style={{
                    padding: '15px',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    backgroundColor: med.taken ? '#f0fdf4' : 'white',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}
                >
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <h4 style={{ margin: '0 0 5px 0', color: med.taken ? '#16a34a' : '#374151' }}>
                      {med.name} {med.taken && '✓'}
                    </h4>
                    <p style={{ margin: '0', color: '#6b7280' }}>
                      💊 {med.dosage} | 🕐 {med.time || 'Not specified'} | 🔄 {med.frequency}
                    </p>
                    {med.notes && (
                      <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#9ca3af' }}>
                        📝 {med.notes}
                      </p>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={med.taken || false}
                        onChange={(e) => handleTakenChange(med._id, e.target.checked, med.notes)}
                        style={{ width: '20px', height: '20px' }}
                      />
                      <span style={{ fontWeight: 'bold', color: med.taken ? '#16a34a' : '#6b7280' }}>
                        {med.taken ? 'Taken' : 'Not Taken'}
                      </span>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicineCalendar;

