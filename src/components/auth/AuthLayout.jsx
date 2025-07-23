import React from 'react';
import { Link } from 'react-router-dom';
import './AuthLayout.css';

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-page">
      <section className="auth-hero">
        <div className="container">
          <div className="row full-screen align-items-center">
            <div className="left">
              <span className="line"></span>
              <h2>Buenas, Señor Mr. X, <br /><span>Bienvenido</span></h2>
              <p>a Gestion de autores y libros</p>

            </div>
          </div>
        </div>
      </section>

      <div className="auth-form-container">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;