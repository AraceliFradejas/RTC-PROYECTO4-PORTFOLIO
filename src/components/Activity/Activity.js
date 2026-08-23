import './Activity.css';

export const Activity = (items, copy) => `
  <section class="section-wrapper activity-section" id="actualidad"><div class="container">
    <header class="section-header"><span class="section-badge">${copy.activityBadge}</span><h2 class="section-title">${copy.activityTitle} <span class="gradient-text">${copy.activityHighlight}</span></h2><p class="section-description">${copy.activityDesc}</p></header>
    <div class="activity-grid">${items.map((item, index) => `
      <a class="activity-card" href="${item.url}" target="_blank" rel="noopener noreferrer">
        <span class="activity-number">0${index + 1}</span><small>${item.label}</small><h3>${item.title}</h3><p>${item.text}</p><strong>${copy.viewLinkedIn} ↗</strong>
      </a>
    `).join('')}</div>
  </div></section>
`;
