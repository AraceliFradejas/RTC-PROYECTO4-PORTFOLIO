import './Articles.css';
import { ArticleCard } from '../ArticleCard/ArticleCard.js';

export const Articles = (articles, copy) => `
  <section class="section-wrapper section-alt" id="articulos"><div class="container">
    <header class="section-header"><span class="section-badge">${copy.articlesBadge}</span><h2 class="section-title">${copy.articlesTitle} <span class="gradient-text">${copy.articlesHighlight}</span></h2><p class="section-description">${copy.articlesDesc}</p></header>
    <div class="articles-grid">${articles.map((article) => ArticleCard(article, copy)).join('')}</div>
  </div></section>
`;
