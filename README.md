# AFM Portfolio - Araceli Fradejas Muñoz

## Versión en castellano

Portfolio profesional desarrollado dentro del máster de ThePower TECH, en el módulo de **Web Design Advanced**. El proyecto tiene como objetivo crear un portfolio interactivo, moderno y *full responsive* que refleje mi perfil en Transformación Digital, Inteligencia Artificial y Desarrollo Web, permitiendo conocer mis proyectos, trayectoria y artículos técnicos.

### Proyecto académico

Este ejercicio forma parte de la entrega del proyecto final del **Módulo 4: Web Design Advanced**, dentro del máster de ThePower TECH. La aplicación está desarrollada con **Vite** y **JavaScript vanilla**, siguiendo una arquitectura modular por componentes, buenas prácticas de *clean code*, renderizado dinámico desde JavaScript y un máximo de 100 líneas de código JavaScript por componente.

### Demo

El enlace a la aplicación se incorporará tras completar el despliegue en Vercel.

### Funcionalidades

- **Renderizado dinámico mediante componentes**: La interfaz se construye en el DOM a través de JavaScript modular.
- **Diseño Full Responsive**: Adaptación completa y cuidada para dispositivos móviles, tablets y pantallas de escritorio.
- **Portfolio bilingüe**: Selector entre español e inglés con traducción completa y persistencia de la preferencia del visitante.
- **Alternador dinámico de Experiencia y Estudios**: Sistema de pestañas interactivo gestionado por eventos en JavaScript para cambiar en tiempo real entre la trayectoria profesional y la formación/certificaciones.
- **Galería de Proyectos**: Tarjetas interactivas con descripción, etiquetas tecnológicas y accesos directos a repositorios de GitHub y demos en producción.
- **Sección de Artículos y Publicaciones**: Enlaces directos a artículos publicados en Medium sobre Inteligencia Artificial, transformación digital y mujeres en STEM (*The Scully Effect*).
- **Actividad profesional reciente**: Selección de publicaciones de LinkedIn sobre negocio, tecnología e Inteligencia Artificial.
- **Stack Tecnológico y Habilidades**: Presentación estructurada de competencias en Frontend, Inteligencia Artificial / Data y herramientas Low-Code.
- **Sección de Contacto**: Canales directos para conectar a través de LinkedIn, GitHub, Medium y correo electrónico.

### Estructura del proyecto

```text
├── public/
│   ├── araceli-fradejas.jpg
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Activity/
│   │   ├── About/
│   │   │   ├── About.css
│   │   │   └── About.js
│   │   ├── ArticleCard/
│   │   │   ├── ArticleCard.css
│   │   │   └── ArticleCard.js
│   │   ├── Articles/
│   │   │   ├── Articles.css
│   │   │   └── Articles.js
│   │   ├── Contact/
│   │   │   ├── Contact.css
│   │   │   └── Contact.js
│   │   ├── ExperienceEducation/
│   │   │   ├── ExperienceEducation.css
│   │   │   └── ExperienceEducation.js
│   │   ├── Footer/
│   │   │   ├── Footer.css
│   │   │   └── Footer.js
│   │   ├── Header/
│   │   │   ├── Header.css
│   │   │   └── Header.js
│   │   ├── Hero/
│   │   │   ├── Hero.css
│   │   │   └── Hero.js
│   │   ├── ProjectCard/
│   │   │   ├── ProjectCard.css
│   │   │   └── ProjectCard.js
│   │   ├── Projects/
│   │   │   ├── Projects.css
│   │   │   └── Projects.js
│   │   └── Skills/
│   │       ├── Skills.css
│   │       └── Skills.js
│   ├── data/
│   │   └── portfolioData.js
│   ├── styles/
│   │   └── style.css
│   └── main.js
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

### Tecnologías utilizadas

- **HTML5 semántico** generado dinámicamente mediante templates literales.
- **CSS3 moderno**: Flexbox, CSS Grid, variables CSS (Custom Properties), transiciones y media queries responsive.
- **JavaScript (ES6+)**: Módulos ES, manipulación limpia del DOM, desestructuración y gestión reactiva de eventos.
- **Vite**: Entorno de desarrollo rápido y empaquetador para producción.

### Instalación local

1. Clona el repositorio:

   ```bash
   git clone https://github.com/AraceliFradejas/RTC-PROYECTO4-PORTFOLIO.git
   ```

2. Accede al directorio del proyecto:

   ```bash
   cd RTC-PROYECTO4-PORTFOLIO
   ```

3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Ejecuta la aplicación en modo desarrollo:

   ```bash
   npm run dev
   ```

5. Comprueba que el proyecto compila correctamente para producción:

   ```bash
   npm run build
   ```

### Despliegue

La aplicación está lista para ser desplegada en plataformas como Vercel, Netlify o GitHub Pages con soporte nativo para Vite.

### Autora

Araceli Fradejas Muñoz

### Redes sociales y enlaces

- **LinkedIn**: [Araceli Fradejas Muñoz](https://www.linkedin.com/in/araceli-fradejas-munoz-transformaciondigital/)
- **GitHub**: [@AraceliFradejas](https://github.com/AraceliFradejas)
- **Medium**: [@araceli.fradejas](https://medium.com/@araceli.fradejas)

### Nota final

Este proyecto es una entrega académica desarrollada con fines de formación dentro del máster de ThePower TECH. El contenido profesional procede de fuentes públicas de la autora y se mantendrá actualizado a medida que evolucione su trayectoria.
