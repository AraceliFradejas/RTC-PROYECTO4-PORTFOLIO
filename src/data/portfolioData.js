// Datos centralizados del Portfolio Profesional de Araceli Fradejas Muñoz

export const personalInfo = {
  name: 'Araceli Fradejas Muñoz',
  monogram: 'AFM',
  title: 'Transformación Digital | Inteligencia Artificial | Desarrollo Web',
  heroSubtitle: 'Conecto conocimiento de negocio, inteligencia artificial y desarrollo para entender mejor las soluciones que impulso y liderar su transformación.',
  about: {
    lead: 'Una mente inquieta que ha decidido entender no solo el qué de la tecnología, sino también el cómo.',
    paragraphs: [
      'Mi trayectoria en Línea Directa Aseguradora y en proyectos estratégicos me ha enseñado a mirar la tecnología desde el negocio, las personas y el impacto real.',
      'Hoy amplío esa visión con desarrollo web, Python, GenAI y Power Platform: aprender, cuestionar, conectar y construir para liderar mejor.',
      'Comparto el proceso en GitHub, LinkedIn y Medium, donde escribo sobre inteligencia artificial, aprendizaje continuo, proyectos propios y mujeres en STEM.'
    ],
    metrics: [
      { value: '2K', label: 'Seguidores en LinkedIn' },
      { value: '8+', label: 'Artículos publicados en Medium' },
      { value: '3', label: 'Disciplinas conectadas' }
    ]
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/araceli-fradejas-munoz-transformaciondigital/',
    github: 'https://github.com/AraceliFradejas',
    medium: 'https://medium.com/@araceli.fradejas',
  }
};

export const experiences = [
  {
    role: 'Transformación Digital e Inteligencia Artificial',
    company: 'Línea Directa Aseguradora',
    period: 'Trayectoria Profesional',
    description: 'Liderazgo estratégico y ejecución de proyectos de transformación digital corporativa, rediseño de procesos críticos, adopción tecnológica y automatización empresarial.',
    highlights: [
      'Gestión de iniciativas de digitalización transversales de alto impacto',
      'Integración de tecnologías emergentes para la optimización operativa',
      'Liderazgo de equipos multidisciplinares en metodologías ágiles'
    ]
  },
  {
    role: 'Desarrollo de soluciones GenAI y Low-Code',
    company: 'Proyectos formativos y personales',
    period: '2025 - Presente',
    description: 'Diseño e implementación de aplicaciones inteligentes aprovechando modelos de lenguaje (LLMs), canalizaciones RAG, agentes conversacionales y automatización avanzada.',
    highlights: [
      'Desarrollo de asistentes conversacionales y análisis multilingüe de feedback',
      'Implementación de flujos inteligentes con Microsoft Power Platform y Power BI',
      'Creación de interfaces web interactivas con Streamlit, Gradio y JavaScript'
    ]
  },
  {
    role: 'Desarrolladora Web Frontend',
    company: 'Proyectos Web & Ecosistema JavaScript',
    period: '2025 - Presente',
    description: 'Desarrollo de interfaces web responsivas, componentes modulares reutilizables y consumo asíncrono de APIs REST con buenas prácticas y clean code.',
    highlights: [
      'Arquitectura basada en componentes desacoplados con Vite y JS Vanilla',
      'Diseño full responsive con CSS Grid, Flexbox y animaciones optimizadas',
      'Control de versiones colaborativo y buenas prácticas en Git/GitHub'
    ]
  }
];

