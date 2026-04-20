import React, { useEffect, useState } from 'react';
import API from '../services/api';

const UploadReports = () => {
  const [reports, setReports] = useState([]);
  const [formData, setFormData] = useState({
    category: '',
    notes: '',
    file: null,
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await API.get('/reports');
      setReports(res.data);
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
    data.append('file', formData.file);
    data.append('category', formData.category);
    data.append('notes', formData.notes);

    try {
      await API.post('/reports/upload', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setFormData({ category: '', notes: '', file: null });
      fetchReports();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteReport = async (id) => {
    try {
      await API.delete(`/reports/${id}`);
      fetchReports();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Upload Reports</h2>
      <form onSubmit={onSubmit}>
        <input type="text" name="category" placeholder="Category" value={formData.category} onChange={onChange} required />
        <textarea name="notes" placeholder="Notes" value={formData.notes} onChange={onChange}></textarea>
        <input type="file" name="file" accept=".pdf,.jpg,.png" onChange={onChange} required />
        <button type="submit">Upload Report</button>
      </form>
      <ul>
        {reports.map(report => (
          <li key={report._id}>
            <p>File: {report.fileName}</p>
            <p>Category: {report.category}</p>
            <p>Notes: {report.notes}</p>
            <p>Uploaded: {new Date(report.uploadDate).toLocaleDateString()}</p>
            <a href={`http://localhost:5000/${report.filePath}`} target="_blank">Download</a>
            <button onClick={() => deleteReport(report._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UploadReports;