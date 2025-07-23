import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';

const ForgotPasswordStep2 = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { email, descripcion } = location.state || {};
  const [formData, setFormData] = useState({
    nuevaPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.nuevaPassword !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    try {
      const response = await axios.put('https://loginuser.somee.com/api/User/update-password', {
        Email: email,
        Descripcion: descripcion,
        NuevaPassword: formData.nuevaPassword
      });
      
      if (response.status === 200) {
        setSuccess(true);
        setError('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar la contraseña');
      setSuccess(false);
    }
  };

  if (!email || !descripcion) {
    navigate('/forgot-password');
    return null;
  }

  return (
    <AuthLayout>
      <div className="auth-form">
        <h2>Crear Nueva Contraseña</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {success ? (
          <div className="alert alert-success">
            Contraseña actualizada correctamente. <Link to="/login">Inicia sesión</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nueva contraseña:</label>
              <input
                type="password"
                name="nuevaPassword"
                className="form-control"
                value={formData.nuevaPassword}
                onChange={handleChange}
                required
                minLength="6"
              />
            </div>
            
            <div className="form-group">
              <label>Confirmar nueva contraseña:</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                minLength="6"
              />
            </div>
            
            <button type="submit" className="btn btn-primary">Actualizar Contraseña</button>
          </form>
        )}
        
        <div className="auth-links">
          <Link to="/login">Volver al login</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPasswordStep2;