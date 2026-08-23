import './About.css';

export const About = ({ about }, copy) => `
  <section class="section-wrapper" id="sobre-mi">
    <div class="container">
      <header class="section-header">
        <span class="section-badge">${copy.aboutBadge}</span>
        <h2 class="section-title">${copy.aboutTitle} <span class="gradient-text">${copy.aboutHighlight}</span></h2>
      </header>
      <div class="about-grid">
        <article class="about-card-main">
          <p class="about-lead">${about.lead}</p>
          ${about.paragraphs.map((paragraph) => `<p class="about-text">${paragraph}</p>`).join('')}
        </article>
        <div class="about-metrics-col">
          ${about.metrics.map(({ value, label }) => `
            <div class="metric-box"><strong class="metric-value gradient-text">${value}</strong><span class="metric-label">${label}</span></div>
          `).join('')}
        </div>
      </div>
    </div>
  </section>
`;
