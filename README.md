# REAT MUEBLES

## Descripción del proyecto

REAT MUEBLES es una aplicación web desarrollada con React, enfocada en la presentación de muebles para el hogar. Su diseño busca ofrecer una navegación sencilla, organizada y accesible, permitiendo a los usuarios explorar diferentes secciones de la página.

El proyecto utiliza imágenes para representar los productos y consume una API externa para mostrar información dinámica.

## Enlace del proyecto

[https://alejacantero.github.io/React/](https://alejacantero.github.io/React/)

## Publicación

GitHub Pages debe estar configurado para publicar desde **GitHub Actions**:
en el repositorio, abre **Settings > Pages > Build and deployment > Source**
y selecciona **GitHub Actions**. El workflow compila la aplicación y publica
la carpeta `dist`. Si Pages sigue publicando desde la rama, servirá el código
fuente sin compilar y el sitio no cargará correctamente.

## Tecnologías utilizadas

- **React:** biblioteca de JavaScript utilizada para construir la interfaz de usuario mediante componentes.
- **JavaScript:** lenguaje utilizado para la lógica y funcionalidad de la aplicación.
- **Bootstrap 5:** framework CSS utilizado para crear un diseño adaptable a diferentes tamaños de pantalla.
- **React Router DOM:** utilizado para gestionar la navegación entre las diferentes páginas.
- **API externa:** utilizada para obtener información y mostrar contenido dinámico.
- **Imágenes:** utilizadas para representar los muebles y mejorar la presentación visual del sitio.
- **HTML:** utilizado mediante JSX para estructurar los componentes de la aplicación.

## Funcionalidades

- Página principal con una colección de muebles.
- Carrusel de imágenes con información promocional.
- Menú de navegación para acceder a las diferentes secciones.
- Formulario de inicio de sesión.
- Formulario de registro de usuarios.
- Formulario para la recuperación de cuenta.
- Sección de información y perfil.
- Sección que consume una API para mostrar información dinámica.
- Diseño adaptable a dispositivos móviles, tabletas y computadores.
- Componentes reutilizables para facilitar la organización del código.

## Estructura del proyecto

El proyecto está organizado mediante componentes de React, lo que facilita el mantenimiento y la reutilización del código.

Entre los componentes principales se encuentran:

- `App.jsx`: componente principal y configuración de las rutas.
- `Header.jsx`: menú de navegación y carrusel de imágenes.
- `Main.jsx`: página principal y presentación de los muebles.
- `Login.jsx`: formulario de inicio de sesión.
- `Registro.jsx`: formulario de registro.
- `Form.jsx`: formulario de recuperación de cuenta.
- `Profile.jsx`: componente de perfil.
- `Rickandmorty.jsx`: componente que consume una API externa.

*La estructura exacta puede variar según la organización actual de las carpetas del proyecto.*

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

Reemplaza `URL_DEL_REPOSITORIO` por la dirección de tu repositorio de GitHub.

### 2. Ingresar a la carpeta del proyecto

```bash
cd nombre-del-proyecto
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Ejecutar la aplicación

```bash
npm run dev
```

Después, abre en el navegador la dirección local que muestra la terminal.

## Consumo de API

La aplicación utiliza una API externa para obtener información y representarla dinámicamente en la interfaz. Esto permite trabajar con datos provenientes de un servicio externo y practicar el consumo de API desde React.

## Diseño y accesibilidad

Se utilizan componentes de Bootstrap para organizar el contenido, construir formularios y crear una interfaz adaptable. También se incorporan etiquetas semánticas, textos alternativos en las imágenes y etiquetas asociadas a los campos de los formularios para mejorar la accesibilidad.


