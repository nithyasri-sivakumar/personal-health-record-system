import React, { useEffect, useState } from 'react';
import API from '../services/api';

const MedicalRecords = () => {
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    recordType: '',
    hospitalClinic: '',
    doctorName: '',
    date: '',
    description: '',
    file: null,
  });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const res = await API.get('/records');
      setRecords(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const onChange = (e) => {
    if (e.target.name === 'file') {
      setFormData({ ...formData, file: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (formData[key]) data.append(key, formData[key]);
    });

    try {
      if (editing) {
        await API.put(`/records/${editing}`, formData);
        setEditing(null);
      } else {
        await API.post('/records', data);
      }
      setFormData({
        title: '',
        recordType: '',
        hospitalClinic: '',
        doctorName: '',
        date: '',
        description: '',
        file: null,
      });
      fetchRecords();
    } catch (err) {
      console.error(err);
    }
  };

  const editRecord = (record) => {
    setFormData({
      title: record.title,
      recordType: record.recordType,
      hospitalClinic: record.hospitalClinic,
      doctorName: record.doctorName,
      date: record.date.split('T')[0],
      description: record.description,
      file: null,
    });
    setEditing(record._id);
  };

  const deleteRecord = async (id) => {
    try {
      await API.delete(`/records/${id}`);
      fetchRecords();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
      <h2>Medical Records</h2>
      <form onSubmit={onSubmit}>
        <input type="text" name="title" placeholder="Record Title" value={formData.title} onChange={onChange} required />
        <select name="recordType" value={formData.recordType} onChange={onChange} required>
          <option value="">Select Type</option>
          <option value="X-ray">X-ray</option>
          <option value="Scan">Scan</option>
          <option value="Blood Test">Blood Test</option>
          <option value="Prescription">Prescription</option>
          <option value="Other">Other</option>
        </select>
        <input type="text" name="hospitalClinic" placeholder="Hospital/Clinic Name" value={formData.hospitalClinic} onChange={onChange} />
        <input type="text" name="doctorName" placeholder="Doctor Name" value={formData.doctorName} onChange={onChange} />
        <input type="date" name="date" value={formData.date} onChange={onChange} required />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={onChange}></textarea>
        <input type="file" name="file" accept=".pdf,.jpg,.png" onChange={onChange} />
        <button type="submit">{editing ? 'Update' : 'Add'} Record</button>
        {editing && <button onClick={() => setEditing(null)}>Cancel</button>}
      </form>
      <ul>
        {records.map(record => (
          <li key={record._id}>
            <h3>{record.title}</h3>
            <p>Type: {record.recordType}</p>
            <p>Hospital: {record.hospitalClinic}</p>
            <p>Doctor: {record.doctorName}</p>
            <p>Date: {new Date(record.date).toLocaleDateString()}</p>
            <p>{record.description}</p>
            {record.file && <a href={`http://localhost:5000/${record.file}`} target="_blank">View File</a>}
            <button onClick={() => editRecord(record)}>Edit</button>
            <button onClick={() => deleteRecord(record._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MedicalRecords;