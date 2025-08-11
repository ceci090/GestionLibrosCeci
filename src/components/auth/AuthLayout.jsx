import React from 'react';
import './AuthLayout.css';

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-page">
      <section className="auth-hero">
        <div className="container">
          <div className="row full-screen align-items-center">
            <div className="left">
              <span className="line"></span>
              <h2>📚 Bienvenido a tu sistema de gestión de libros</h2>
              <p>Administra tu biblioteca de forma sencilla y eficiente.</p>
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
