import React from 'react';
import { useAuth } from '../auth/AuthProvider';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Welcome to WindCRM Dashboard</h1>
      {user ? (
        <p className="text-lg">Logged in as: <strong>{user.full_name || user.email}</strong></p>
      ) : (
        <p className="text-lg text-red-500">No user info available</p>
      )}
    </div>
  );
};

export default Dashboard;
