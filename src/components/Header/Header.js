import './Header.css';

/**
 * Componente Header con navegación responsive y logotipo AFM
 */
export const Header = (personalInfo, copy, language) => {
  const anchors = ['sobre-mi', 'trayectoria', 'proyectos', 'actualidad', 'articulos', 'habilidades', 'contacto'];
  return `
    <header class="header" id="top">
      <div class="container header-container">
        <a href="#top" class="header-brand" aria-label="Ir al inicio">
          <div class="header-logo-badge">${personalInfo.monogram}</div>
          <span class="header-brand-name">Araceli Fradejas</span>
        </a>

        <button class="menu-toggle-btn" id="menu-toggle" aria-label="${copy.menu}" aria-expanded="false" aria-controls="header-nav">
          ☰
        </button>

        <nav class="header-nav" id="header-nav" aria-label="Navegación principal">
          ${copy.nav.map((label, index) => `<a href="#${anchors[index]}" class="nav-link">${label}</a>`).join('')}
        </nav>
        <div class="header-actions"><button class="language-toggle" id="language-toggle" aria-label="${language === 'es' ? 'Switch to English' : 'Cambiar a español'}">${language === 'es' ? 'EN' : 'ES'}</button><a href="#contacto" class="btn-primary header-cta">${copy.talk}</a></div>
      </div>
    </header>
  `;
};

/**
 * Inicializador de eventos para el menú interactivo en móvil
 */
export const initHeaderEvents = (onLanguageChange) => {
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
  document.querySelector('#language-toggle')?.addEventListener('click', onLanguageChange);
};
