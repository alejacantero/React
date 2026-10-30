
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function getImageUrl(person, size = 's') {
  return `https://i.imgur.com/${person.imageId}${size}.jpg`;
}

function Avatar({ person, size }) {
  return (
    <div className="text-center">
      <img
        className="rounded-circle mb-2"
        src={getImageUrl(person)}
        alt={person.name}
        width={size}
        height={size}
        style={{ objectFit: 'cover' }}
      />

      <p className="mb-0 fw-medium">
        {person.name}
      </p>
    </div>
  );
}

export default function Profile() {
  const personas = [
    {
      name: 'Katsuko Saruhashi',
      imageId: 'YfeOqp2',
      size: 100
    },
    {
      name: 'Aklilu Lemma',
      imageId: 'OKS67lh',
      size: 80
    },
    {
      name: 'Lin Lanying',
      imageId: '1bX5QH6',
      size: 80
    }
  ];

  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-4">
        Props React
      </h1>

      <p className="text-secondary mb-4">
        Este componente demuestra el uso de props en React.
        Cada Avatar recibe datos desde el componente padre,
        permitiendo reutilizar el mismo componente con
        diferente información.
      </p>

      <div className="row justify-content-around align-items-center text-center g-4 mt-2">
        {personas.map((persona) => (
          <div className="col-12 col-md-4" key={persona.name}>
            <Avatar
              person={persona}
              size={persona.size}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
