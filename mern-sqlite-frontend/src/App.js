import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/AdminDashboard';
import StudentDashboard from './components/StudentDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import api from './utils/api';

function App() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>MERN Intern Assignment — Demo</h1>
      <Routes>
        <Route path="/" element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/student'} /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="/signup" element={<Signup onSignup={setUser} />} />

        <Route path="/admin" element={
          <ProtectedRoute user={user} allowedRole="admin">
            <AdminDashboard user={user} onLogout={() => { setUser(null); localStorage.removeItem('token'); localStorage.removeItem('user'); }} />
          </ProtectedRoute>
        } />

        <Route path="/student" element={
          <ProtectedRoute user={user} allowedRole="student">
            <StudentDashboard user={user} onLogout={() => { setUser(null); localStorage.removeItem('token'); localStorage.removeItem('user'); }} />
          </ProtectedRoute>
        } />

        <Route path="*" element={<div>Page not found</div>} />
      </Routes>
    </div>
  );
}

export default App;
