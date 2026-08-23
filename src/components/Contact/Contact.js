import './Contact.css';

export const Contact = (info, copy) => `
  <section class="section-wrapper section-alt" id="contacto"><div class="container contact-box">
    <span class="section-badge">${copy.contactBadge}</span>
    <h2 class="section-title">${copy.contactTitle} <span class="gradient-text">${copy.contactHighlight}</span></h2>
    <p>${copy.contactText}</p>
    <div class="contact-links">
      <a class="btn-primary" href="${info.social.linkedin}" target="_blank" rel="noopener noreferrer">${copy.linkedin} ↗</a>
      <a class="btn-secondary" href="${info.social.github}" target="_blank" rel="noopener noreferrer">${copy.github} ↗</a>
      <a class="btn-secondary" href="${info.social.medium}" target="_blank" rel="noopener noreferrer">${copy.medium} ↗</a>
    </div>
  </div></section>
`;
