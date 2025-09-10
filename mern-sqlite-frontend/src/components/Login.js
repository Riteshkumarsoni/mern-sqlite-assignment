import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await api.login({ email, password });
      localStorage.setItem('token', data.token);
      onLogin(data.user);
      navigate(data.user.role === 'admin' ? '/admin' : '/student');
    } catch (err) {
      setErr(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
        <div style={{ marginTop:10 }}><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
        <div style={{ marginTop:10 }}><button type="submit">Login</button></div>
      </form>
      {err && <p style={{color:'red'}}>{err}</p>}
      <p>Don't have account? <Link to="/signup">Sign up</Link></p>
    </div>
  );
}
