import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';

const Login = ({ setIsAuthenticated }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://loginceci.somee.com/api/User/login',  {
        email,
        password
      });
      
      // Guardar datos en localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('refreshToken', response.data.refreshToken);
      localStorage.setItem('username', response.data.username);
      localStorage.setItem('email', response.data.email);
      
      setIsAuthenticated(true);
      navigate('/');
    } catch (err) {
      setError('El correo o la contraseña no son correctos');
    }
  };

  return (
    <AuthLayout>
      <div className="auth-form">
        <h2>Accede a tu cuenta</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Correo electrónico:</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Contraseña:</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">Iniciar sesión</button>
        </form>
        
        <div className="auth-links">
          <Link to="/forgot-password">¿Has olvidado tu contraseña?</Link>
          <Link to="/register">Crear una cuenta</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
