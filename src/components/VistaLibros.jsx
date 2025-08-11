// components/VistaLibros.jsx
import React from 'react';
import ListaLibros from './ListaLibros';

const VistaLibros = () => {
  return (
    <div className="vista-libros-container">
      <h2 className="vista-libros-title">Libros</h2>
      <ListaLibros />
    </div>
  );
};

export default VistaLibros;
