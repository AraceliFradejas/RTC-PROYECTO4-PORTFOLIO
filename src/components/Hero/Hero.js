import './Hero.css';

/**
 * Componente Hero con presentación de impacto y llamadas a la acción
 */
export const Hero = (info) => {
  return `
    <section class="hero-section" id="hero">
      <div class="container hero-content">
        <div class="hero-badge">
          <span class="status-dot"></span>
          <span>Disponible para Proyectos & Colaboraciones Tech</span>
        </div>

        <h1 class="hero-title">
          Hola, soy <span class="gradient-text">${info.name}</span>
        </h1>

        <p class="hero-role">
          ${info.title}
        </p>

        <p class="hero-description">
          ${info.heroSubtitle}
        </p>

        <div class="hero-actions">
          <a href="#proyectos" class="btn-primary">
            <span>Ver Proyectos</span> 🚀
          </a>
          <a href="#trayectoria" class="btn-secondary">
            <span>Experiencia & Formación</span> 💼
          </a>
          <a href="#contacto" class="btn-secondary">
            <span>Contactar</span> ✉️
          </a>
        </div>

        <div class="hero-socials">
          <a href="${info.social.linkedin}" target="_blank" rel="noopener noreferrer" class="social-pill" title="LinkedIn">
            <span>💼 LinkedIn</span> ↗
          </a>
          <a href="${info.social.github}" target="_blank" rel="noopener noreferrer" class="social-pill" title="GitHub">
            <span>💻 GitHub</span> ↗
          </a>
          <a href="${info.social.medium}" target="_blank" rel="noopener noreferrer" class="social-pill" title="Medium">
            <span>✍️ Medium</span> ↗
          </a>
        </div>
      </div>
    </section>
  `;
};
