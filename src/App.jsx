import { useState, useEffect } from 'react';
import './App.css';

import { Routes, Route, Link, Navigate } from 'react-router-dom';
import ListaLibros from './components/ListaLibros';
import VistaAutores from './components/VistaAutores';
import SpaceBackground from './components/SpaceBackground';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import ForgotPassword from './components/auth/ForgotPassword';
import ForgotPasswordStep2 from './components/auth/ForgotPasswordStep2';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        const response = await fetch('https://loginceci.somee.com/api/User/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });

        if (!response.ok) {
          console.error('Error al cerrar sesión en el servidor');
        }
      }
    } catch (error) {
      console.error('Error al comunicarse con el servidor para cerrar sesión:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('email');
      localStorage.removeItem('username');
      setIsAuthenticated(false);
      setMenuOpen(false); // Cerrar menú al cerrar sesión
    }
  };

  const username = localStorage.getItem('username');

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div>
      <SpaceBackground />
      {isAuthenticated ? (
        <>
          <header className="header-container">
            <h1 className="header-title">Gestión de Libros y Autores</h1>

            {username && (
              <div className="header-welcome">
                <span>Bienvenido, </span>
                <span className="username">{username}</span>
              </div>
            )}

            <nav className="navbar">
              <button className="menu-toggle" onClick={toggleMenu} aria-label="Abrir menú">
                &#9776;
              </button>

              {menuOpen && (
                <div className="menu-dropdown">
                  <Link to="/" onClick={closeMenu}>Libros</Link>
                  <Link to="/autores" onClick={closeMenu}>Autores</Link>
                  <button onClick={handleLogout}>Cerrar sesión</button>
                </div>
              )}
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
