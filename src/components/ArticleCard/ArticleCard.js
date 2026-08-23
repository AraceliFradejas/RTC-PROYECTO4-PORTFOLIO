import './ArticleCard.css';

export const ArticleCard = (article, copy) => `
  <article class="article-card">
    <div><span>${article.platform}</span><span>${article.date}</span></div>
    <h3>${article.title}</h3>
    <p>${article.description}</p>
    <a href="${article.url}" target="_blank" rel="noopener noreferrer">${copy.read} · ${article.readTime} ↗</a>
  </article>
`;
