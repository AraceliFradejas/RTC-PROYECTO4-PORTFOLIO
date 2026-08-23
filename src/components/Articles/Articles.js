import './Articles.css';
import { ArticleCard } from '../ArticleCard/ArticleCard.js';

export const Articles = (articles) => `
  <section class="section-wrapper section-alt" id="articulos"><div class="container">
    <header class="section-header"><span class="section-badge">Publicaciones</span><h2 class="section-title">Aprender, construir y <span class="gradient-text">compartir</span></h2><p class="section-description">Artículos sobre GenAI, desarrollo, Power Platform y referentes femeninos en STEM.</p></header>
    <div class="articles-grid">${articles.map(ArticleCard).join('')}</div>
  </div></section>
`;
