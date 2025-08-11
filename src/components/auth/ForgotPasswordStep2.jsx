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
      setError('Las contraseñas ingresadas no coinciden');
      return;
    }

    try {
      const response = await axios.put('https://loginceci.somee.com/api/User/update-password', {
        Email: email,
        Descripcion: descripcion,
        NuevaPassword: formData.nuevaPassword
      });
      
      if (response.status === 200) {
        setSuccess(true);
        setError('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo cambiar la contraseña');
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
        <h2>Restablecer contraseña</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {success ? (
          <div className="alert alert-success">
            Tu contraseña se actualizó con éxito. <Link to="/login">Inicia sesión aquí</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Escribe tu nueva contraseña:</label>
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
              <label>Confirma tu nueva contraseña:</label>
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
            
            <button type="submit" className="btn btn-primary">Guardar nueva contraseña</button>
          </form>
        )}
        
        <div className="auth-links">
          <Link to="/login">Regresar al inicio de sesión</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPasswordStep2;
