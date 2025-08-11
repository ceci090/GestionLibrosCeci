// services/librosService.js
import { fetchWithAuth } from '../components/utils/fetchWithAuth';


const API_URL = "https://librocecisitio.somee.com/api/LibroMaterial";

export const obtenerLibros = async () => {
  const response = await fetchWithAuth(API_URL);
  if (!response.ok) throw new Error('Error al obtener libros');
  return await response.json();
};

export const obtenerLibroPorId = async (id) => {
  const response = await fetchWithAuth(`${API_URL}/${id}`);
  if (!response.ok) throw new Error('Libro no encontrado');
  return await response.json();
};

export const crearLibro = async (libro) => {
  const response = await fetchWithAuth(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(libro),
  });
  if (!response.ok) throw new Error('Error al crear el libro');
  return response;
};

export const actualizarLibro = async (id, libro) => {
  const response = await fetchWithAuth(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(libro),
  });
  if (!response.ok) throw new Error('Error al actualizar el libro');
  return response;
};

export const eliminarLibro = async (id) => {
  const response = await fetchWithAuth(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Error al eliminar el libro');
  return response;
};
