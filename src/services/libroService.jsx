import { getAuthHeader } from '../components/utils/auth.jsx';

const API_URL = "https://libreriamysql.somee.com/api/LibroMaterial";

export const obtenerLibros = async () => {
  const response = await fetch(API_URL, {
    headers: {
      ...getAuthHeader()
    }
  });
  if (!response.ok) throw new Error('Error al obtener libros');
  return await response.json();
};

export const obtenerLibroPorId = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: {
      ...getAuthHeader()
    }
  });
  if (!response.ok) throw new Error('Libro no encontrado');
  return await response.json();
};

export const crearLibro = async (libro) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader()
    },
    body: JSON.stringify(libro),
  });
  if (!response.ok) throw new Error('Error al crear el libro');
  return response;
};

export const actualizarLibro = async (id, libro) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader()
    },
    body: JSON.stringify(libro),
  });
  if (!response.ok) throw new Error('Error al actualizar el libro');
  return response;
};

export const eliminarLibro = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: {
      ...getAuthHeader()
    }
  });
  if (!response.ok) throw new Error('Error al eliminar el libro');
  return response;
};
