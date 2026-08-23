import './Skills.css';

export const Skills = (categories, copy) => `
  <section class="section-wrapper" id="habilidades"><div class="container">
    <header class="section-header"><span class="section-badge">${copy.skillsBadge}</span><h2 class="section-title">${copy.skillsTitle} <span class="gradient-text">${copy.skillsHighlight}</span></h2></header>
    <div class="skills-grid">${categories.map(({ category, skills }) => `
      <article class="skill-card"><h3>${category}</h3><ul>${skills.map(({ name }) => `<li>${name}</li>`).join('')}</ul></article>
    `).join('')}</div>
  </div></section>
`;
