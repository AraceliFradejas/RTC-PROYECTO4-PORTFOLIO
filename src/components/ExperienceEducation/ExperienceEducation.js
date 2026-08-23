import './ExperienceEducation.css';

const renderItems = (items, type) => items.map((item) => `
  <article class="timeline-card">
    <p class="timeline-period">${item.period}</p>
    <h3>${type === 'experience' ? item.role : item.degree}</h3>
    <p class="timeline-place">${type === 'experience' ? item.company : item.institution}</p>
    <p>${item.description}</p>
  </article>
`).join('');

export const ExperienceEducation = (experiences, education) => `
  <section class="section-wrapper section-alt" id="trayectoria">
    <div class="container">
      <header class="section-header">
        <span class="section-badge">Trayectoria</span>
        <h2 class="section-title">Experiencia que se convierte en <span class="gradient-text">aprendizaje</span></h2>
      </header>
      <div class="tabs" role="tablist" aria-label="Trayectoria profesional">
        <button class="tab is-active" role="tab" aria-selected="true" data-tab="experience">Experiencia</button>
        <button class="tab" role="tab" aria-selected="false" data-tab="education">Formación</button>
      </div>
      <div class="timeline" id="timeline" aria-live="polite">${renderItems(experiences, 'experience')}</div>
    </div>
  </section>
`;

export const initExperienceEvents = (experiences, education) => {
  const timeline = document.querySelector('#timeline');
  document.querySelectorAll('[data-tab]').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach((tab) => {
      tab.classList.toggle('is-active', tab === button);
      tab.setAttribute('aria-selected', tab === button);
    });
    const isExperience = button.dataset.tab === 'experience';
    timeline.innerHTML = renderItems(isExperience ? experiences : education, isExperience ? 'experience' : 'education');
  }));
};
