import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">Welcome to WindCRM</h1>
      <p className="text-lg text-gray-700 mb-6">Manage your business with ease.</p>
      <div className="space-x-4">
        <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Login</Link>
        <Link to="/register" className="bg-gray-300 text-gray-900 px-4 py-2 rounded hover:bg-gray-400">Register</Link>
      </div>
    </div>
  );
};

export default Home;
