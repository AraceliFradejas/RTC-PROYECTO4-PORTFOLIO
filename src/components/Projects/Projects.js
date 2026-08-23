import './Projects.css';
import { ProjectCard } from '../ProjectCard/ProjectCard.js';

export const Projects = (projects) => `
  <section class="section-wrapper" id="proyectos"><div class="container">
    <header class="section-header"><span class="section-badge">Proyectos</span><h2 class="section-title">Ideas llevadas a <span class="gradient-text">código</span></h2><p class="section-description">Una selección de proyectos de desarrollo web, inteligencia artificial y automatización.</p></header>
    <div class="projects-grid">${projects.map(ProjectCard).join('')}</div>
  </div></section>
`;
