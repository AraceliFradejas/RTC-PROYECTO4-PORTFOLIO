import './Header.css';

/**
 * Componente Header con navegación responsive y logotipo AFM
 */
export const Header = (personalInfo) => {
  return `
    <header class="header" id="top">
      <div class="container header-container">
        <a href="#top" class="header-brand" aria-label="Ir al inicio">
          <div class="header-logo-badge">${personalInfo.monogram}</div>
          <span class="header-brand-name">Araceli Fradejas</span>
        </a>

        <button class="menu-toggle-btn" id="menu-toggle" aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="header-nav">
          ☰
        </button>

        <nav class="header-nav" id="header-nav" aria-label="Navegación principal">
          <a href="#sobre-mi" class="nav-link">Sobre Mí</a>
          <a href="#trayectoria" class="nav-link">Trayectoria</a>
          <a href="#proyectos" class="nav-link">Proyectos</a>
          <a href="#actualidad" class="nav-link">Actualidad</a>
          <a href="#articulos" class="nav-link">Artículos</a>
          <a href="#habilidades" class="nav-link">Habilidades</a>
          <a href="#contacto" class="nav-link">Contacto</a>
        </nav>

        <a href="#contacto" class="btn-primary header-cta">
          <span>Hablemos</span> ✉️
        </a>
      </div>
    </header>
  `;
};

/**
 * Inicializador de eventos para el menú interactivo en móvil
 */
export const initHeaderEvents = () => {
  const menuToggle = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#header-nav');
  if (!menuToggle || !nav) return;

  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', nav.classList.contains('is-open'));
    menuToggle.textContent = nav.classList.contains('is-open') ? '✕' : '☰';
  });

  nav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });
};
