import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/auth';
import { useAuth } from './AuthProvider';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      const response = await login(email, password);
      const token = response.data.access_token;

      localStorage.setItem('token', token);

      // Opcional: obtener usuario actual y setear en contexto
      const userRes = await fetch(import.meta.env.VITE_API_URL + '/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });

      const user = await userRes.json();
      setUser(user);

      navigate('/dashboard'); // Redirige tras login exitoso
    } catch (err) {
      console.error(err);
      setErrorMsg('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 shadow-md rounded w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4 text-center">Login to WindCRM</h2>

        {errorMsg && (
          <div className="mb-4 text-red-600 text-sm">
            {errorMsg}
          </div>
        )}

        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 px-3 py-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1 text-sm font-medium">Password</label>
          <input
            type="password"
            className="w-full border border-gray-300 px-3 py-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition duration-200"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
