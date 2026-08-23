import './Footer.css';

export const Footer = (info) => `
  <footer class="footer"><div class="container footer-inner">
    <a href="#top" aria-label="Volver al inicio"><strong>${info.monogram}</strong> · ${info.name}</a>
    <p>Diseñado y desarrollado con curiosidad, constancia y JavaScript.</p>
    <span>© ${new Date().getFullYear()}</span>
  </div></footer>
`;