export const education = [
  {
    degree: 'Formación en Desarrollo Web e IA',
    institution: 'The Power TECH',
    period: 'En curso',
    description: 'Especialización intensiva en desarrollo frontend moderno: HTML5 semántico, CSS3 avanzado, JavaScript ES6+, Vite, APIs asíncronas, arquitectura de componentes y diseño responsive.'
  },
  {
    degree: 'GenAI Intensive Course Capstone',
    institution: 'Google / Kaggle Developers',
    period: '2025',
    description: 'Formación especializada en arquitectura de modelos de lenguaje, fine-tuning, embeddings semánticos, RAG (Retrieval-Augmented Generation) y despliegue de pipelines de IA.'
  },
  {
    degree: 'Microsoft Power Up Program · Cohort 23',
    institution: 'Microsoft',
    period: '2025',
    description: 'Certificación en modelado de datos empresariales con Dataverse, diseño de Power Apps, flujos automatizados con Power Automate y dashboards con Power BI.'
  },
  {
    degree: 'MBA + Máster en Big Data & Business Intelligence',
    institution: 'ENEB',
    period: 'Finalizado en 2026',
    description: 'Formación en dirección, estrategia, analítica de datos y Business Intelligence.'
  }
];

export const projects = [
  {
    title: 'AFM Inspiration (Pinterest Async)',
    category: 'Desarrollo Web & APIs',
    description: 'Réplica dinámica de Pinterest desarrollada con Vite y JavaScript vanilla modular. Consume la API de Unsplash con búsqueda asíncrona, feed masonry y filtrado.',
    tags: ['JavaScript ES6+', 'Vite', 'Unsplash API', 'Async/Await', 'Responsive CSS'],
    repoUrl: 'https://github.com/AraceliFradejas/Proyecto-RTC-PROYECTO-PINTEREST-ASYNC',
    demoUrl: 'https://proyecto-rtc-proyecto-pinterest-asy.vercel.app/',
    featured: true
  },
  {
    title: 'GenAI Multilingual Feedback Platform',
    category: 'Inteligencia Artificial',
    description: 'Sistema inteligente de análisis y procesamiento de feedback de clientes multilingüe utilizando modelos de OpenAI/Gemini, embeddings y arquitectura RAG.',
    tags: ['GenAI', 'LLMs', 'Python', 'LangChain', 'Streamlit / Gradio'],
    repoUrl: 'https://github.com/AraceliFradejas',
    demoUrl: 'https://medium.com/@araceli.fradejas',
    featured: true
  },
  {
    title: 'KelceTS Business School Landing',
    category: 'Frontend & UI Design',
    description: 'Landing page interactiva para escuela de negocios con estructura semántica, animaciones fluidas, paleta corporativa y diseño adaptativo a todos los dispositivos.',
    tags: ['HTML5', 'CSS3 Moderno', 'JavaScript', 'UI/UX', 'Full Responsive'],
    repoUrl: 'https://github.com/AraceliFradejas',
    demoUrl: 'https://github.com/AraceliFradejas',
    featured: false
  },
  {
    title: 'Oniria - Creative Web Experience',
    category: 'Diseño Web Creativo',
    description: 'Experimento frontend de interfaz interactiva con efectos visuales avanzados, transiciones dinámicas y enfoque en microinteracciones de usuario.',
    tags: ['JavaScript', 'CSS Animations', 'Design System', 'Clean Code'],
    repoUrl: 'https://github.com/AraceliFradejas',
    demoUrl: 'https://github.com/AraceliFradejas',
    featured: false
  },
  {
    title: 'Power Platform & Business Analytics',
    category: 'Low-Code & Data',
    description: 'Solución empresarial de automatización de gestión de parking y operaciones con Dataverse, flujos reactivos en Power Automate y cuadro de mando en Power BI.',
    tags: ['Power Apps', 'Power Automate', 'Dataverse', 'Power BI'],
    repoUrl: 'https://github.com/AraceliFradejas',
    demoUrl: 'https://medium.com/@araceli.fradejas',
    featured: false
  }
];

