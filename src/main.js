import './styles/style.css';
import { getPortfolioContent, ui } from './data/i18n.js';
import { Header, initHeaderEvents } from './components/Header/Header.js';
import { Hero } from './components/Hero/Hero.js';
import { About } from './components/About/About.js';
import { ExperienceEducation, initExperienceEvents } from './components/ExperienceEducation/ExperienceEducation.js';
import { Projects } from './components/Projects/Projects.js';
import { Activity } from './components/Activity/Activity.js';
import { Articles } from './components/Articles/Articles.js';
import { Skills } from './components/Skills/Skills.js';
import { Contact } from './components/Contact/Contact.js';
import { Footer } from './components/Footer/Footer.js';

const app = document.querySelector('#app');
const savedLanguage = localStorage.getItem('portfolio-language');
let language = savedLanguage === 'en' ? 'en' : 'es';

const renderApp = () => {
  const { personalInfo, experiences, education, projects, articles, activity, skillCategories } = getPortfolioContent(language);
  const copy = ui[language];
  document.documentElement.lang = language;
  document.title = language === 'es' ? 'Araceli Fradejas Muñoz | Portfolio Profesional' : 'Araceli Fradejas Muñoz | Professional Portfolio';
  app.innerHTML = `
    ${Header(personalInfo, copy, language)}
    <main>
      ${Hero(personalInfo, copy)}
      ${About(personalInfo, copy)}
      ${ExperienceEducation(experiences, education, copy)}
      ${Projects(projects, copy)}
      ${Activity(activity, copy)}
      ${Articles(articles, copy)}
      ${Skills(skillCategories, copy)}
      ${Contact(personalInfo, copy)}
    </main>
    ${Footer(personalInfo, copy)}
  `;
  initHeaderEvents(() => {
    language = language === 'es' ? 'en' : 'es';
    localStorage.setItem('portfolio-language', language);
    renderApp();
  });
  initExperienceEvents(experiences, education);
};

renderApp();
