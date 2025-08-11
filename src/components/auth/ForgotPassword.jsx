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
      // Validar correo y respuesta de seguridad
      const response = await axios.get(`https://loginceci.somee.com/api/User/${formData.email}`); 
      
      if (response.data && response.data.descripcion === formData.descripcion) {
        // Si coincide, continuar con el siguiente paso
        navigate('/forgot-password-step2', {
          state: {
            email: formData.email,
            descripcion: formData.descripcion
          }
        });
      } else {
        setError('La respuesta de seguridad no coincide con nuestros registros');
      }
    } catch (err) {
      setError('No encontramos un usuario con ese correo o hubo un problema de conexión');
    }
  };

  return (
    <AuthLayout>
      <div className="auth-form">
        <h2>Confirma tu identidad</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Correo electrónico asociado a tu cuenta:</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="ejemplo@correo.com"
            />
          </div>
          
          <div className="form-group">
            <label>¿Cuál es tu fruta favorita?</label>
            <input
              type="text"
              name="descripcion"
              className="form-control"
              value={formData.descripcion}
              onChange={handleChange}
              required
              placeholder="La que registraste como pista"
            />
          </div>
          
          <button type="submit" className="btn btn-primary">Comprobar</button>
        </form>
        
        <div className="auth-links">
          <Link to="/login">Regresar al inicio de sesión</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
