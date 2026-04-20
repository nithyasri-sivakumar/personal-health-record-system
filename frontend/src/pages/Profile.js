import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState({});
  const [editing, setEditing] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    age: '',
    gender: '',
    bloodGroup: '',
    allergies: '',
    emergencyContact: '',
    emergencyContactName: '',
    currentMedications: '',
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/auth/profile');
        setUser(res.data);
        setForm({
          fullName: res.data.fullName || '',
          email: res.data.email || '',
          age: res.data.age || '',
          gender: res.data.gender || '',
          bloodGroup: res.data.bloodGroup || '',
          allergies: res.data.allergies || '',
          emergencyContact: res.data.emergencyContact || '',
          emergencyContactName: res.data.emergencyContactName || '',
          currentMedications: res.data.currentMedications || '',
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put('/auth/profile', form);
      setUser(res.data);
      setEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }
    
    if (passwordForm.newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    try {
      await API.put('/auth/password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordSuccess('Password updated successfully');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setChangingPassword(false);
    } catch (err) {
      setPasswordError(err.response?.data?.msg || 'Failed to change password');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently deleted.')) {
      if (window.confirm('This is your final warning. All your medical records, reports, appointments, and other data will be permanently deleted. Continue?')) {
        try {
          await API.delete('/auth/profile');
          localStorage.removeItem('token');
          navigate('/login');
        } catch (err) {
          console.error(err);
        }
      }
    }
  };

  return (
    <div className="main-content">
      <div className="container fade-in">
        <h1>👤 Profile Settings</h1>
        
        {/* Emergency Information Card */}
        <div className="card" style={{ marginBottom: '20px', borderLeft: '4px solid #ef4444' }}>
          <h2 style={{ color: '#ef4444' }}>🚨 Emergency Information</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
            <div>
              <strong>Blood Group:</strong>
              <p>{user.bloodGroup || 'Not set'}</p>
            </div>
            <div>
              <strong>Allergies:</strong>
              <p>{user.allergies || 'None listed'}</p>
            </div>
            <div>
              <strong>Emergency Contact:</strong>
              <p>{user.emergencyContact ? `${user.emergencyContactName || ''} - ${user.emergencyContact}` : 'Not set'}</p>
            </div>
            <div>
              <strong>Current Medications:</strong>
              <p>{user.currentMedications || 'None listed'}</p>
            </div>
          </div>
        </div>

        {/* Profile Information */}
        <div className="card" style={{ marginBottom: '20px' }}>
          {!editing ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>👤 Personal Information</h2>
                <button onClick={() => setEditing(true)} className="btn btn-primary">Edit Profile</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' }}>
                <div><p><strong>Name:</strong> {user.fullName}</p></div>
                <div><p><strong>Email:</strong> {user.email}</p></div>
                <div><p><strong>Age:</strong> {user.age}</p></div>
                <div><p><strong>Gender:</strong> {user.gender}</p></div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUpdate}>
              <h3>Edit Profile</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div>
                  <label>Full Name:</label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>Email:</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>Age:</label>
                  <input
                    type="number"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>Gender:</label>
                  <select
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              
              <h4 style={{ marginTop: '20px' }}>Emergency Information</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div>
                  <label>Blood Group:</label>
                  <select
                    value={form.bloodGroup}
                    onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
                <div>
                  <label>Allergies:</label>
                  <input
                    type="text"
                    value={form.allergies}
                    onChange={(e) => setForm({ ...form, allergies: e.target.value })}
                    placeholder="e.g., Penicillin, Peanuts"
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>Emergency Contact Name:</label>
                  <input
                    type="text"
                    value={form.emergencyContactName}
                    onChange={(e) => setForm({ ...form, emergencyContactName: e.target.value })}
                    placeholder="Contact name"
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>Emergency Contact Number:</label>
                  <input
                    type="text"
                    value={form.emergencyContact}
                    onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
                    placeholder="Phone number"
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label>Current Medications:</label>
                  <input
                    type="text"
                    value={form.currentMedications}
                    onChange={(e) => setForm({ ...form, currentMedications: e.target.value })}
                    placeholder="List current medications"
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
              </div>
              
              <div style={{ marginTop: '20px' }}>
                <button type="submit" className="btn btn-primary">Update Profile</button>
                <button type="button" onClick={() => setEditing(false)} className="btn btn-secondary" style={{ marginLeft: '10px' }}>Cancel</button>
              </div>
            </form>
          )}
        </div>

        {/* Change Password */}
        <div className="card" style={{ marginBottom: '20px' }}>
          {!changingPassword ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>🔒 Change Password</h2>
              <button onClick={() => setChangingPassword(true)} className="btn btn-secondary">Change Password</button>
            </div>
          ) : (
            <form onSubmit={handlePasswordChange}>
              <h3>Change Password</h3>
              {passwordError && <p style={{ color: 'red' }}>{passwordError}</p>}
              {passwordSuccess && <p style={{ color: 'green' }}>{passwordSuccess}</p>}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div>
                  <label>Current Password:</label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>New Password:</label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
                <div>
                  <label>Confirm New Password:</label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    required
                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                  />
                </div>
              </div>
              <div style={{ marginTop: '20px' }}>
                <button type="submit" className="btn btn-primary">Update Password</button>
                <button type="button" onClick={() => setChangingPassword(false)} className="btn btn-secondary" style={{ marginLeft: '10px' }}>Cancel</button>
              </div>
            </form>
          )}
        </div>

        {/* Delete Account */}
        <div className="card" style={{ borderLeft: '4px solid #dc2626' }}>
          <h2 style={{ color: '#dc2626' }}>⚠️ Danger Zone</h2>
          <p>Once you delete your account, there is no going back. Please be certain.</p>
          <button 
            onClick={handleDelete} 
            style={{ 
              padding: '10px 20px', 
              backgroundColor: '#dc2626', 
              color: 'white', 
              border: 'none', 
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Delete My Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;

