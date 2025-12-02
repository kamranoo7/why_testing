import React from 'react';
import { Routes, Route } from 'react-router-dom'; // Make sure to import Routes and Route
import Register from './pages/Register'; // Ensure the correct paths for your components
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

const AllRoutes = () => {
  return (
    
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    
  );
};

export default AllRoutes;
