import React from 'react';
import { Navigate } from 'react-router-dom';
import Layout from './Layout';

function ProtectedRoute({ children }) {
  const user = localStorage.getItem('user');
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return <Layout>{children}</Layout>;
}

export default ProtectedRoute;
