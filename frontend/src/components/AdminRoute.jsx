import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminRoute(props) {
  var auth = useAuth();

  if (auth.loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!auth.user || auth.user.role !== 'admin') {
    return <Navigate to="/" />;
  }

  return props.children;
}

export default AdminRoute;