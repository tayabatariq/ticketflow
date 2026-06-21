import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Signup from '../pages/auth/Signup';
// Import karein baki pages (Jab aap bana lein)
// import Login from '../pages/auth/Login';
// import VerifyOTP from '../pages/auth/VerifyOTP';
// import AdminDashboard from '../pages/admin/AdminDashboard';
const Routerss = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/signup" element={<Signup />} />
      {/* <Route path="/login" element={<Login />} /> */}
      {/* <Route path="/verify-otp" element={<VerifyOTP />} /> */}


      {/* Default Route - Agar koi galat URL likhay toh signup par bhej dein */}
      <Route path="/" element={<Navigate to="/signup" />} />

      {/* Dashboards (Inhein baad mein Protected banayenge) */}
      {/* <Route path="/admin-dashboard" element={<AdminDashboard />} /> */}
    </Routes>
  );
};

export default Routerss;