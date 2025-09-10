import React, { useEffect, useState } from 'react';
import api from '../utils/api';

export default function StudentDashboard({ user, onLogout }) {
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({});

  const load = async () => {
    try {
      const data = await api.getMyProfile();
      setProfile(data);
      setForm({ name: data.name, email: data.email, course: data.course });
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await api.updateMyProfile(form);
      setProfile(data);
      setEditMode(false);
    } catch (err) {
      alert(err.message);
    }
  };

  if (!profile) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h2>Student Dashboard</h2>
        <div>
          <strong>{user.name} ({user.email})</strong>
          <button style={{ marginLeft: 10 }} onClick={onLogout}>Logout</button>
        </div>
      </div>

      {!editMode ? (
        <div style={{ marginTop: 16 }}>
          <p><b>Name:</b> {profile.name}</p>
          <p><b>Email:</b> {profile.email}</p>
          <p><b>Course:</b> {profile.course}</p>
          <p><b>Enrollment:</b> {profile.enrollmentDate}</p>
          <button onClick={() => setEditMode(true)}>Edit Profile</button>
        </div>
      ) : (
        <form onSubmit={submit} style={{ marginTop: 16 }}>
          <div><input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required /></div>
          <div style={{ marginTop:8 }}><input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required /></div>
          <div style={{ marginTop:8 }}><input value={form.course} onChange={e=>setForm({...form, course:e.target.value})} required /></div>
          <div style={{ marginTop:8 }}>
            <button type="submit">Save</button>
            <button type="button" onClick={()=>setEditMode(false)} style={{ marginLeft:8 }}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
