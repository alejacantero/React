
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Form = () => {
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');

  const enviarFormulario = (e) => {
    e.preventDefault();

    setMensaje(
      'Correo validado. La recuperación debe conectarse al servidor para enviar instrucciones.'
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
                    Recuperar cuenta
                  </h1>

                  <p className="text-secondary mb-0">
                    Ingresa tu correo electrónico para recuperar el acceso a tu cuenta.
                  </p>

                </header>

                <form onSubmit={enviarFormulario}>

                  <div className="mb-4">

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

                    <div className="form-text">
                      Escribe el correo asociado a tu cuenta.
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-dark w-100 py-2 fw-semibold"
                  >
                    Enviar instrucciones
                  </button>

                  <div className="text-center mt-4">

                    <Link
                      to="/login"
                      className="link-dark fw-semibold"
                    >
                      Volver al inicio de sesión
                    </Link>

                  </div>

                  <p
                    className="text-center text-secondary small mt-3 mb-0"
                    role="status"
                    aria-live="polite"
                  >
                    {mensaje}
                  </p>

                </form>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Form;
