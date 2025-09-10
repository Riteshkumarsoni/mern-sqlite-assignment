import React, { useEffect, useState } from 'react';
import api from '../utils/api';

export default function AdminDashboard({ user, onLogout }) {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', course: '' });
  const [editId, setEditId] = useState(null);

  const load = async () => {
    try {
      const data = await api.getAllStudents();
      setStudents(data);
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.updateStudent(editId, form);
        setEditId(null);
      } else {
        await api.createStudent(form);
      }
      setForm({ name: '', email: '', course: '' });
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const startEdit = (s) => {
    setEditId(s.id);
    setForm({ name: s.name, email: s.email, course: s.course });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete student?')) return;
    await api.deleteStudent(id);
    load();
  };

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h2>Admin Dashboard</h2>
        <div>
          <strong>{user.name} ({user.email})</strong>
          <button style={{ marginLeft: 10 }} onClick={onLogout}>Logout</button>
        </div>
      </div>

      <form onSubmit={submit} style={{ marginTop: 10 }}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required style={{ marginLeft: 8 }} />
        <input placeholder="Course" value={form.course} onChange={e=>setForm({...form, course:e.target.value})} required style={{ marginLeft: 8 }} />
        <button type="submit" style={{ marginLeft: 8 }}>{editId ? 'Update' : 'Create'}</button>
        {editId && <button type="button" onClick={()=>{ setEditId(null); setForm({name:'',email:'',course:''}) }} style={{ marginLeft:8 }}>Cancel</button>}
      </form>

      <table border="1" cellPadding="8" style={{ marginTop: 16, width: '100%', borderCollapse:'collapse' }}>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Enrollment</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>{s.enrollmentDate}</td>
              <td>
                <button onClick={()=>startEdit(s)}>Edit</button>
                <button style={{ marginLeft:8 }} onClick={()=>remove(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
