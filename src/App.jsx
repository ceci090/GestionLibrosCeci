import { useState, useEffect } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css';
import ListaLibros from './components/ListaLibros';
import VistaAutores from './components/VistaAutores';
import SpaceBackground from './components/SpaceBackground';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import ForgotPassword from './components/auth/ForgotPassword';
import ForgotPasswordStep2 from './components/auth/ForgotPasswordStep2';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Verifica autenticación basado solo en localStorage
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
  }, []);

 const handleLogout = async () => {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      const response = await fetch('https://loginuser.somee.com/api/User/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken })
      });

      if (!response.ok) {
        // Opcional: manejar error en el logout remoto
        console.error('Error al cerrar sesión en el servidor');
      }
    }
  } catch (error) {
    console.error('Error al comunicarse con el servidor para cerrar sesión:', error);
  } finally {
    // Limpias localStorage y estado siempre (logout local)
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('email');
    localStorage.removeItem('username');
    setIsAuthenticated(false);
  }
};


  // Obtiene el nombre de usuario directamente de localStorage
  const username = localStorage.getItem('username');

  return (
    <div className="App">
      <SpaceBackground />
      {isAuthenticated ? (
        <>
          <header className="App-header">
            <h1 className="logo">Gestión de Libros y Autores</h1>
            <h2 className="subheading">Este es un CRUD con React y una API .NET con MediatR</h2>

            {username && (
              <div className="user-welcome">
                <span className="welcome-text">Bienvenido, </span>
                <span className="username">{username}</span>
              </div>
            )}

            <nav className="mb-4">
              <Link to="/" className="btn btn-primary mx-2">Libros</Link>
              <Link to="/autores" className="btn btn-secondary mx-2">Autores</Link>
              <button onClick={handleLogout} className="btn btn-danger mx-2">Cerrar sesión</button>
              {/* Muestra el nombre de usuario */}
            </nav>

            <Routes>
              <Route path="/" element={<ListaLibros />} />
              <Route path="/autores" element={<VistaAutores />} />
            </Routes>
          </header>
        </>
      ) : (
        <Routes>
          <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/forgot-password-step2" element={<ForgotPasswordStep2 />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </div>
  );
}

export default App;