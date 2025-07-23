import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';

const ForgotPassword = () => {
  const [formData, setFormData] = useState({
    email: '',
    descripcion: ''
  });
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Primero validamos el email y descripción
      const response = await axios.get(`https://loginuser.somee.com/api/User/${formData.email}`);
      
      if (response.data && response.data.descripcion === formData.descripcion) {
        // Si es válido, pasamos a la segunda pantalla
        navigate('/forgot-password-step2', {
          state: {
            email: formData.email,
            descripcion: formData.descripcion
          }
        });
      } else {
        setError('La descripción no coincide con nuestros registros');
      }
    } catch (err) {
      setError('Usuario no encontrado o error de conexión');
    }
  };

  return (
    <AuthLayout>
      <div className="auth-form">
        <h2>Verificación de Identidad</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email registrado:</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Tu canción favorita?</label>
            <input
              type="text"
              name="descripcion"
              className="form-control"
              value={formData.descripcion}
              onChange={handleChange}
              required
              placeholder="La que ingresaste al registrarte"
            />
          </div>
          
          <button type="submit" className="btn btn-primary">Verificar</button>
        </form>
        
        <div className="auth-links">
          <Link to="/login">Volver al login</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;