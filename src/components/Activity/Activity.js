import './Activity.css';

export const Activity = (items) => `
  <section class="section-wrapper activity-section" id="actualidad"><div class="container">
    <header class="section-header"><span class="section-badge">En primera persona</span><h2 class="section-title">Lo que estoy <span class="gradient-text">explorando y compartiendo</span></h2><p class="section-description">Ideas recientes que resumen mi forma de entender la tecnología, la innovación y el aprendizaje.</p></header>
    <div class="activity-grid">${items.map((item, index) => `
      <a class="activity-card" href="${item.url}" target="_blank" rel="noopener noreferrer">
        <span class="activity-number">0${index + 1}</span><small>${item.label}</small><h3>${item.title}</h3><p>${item.text}</p><strong>Ver publicación en LinkedIn ↗</strong>
      </a>
    `).join('')}</div>
  </div></section>
`;
