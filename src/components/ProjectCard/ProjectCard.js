import './ProjectCard.css';

export const ProjectCard = (project) => `
  <article class="project-card">
    <div class="project-card-top"><span>${project.category}</span>${project.featured ? '<strong>Destacado</strong>' : ''}</div>
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <ul class="tag-list">${project.tags.map((tag) => `<li>${tag}</li>`).join('')}</ul>
    <div class="card-links">
      <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Repositorio ↗</a>
      <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">Ver proyecto ↗</a>
    </div>
  </article>
`;