export const articles = [
  {
    title: 'The Scully Effect: How a 90s TV Character Helped Shape Women in STEM',
    platform: 'Medium',
    date: 'Febrero 2026',
    description: 'Reflexión profunda sobre cómo los referentes femeninos en la cultura y los medios impulsan la presencia y liderazgo de las mujeres en la tecnología y la ciencia.',
    url: 'https://medium.com/@araceli.fradejas',
    readTime: '5 min de lectura'
  },
  {
    title: 'This is my AI Era: Building a Multilingual Customer Experience System with GenAI',
    platform: 'Medium',
    date: 'Abril 2025',
    description: 'Guía práctica paso a paso para desarrollar pipelines de análisis de sentimiento, extracción de insights y clasificación automática con modelos generativos.',
    url: 'https://medium.com/@araceli.fradejas/this-is-my-ai-era-building-a-multilingual-customer-experience-system-with-genai-507f3f16fc2e',
    readTime: '7 min de lectura'
  },
  {
    title: 'How I built an AI Assistant to Analyze Customer Complaints for KelceTS S.L.',
    platform: 'Medium',
    date: 'Abril 2025',
    description: 'Cómo integrar herramientas low-code y automatización de procesos para acelerar la transformación digital en organizaciones complejas.',
    url: 'https://medium.com/@araceli.fradejas/how-i-built-an-ai-assistant-to-analyze-customer-complaints-for-kelcets-s-l-93dbc59601d1',
    readTime: '6 min de lectura'
  }
];

export const activity = [
  {
    label: 'Visión profesional',
    title: 'Romper la barrera entre negocio y tecnología',
    text: 'Profundizar en programación e IA para entender, cuestionar y conectar mejor las soluciones que lidero.',
    url: 'https://es.linkedin.com/posts/araceli-fradejas-munoz-transformaciondigital_negocio-tecnolog%C3%ADa-liderar-activity-7380840495222124544-9LkN'
  },
  {
    label: 'Divulgación',
    title: 'IA que funciona, no solo en PowerPoint',
    text: 'Una mirada práctica a los agentes, los LLMs, la adopción y el cambio cultural desde la experiencia real.',
    url: 'https://es.linkedin.com/posts/araceli-fradejas-munoz-transformaciondigital_ia-llms-iaagents-activity-7387359699383431171-whzB'
  },
  {
    label: 'Innovación',
    title: 'Tecnología al servicio de las personas',
    text: 'Innovación, datos, IA y ciberseguridad construidos desde la colaboración y con un propósito claro.',
    url: 'https://es.linkedin.com/posts/araceli-fradejas-munoz-transformaciondigital_innovaci%C3%B3n-inteligenciartificial-ia-activity-7491399043684667392-9-mo'
  }
];

export const skillCategories = [
  {
    category: 'Desarrollo Web Frontend',
    skills: [
      { name: 'JavaScript (ES6+)', level: 'Avanzado' },
      { name: 'HTML5 Semántico', level: 'Avanzado' },
      { name: 'CSS3 / Grid / Flexbox', level: 'Avanzado' },
      { name: 'Vite & Ecosistema JS', level: 'Avanzado' },
      { name: 'Arquitectura Modular', level: 'Avanzado' },
      { name: 'Clean Code & Git/GitHub', level: 'Avanzado' }
    ]
  },
  {
    category: 'Inteligencia Artificial & Data',
    skills: [
      { name: 'Modelos LLMs (OpenAI, Gemini)', level: 'Avanzado' },
      { name: 'Arquitecturas RAG & Embeddings', level: 'Intermedio' },
      { name: 'Python (GenAI / Data)', level: 'Intermedio' },
      { name: 'Power BI & Analítica', level: 'Avanzado' },
      { name: 'Prompt Engineering', level: 'Avanzado' }
    ]
  },
  {
    category: 'Estrategia & Low-Code',
    skills: [
      { name: 'Transformación Digital', level: 'Experto' },
      { name: 'Microsoft Power Platform', level: 'Avanzado' },
      { name: 'Metodologías Ágiles (Scrum)', level: 'Avanzado' },
      { name: 'Figma & Diseño UI/UX', level: 'Intermedio' },
      { name: 'Gestión del Cambio', level: 'Experto' }
    ]
  }
];
