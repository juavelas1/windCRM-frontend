import axios from 'axios';

const API = import.meta.env.VITE_API_URL + '/auth';

// Iniciar sesión (login)
export const login = async (email: string, password: string) => {
  const params = new URLSearchParams();
  params.append('username', email);
  params.append('password', password);
  return axios.post(`${API}/login`, params);
};

// Registro de usuario
export const register = async (data: {
  email: string;
  password: string;
  full_name: string;
  is_active: boolean;
  created_at: string;
}) => {
  return axios.post(`${API}/register`, data);
};

// Obtener usuario actual con JWT
export const getCurrentUser = async (token: string) => {
  return axios
    .get(`${API}/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data);
};

// Logout y revocar token
export const logout = async (token: string) => {
  return axios.post(
    `${API}/logout`,
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
};
