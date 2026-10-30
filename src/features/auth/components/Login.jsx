
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export const Login = () => {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mensaje, setMensaje] = useState('');

  const iniciarSesion = (e) => {
    e.preventDefault();

    setMensaje(
      'Formulario validado. Debes conectar el inicio de sesión con tu backend.'
    );
  };

  return (
    <main className="container-fluid bg-light py-5">

      <section className="container">

        <div className="row justify-content-center">

          <div className="col-12 col-sm-10 col-md-7 col-lg-5">

            <div className="card border-0 shadow rounded-4">

              <div className="card-body p-4 p-md-5">

                <header className="text-center mb-4">

                  <h1 className="h3 fw-bold text-dark mb-3">
                    Iniciar sesión
                  </h1>

                  <p className="text-secondary mb-0">
                    Ingresa tus datos para acceder a tu cuenta.
                  </p>

                </header>

                <form onSubmit={iniciarSesion}>

                  <div className="mb-3">

                    <label
                      htmlFor="correo"
                      className="form-label fw-semibold"
                    >
                      Correo electrónico
                    </label>

                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="correo"
                      name="correo"
                      placeholder="ejemplo@correo.com"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      autoComplete="email"
                      maxLength={254}
                      required
                    />

                  </div>

                  <div className="mb-3">

                    <label
                      htmlFor="contrasena"
                      className="form-label fw-semibold"
                    >
                      Contraseña
                    </label>

                    <input
                      type="password"
                      className="form-control form-control-lg"
                      id="contrasena"
                      name="contrasena"
                      placeholder="Ingresa tu contraseña"
                      value={contrasena}
                      onChange={(e) => setContrasena(e.target.value)}
                      autoComplete="current-password"
                      required
                    />

                  </div>

                  <div className="text-end mb-4">

                    <NavLink
                      className="link-dark fw-semibold"
                      to="/form"
                    >
                      ¿Olvidaste tu contraseña?
                    </NavLink>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-dark w-100 py-2 fw-semibold"
                  >
                    Iniciar sesión
                  </button>

                  <p
                    className="text-center text-secondary small mt-3 mb-0"
                    role="status"
                    aria-live="polite"
                  >
                    {mensaje}
                  </p>

                  <div className="text-center mt-4">

                    <span className="text-secondary">
                      ¿No tienes una cuenta?{' '}
                    </span>

                    <NavLink
                      to="/record"
                      className="link-dark fw-semibold"
                    >
                      Registrarse
                    </NavLink>

                  </div>

                </form>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Login;
