import './styles/style.css';
import { personalInfo, experiences, education, projects, articles, activity, skillCategories } from './data/portfolioData.js';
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

app.innerHTML = `
  ${Header(personalInfo)}
  <main>
    ${Hero(personalInfo)}
    ${About(personalInfo)}
    ${ExperienceEducation(experiences, education)}
    ${Projects(projects)}
    ${Activity(activity)}
    ${Articles(articles)}
    ${Skills(skillCategories)}
    ${Contact(personalInfo)}
  </main>
  ${Footer(personalInfo)}
`;

initHeaderEvents();
initExperienceEvents(experiences, education);
