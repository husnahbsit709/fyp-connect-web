import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/StudentDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default page (Login) */}
        <Route path="/" element={<Login />} />
        
        {/* Signup page */}
        <Route path="/signup" element={<Signup />} />

        {/* Student dashboard */}
        <Route path="/dashboard" element={<StudentDashboard />} />

        {/* Startup/company dashboard */}
        <Route path="/company" element={<CompanyDashboard />} />

        {/* Admin dashboard */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;