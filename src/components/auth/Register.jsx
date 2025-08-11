import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    descripcion: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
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
      const response = await axios.post('https://loginceci.somee.com/api/User/register', {
        Username: formData.username,
        Email: formData.email,
        Password: formData.password,
        Descripcion: formData.descripcion
      });
      
      if (response.status === 200) {
        setSuccess(true);
        setTimeout(() => navigate('/login'), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo completar el registro');
    }
  };

  return (
    <AuthLayout>
      <div className="auth-form">
        <h2>Crea tu cuenta</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">¡Te registraste con éxito! Redirigiendo...</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre de usuario:</label>
            <input
              type="text"
              name="username"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Correo electrónico:</label>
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
            <label>Contraseña:</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Pregunta de seguridad: ¿Cuál es tu fruta favorita?</label>
            <input
              type="text"
              name="descripcion"
              className="form-control"
              value={formData.descripcion}
              onChange={handleChange}
              required
              placeholder="La respuesta servirá para recuperar tu contraseña"
            />
          </div>
          
          <button type="submit" className="btn btn-primary">Registrarme</button>
        </form>
        
        <div className="auth-links">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Register;
