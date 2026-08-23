import './Projects.css';
import { ProjectCard } from '../ProjectCard/ProjectCard.js';

export const Projects = (projects, copy) => `
  <section class="section-wrapper" id="proyectos"><div class="container">
    <header class="section-header"><span class="section-badge">${copy.projectsBadge}</span><h2 class="section-title">${copy.projectsTitle} <span class="gradient-text">${copy.projectsHighlight}</span></h2><p class="section-description">${copy.projectsDesc}</p></header>
    <div class="projects-grid">${projects.map((project) => ProjectCard(project, copy)).join('')}</div>
  </div></section>
`;
