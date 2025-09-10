import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Signup({ onSignup }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [course, setCourse] = useState('MERN Bootcamp');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await api.signup({ name, email, password, role: 'student', course });
      localStorage.setItem('token', data.token);
      onSignup(data.user);
      navigate('/student');
    } catch (err) {
      setErr(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Sign Up (Student)</h2>
      <form onSubmit={submit}>
        <div><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required/></div>
        <div style={{ marginTop:10 }}><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
        <div style={{ marginTop:10 }}><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
        <div style={{ marginTop:10 }}><input placeholder="Course" value={course} onChange={e=>setCourse(e.target.value)} required/></div>
        <div style={{ marginTop:10 }}><button type="submit">Sign Up</button></div>
      </form>
      {err && <p style={{color:'red'}}>{err}</p>}
    </div>
  );
}
