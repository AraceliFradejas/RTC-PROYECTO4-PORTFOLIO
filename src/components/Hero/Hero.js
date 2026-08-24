import './Hero.css';

/**
 * Componente Hero con presentación de impacto y llamadas a la acción
 */
export const Hero = (info, copy) => {
  return `
    <section class="hero-section" id="hero">
      <div class="container hero-layout">
        <div class="hero-content">
          <div class="hero-badge"><span class="status-dot"></span><span>${copy.business}</span></div>
          <p class="hero-kicker">${copy.hello}</p>
          <h1 class="hero-title">${copy.headline} <span class="gradient-text">${copy.highlight}</span></h1>
          <p class="hero-role">${info.title}</p>
          <p class="hero-description">${info.heroSubtitle}</p>
          <div class="hero-actions">
            <a href="#proyectos" class="btn-primary">${copy.explore} <span aria-hidden="true">→</span></a>
            <a href="#trayectoria" class="btn-secondary">${copy.journey}</a>
          </div>
          <div class="hero-socials">
            <a href="${info.social.linkedin}" target="_blank" rel="noopener noreferrer" class="social-pill">LinkedIn ↗</a>
            <a href="${info.social.github}" target="_blank" rel="noopener noreferrer" class="social-pill">GitHub ↗</a>
            <a href="${info.social.medium}" target="_blank" rel="noopener noreferrer" class="social-pill">Medium ↗</a>
          </div>
        </div>
        <div class="hero-portrait-wrap">
          <div class="portrait-accent" aria-hidden="true"></div>
          <img class="hero-portrait" src="/araceli-fradejas.jpg" alt="Araceli Fradejas Muñoz en su entorno de trabajo" width="460" height="460" decoding="async" fetchpriority="high" />
          <p class="portrait-note"><strong>${copy.curiosity}</strong><span>${copy.location}</span></p>
        </div>
      </div>
    </section>
  `;
};
