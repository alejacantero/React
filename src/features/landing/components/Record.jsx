
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export const Record = () => {

  const [formulario, setFormulario] = useState({
    nombre: '',
    email: '',
    documento: '',
    telefono: '',
    password: '',
    confirmarPassword: ''
  });

  const [mensaje, setMensaje] = useState('');

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  const registrar = (e) => {
    e.preventDefault();

    if (
      !formulario.nombre ||
      !formulario.email ||
      !formulario.documento ||
      !formulario.telefono ||
      !formulario.password ||
      !formulario.confirmarPassword
    ) {
      setMensaje('Completa todos los campos.');
      return;
    }

    if (formulario.password !== formulario.confirmarPassword) {
      setMensaje('Las contraseñas no coinciden.');
      return;
    }

    setMensaje('Formulario validado correctamente.');
  };

  return (
    <main
      className="container-fluid py-5"
      style={{
        backgroundColor: '#F5EBDD',
        minHeight: '100vh'
      }}
    >

      <div className="container">

        <div className="row justify-content-center">

          <div className="col-12 col-md-8 col-lg-6">

            <div
              className="card border-0 shadow rounded-4"
              style={{ backgroundColor: '#FFFFFF' }}
            >

              <div
                className="card-header border-0 text-center py-4"
                style={{
                  backgroundColor: '#3E3028',
                  color: '#FFFFFF'
                }}
              >

                <h1 className="h3 fw-bold">
                  REAT MUEBLES
                </h1>

                <p className="mb-0">
                  Crea tu cuenta y descubre nuestra colección
                </p>

              </div>

              <div className="card-body p-4 p-md-5">

                <h2
                  className="h4 fw-bold mb-4 text-center"
                  style={{ color: '#3E3028' }}
                >
                  Crear una cuenta
                </h2>

                <form onSubmit={registrar}>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Nombre completo
                    </label>

                    <input
                      type="text"
                      name="nombre"
                      className="form-control"
                      placeholder="Ingresa tu nombre"
                      value={formulario.nombre}
                      onChange={manejarCambio}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Correo electrónico
                    </label>

                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="ejemplo@correo.com"
                      value={formulario.email}
                      onChange={manejarCambio}
                      required
                    />
                  </div>

                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Documento
                      </label>

                      <input
                        type="text"
                        name="documento"
                        className="form-control"
                        placeholder="Número de documento"
                        value={formulario.documento}
                        onChange={manejarCambio}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Teléfono
                      </label>

                      <input
                        type="tel"
                        name="telefono"
                        className="form-control"
                        placeholder="Número de teléfono"
                        value={formulario.telefono}
                        onChange={manejarCambio}
                        required
                      />
                    </div>

                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Contraseña
                    </label>

                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Crea una contraseña"
                      value={formulario.password}
                      onChange={manejarCambio}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Confirmar contraseña
                    </label>

                    <input
                      type="password"
                      name="confirmarPassword"
                      className="form-control"
                      placeholder="Repite tu contraseña"
                      value={formulario.confirmarPassword}
                      onChange={manejarCambio}
                      required
                    />
                  </div>

                  {mensaje && (
                    <div
                      className="alert alert-info"
                      role="alert"
                    >
                      {mensaje}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn w-100 fw-bold py-2"
                    style={{
                      backgroundColor: '#3E3028',
                      color: '#FFFFFF'
                    }}
                  >
                    Registrarse
                  </button>

                </form>

                <p className="text-center mt-4 mb-0">
                  ¿Ya tienes una cuenta?{' '}
                  <NavLink
                    to="/login"
                    className="fw-bold text-decoration-none"
                    style={{ color: '#765239' }}
                  >
                    Inicia sesión
                  </NavLink>
                </p>

              </div>
            </div>

            <div className="text-center mt-3">
              <NavLink
                to="/"
                className="text-decoration-none"
                style={{ color: '#3E3028' }}
              >
                Volver al inicio
              </NavLink>
            </div>

          </div>
        </div>
      </div>

    </main>
  );
};

export default Record;
