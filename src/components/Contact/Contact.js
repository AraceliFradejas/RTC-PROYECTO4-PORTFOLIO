import './Contact.css';

export const Contact = (info) => `
  <section class="section-wrapper section-alt" id="contacto"><div class="container contact-box">
    <span class="section-badge">Contacto</span>
    <h2 class="section-title">¿Creamos algo <span class="gradient-text">juntos?</span></h2>
    <p>Estoy siempre abierta a conversaciones sobre innovación, IA, desarrollo y nuevos retos profesionales.</p>
    <div class="contact-links">
      <a class="btn-primary" href="${info.social.linkedin}" target="_blank" rel="noopener noreferrer">Conectar en LinkedIn ↗</a>
      <a class="btn-secondary" href="${info.social.github}" target="_blank" rel="noopener noreferrer">Ver GitHub ↗</a>
      <a class="btn-secondary" href="${info.social.medium}" target="_blank" rel="noopener noreferrer">Leer en Medium ↗</a>
    </div>
  </div></section>
`;
