// utils/fetchWithAuth.js
import { getAuthHeader } from './auth';

const refreshAccessToken = async () => {
  const refreshToken = localStorage.getItem('refreshToken');

  const response = await fetch('https://loginuser.somee.com/api/User/refresh', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ refreshToken }) // Ya no necesitas enviar el email
  });

  if (!response.ok) throw new Error('No se pudo renovar el token');

  const data = await response.json();
  localStorage.setItem('token', data.token);

  // Ya NO actualices el refreshToken si no lo estás renovando
  // localStorage.setItem('refreshToken', data.refreshToken);
};

export const fetchWithAuth = async (url, options = {}, retry = true) => {
  const headers = {
    ...options.headers,
    ...getAuthHeader()
  };

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401 && retry) {
    try {
      await refreshAccessToken();
      return await fetchWithAuth(url, options, false); // Retry with new token
    } catch (err) {
      throw new Error('Sesión expirada. Por favor inicia sesión de nuevo.');
    }
  }

  return response;
};
