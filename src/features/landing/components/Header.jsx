
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=75',
    title: 'Diseña el hogar de tus sueños',
    description: 'Muebles modernos que combinan comodidad, calidad y elegancia.'
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=75',
    title: 'Espacios llenos de estilo',
    description: 'Encuentra los muebles ideales para cada rincón de tu hogar.'
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=75',
    title: 'Calidad que se siente',
    description: 'Transformamos tus espacios en lugares únicos y acogedores.'
  }
];

const estiloBoton = {
  backgroundColor: '#D6B58C',
  color: '#30231D',
  border: '2px solid #D6B58C',
  fontWeight: '600'
};

export const Header = () => {
  const [actual, setActual] = useState(0);

  const anterior = () => {
    setActual((actual - 1 + slides.length) % slides.length);
  };

  const siguiente = () => {
    setActual((actual + 1) % slides.length);
  };

  return (
    <header>

      {/* MENÚ FIJO */}
      <nav
        className="navbar navbar-expand-lg sticky-top shadow-sm"
        aria-label="Navegación principal"
        style={{ backgroundColor: '#3E3028' }}
      >
        <div className="container-fluid justify-content-center py-2">

          <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3">

            <NavLink
              to="/"
              className="btn"
              style={estiloBoton}
            >
              Inicio
            </NavLink>

            <NavLink
              to="/Props"
              className="btn"
              style={estiloBoton}
            >
              Nosotros
            </NavLink>

            <NavLink
              to="/randm"
              className="btn"
              style={estiloBoton}
            >
              Colección API
            </NavLink>

            <NavLink
              to="/record"
              className="btn"
              style={estiloBoton}
            >
              Registrarse
            </NavLink>

            <NavLink
              to="/login"
              className="btn"
              style={estiloBoton}
            >
              Iniciar sesión
            </NavLink>

          </div>
        </div>
      </nav>

      {/* CARRUSEL */}
      <section
        className="position-relative"
        aria-label="Presentación de REAT MUEBLES"
      >

        <img
          src={slides[actual].image}
          alt="Ambiente de hogar con muebles modernos"
          className="w-100"
          fetchPriority="high"
          decoding="async"
          style={{
            height: 'clamp(280px, 55vw, 550px)',
            objectFit: 'cover'
          }}
        />

        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center p-4"
          style={{
            backgroundColor: 'rgba(35, 25, 19, 0.72)',
            color: '#FFFFFF'
          }}
        >

          <h1 className="display-4 fw-bold mb-3">
            {slides[actual].title}
          </h1>

          <p className="fs-5 mb-4">
            {slides[actual].description}
          </p>

          <NavLink
            to="/form"
            className="btn btn-lg"
            style={estiloBoton}
          >
            Descubre nuestra tienda
          </NavLink>

        </div>

        {/* IMAGEN ANTERIOR */}
        <button
          type="button"
          onClick={anterior}
          aria-label="Mostrar imagen anterior"
          className="btn position-absolute top-50 start-0 translate-middle-y ms-3"
          style={estiloBoton}
        >
          <span aria-hidden="true">&#10094;</span>
        </button>

        {/* IMAGEN SIGUIENTE */}
        <button
          type="button"
          onClick={siguiente}
          aria-label="Mostrar imagen siguiente"
          className="btn position-absolute top-50 end-0 translate-middle-y me-3"
          style={estiloBoton}
        >
          <span aria-hidden="true">&#10095;</span>
        </button>

        {/* INDICADORES */}
        <div
          className="position-absolute bottom-0 start-50 translate-middle-x d-flex gap-3 mb-3"
          role="group"
          aria-label="Seleccionar imagen del carrusel"
        >

          {slides.map((slide, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActual(index)}
              aria-label={`Mostrar imagen ${index + 1}`}
              aria-pressed={actual === index}
              className="rounded-circle"
              style={{
                width: '16px',
                height: '16px',
                padding: 0,
                border: '2px solid #FFFFFF',
                backgroundColor: actual === index ? '#D6B58C' : '#FFFFFF'
              }}
            />
          ))}

        </div>

      </section>

    </header>
  );
};

export default Header;
