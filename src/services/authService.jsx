import axios from 'axios';

const API_URL = 'https://loginceci.somee.com/api/User';

export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  return response.data;
};

export const register = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  return response.data;
};

export const forgotPassword = async (email, description, newPassword) => {
  const response = await axios.put(`${API_URL}/update-password`, {
    Email: email,
    Descripcion: description,
    NuevaPassword: newPassword
  });
  return response.data;
};