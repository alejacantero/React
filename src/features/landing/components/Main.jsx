
import React from 'react';

const muebles = [
  {
    nombre: 'Sofás',
    descripcion: 'Comodidad y estilo para compartir momentos en familia.',
    imagen: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=75',
    alt: 'Sofá en una sala de estar moderna'
  },
  {
    nombre: 'Mesas',
    descripcion: 'Diseños prácticos para organizar y decorar tu hogar.',
    imagen: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=75',
    alt: 'Mesa de madera en un espacio interior'
  },
  {
    nombre: 'Sillas',
    descripcion: 'Funcionalidad y comodidad para cualquier espacio.',
    imagen: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=75',
    alt: 'Silla de diseño moderno'
  },
  {
    nombre: 'Camas',
    descripcion: 'Espacios pensados para descansar y relajarse.',
    imagen: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=75',
    alt: 'Cama en una habitación decorada'
  },
  {
    nombre: 'Armarios',
    descripcion: 'Soluciones para mantener todo organizado.',
    imagen: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=75',
    alt: 'Armario para organizar ropa y objetos'
  },
  {
    nombre: 'Escritorios',
    descripcion: 'Espacios cómodos para estudiar y trabajar.',
    imagen: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=75',
    alt: 'Espacio de trabajo con escritorio'
  },
  {
    nombre: 'Estanterías',
    descripcion: 'Ideales para organizar libros y decorar.',
    imagen: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=75',
    alt: 'Estantería para libros y decoración'
  },
  {
    nombre: 'Comedores',
    descripcion: 'Un lugar especial para compartir cada comida.',
    imagen: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=75',
    alt: 'Comedor con mesa y sillas'
  }
];

export const Main = () => {
  return (
    <main
      id="contenido-principal"
      className="container-fluid py-4"
      style={{ backgroundColor: '#F5EBDD' }}
    >

      {/* TÍTULO PRINCIPAL */}
      <section
        className="container text-center mb-4"
        aria-labelledby="titulo-muebles"
      >
        <h1
          id="titulo-muebles"
          className="fw-bold mb-2"
          style={{
            color: '#3E3028',
            fontSize: '1.8rem'
          }}
        >
          Nuestros muebles
        </h1>

        <p
          className="mb-0"
          style={{
            color: '#51443B',
            fontSize: '0.9rem'
          }}
        >
          Encuentra diferentes opciones para decorar y organizar tu hogar.
        </p>
      </section>

      {/* CATÁLOGO DE MUEBLES */}
      <section
        className="container"
        aria-label="Catálogo de muebles"
      >
        <div className="row g-3">

          {muebles.map((mueble) => (
            <div
              key={mueble.nombre}
              className="col-12 col-md-6"
            >

              <article
                className="h-100 overflow-hidden rounded-4 shadow-sm"
                style={{ backgroundColor: '#FFFFFF' }}
              >

                <img
                  src={mueble.imagen}
                  alt={mueble.alt}
                  className="w-100"
                  loading="lazy"
                  decoding="async"
                  width="900"
                  height="220"
                  style={{
                    height: '220px',
                    objectFit: 'cover'
                  }}
                />

                <div className="p-3 text-center">

                  <h2
                    className="fw-semibold mb-2"
                    style={{
                      color: '#3E3028',
                      fontSize: '1.2rem'
                    }}
                  >
                    {mueble.nombre}
                  </h2>

                  <p
                    className="mb-0"
                    style={{
                      color: '#51443B',
                      fontSize: '0.9rem'
                    }}
                  >
                    {mueble.descripcion}
                  </p>

                </div>

              </article>

            </div>
          ))}

        </div>
      </section>

      {/* INFORMACIÓN FINAL */}
      <footer
        className="container text-center rounded-4 mt-4 py-4"
        style={{ backgroundColor: '#D6B58C' }}
      >

        <h2
          className="fw-bold mb-2"
          style={{
            color: '#30231D',
            fontSize: '1.3rem'
          }}
        >
          REAT MUEBLES
        </h2>

        <p
          className="mb-0"
          style={{
            color: '#30231D',
            fontSize: '0.9rem'
          }}
        >
          Diseñamos espacios para vivir mejor.
        </p>

      </footer>

    </main>
  );
};

export default Main;
