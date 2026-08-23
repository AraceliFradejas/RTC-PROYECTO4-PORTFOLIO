// Datos centralizados del Portfolio Profesional de Araceli Fradejas Muñoz

export const personalInfo = {
  name: 'Araceli Fradejas Muñoz',
  monogram: 'AFM',
  title: 'Transformación Digital | Inteligencia Artificial | Desarrollo Web',
  heroSubtitle: 'Me interesa entender mejor la tecnología que hay detrás de los proyectos que impulso y seguir aprendiendo con cosas prácticas, no solo con teoría.',
  about: {
    lead: 'Soy bastante curiosa y me gusta entender no solo qué hace la tecnología, sino también cómo y para qué se usa, porque al final es lo que ayuda a explicarla mejor.',
    paragraphs: [
      'Mi trayectoria en Línea Directa Aseguradora y en proyectos estratégicos me ha enseñado a mirar la tecnología desde el negocio, las personas y el impacto que tiene de verdad, no solo desde la parte técnica.',
      'Ahora estoy ampliando esa base con desarrollo web, Python, GenAI y Power Platform, porque me gusta aprender haciendo y luego ir uniendo piezas.',
      'También voy compartiendo parte del proceso en GitHub, LinkedIn y Medium, sobre todo cuando escribo sobre la barrera entre negocio y tecnología, IA con LLMs y agentes, innovación con sentido y proyectos propios.'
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
    description: 'Participación en proyectos de transformación digital, rediseño de procesos y adopción de tecnología con foco en resultados reales.',
    highlights: [
      'Gestión de iniciativas de digitalización con impacto en varias áreas',
      'Uso de tecnología para mejorar procesos y reducir fricción operativa',
      'Trabajo con equipos multidisciplinares en entornos ágiles'
    ]
  },
  {
    role: 'Desarrollo de soluciones GenAI y Low-Code',
    company: 'Proyectos formativos y personales',
    period: '2025 - Presente',
    description: 'Diseño de aplicaciones con IA para experimentar con LLMs, RAG, asistentes y automatización, intentando que no se queden solo en la teoría.',
    highlights: [
      'Desarrollo de asistentes conversacionales y análisis de feedback',
      'Creación de flujos con Microsoft Power Platform y Power BI',
      'Interfaces web interactivas con Streamlit, Gradio y JavaScript'
    ]
  },
  {
    role: 'Desarrolladora Web Frontend',
    company: 'Proyectos Web & Ecosistema JavaScript',
    period: '2025 - Presente',
    description: 'Desarrollo de interfaces web responsivas, componentes reutilizables y consumo de APIs REST con JavaScript vanilla, intentando que todo quede claro y fácil de mantener.',
    highlights: [
      'Arquitectura basada en componentes con Vite y JS vanilla',
      'Diseño responsive con CSS Grid, Flexbox y animaciones',
      'Trabajo con Git/GitHub y control de versiones'
    ]
  }
];

export const education = [
  {
    degree: 'Formación en Desarrollo Web e IA',
    institution: 'ThePower TECH',
    period: 'En curso',
    description: 'Formación enfocada en desarrollo frontend moderno: HTML5 semántico, CSS3, JavaScript ES6+, Vite y diseño responsive.'
  },
  {
    degree: 'GenAI Intensive Course Capstone',
    institution: 'Google / Kaggle Developers',
    period: '2025',
    description: 'Formación en modelos de lenguaje, embeddings semánticos, RAG y despliegue de flujos de IA.'
  },
  {
    degree: 'Microsoft Power Up Program · Cohort 23',
    institution: 'Microsoft',
    period: '2025',
    description: 'Formación en modelado de datos con Dataverse, Power Apps, Power Automate y Power BI.'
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
    description: 'Proyecto web inspirado en Pinterest, hecho con Vite y JavaScript vanilla modular. Consume la API de Unsplash con búsqueda asíncrona, mosaico de imágenes y filtrado.',
    tags: ['JavaScript ES6+', 'Vite', 'Unsplash API', 'Async/Await', 'Responsive CSS'],
    repoUrl: 'https://github.com/AraceliFradejas/Proyecto-RTC-PROYECTO-PINTEREST-ASYNC',
    demoUrl: 'https://proyecto-rtc-proyecto-pinterest-asy.vercel.app/',
    featured: true
  },
  {
    title: 'GenAI Multilingual Feedback Platform',
    category: 'Inteligencia Artificial',
    description: 'Proyecto para analizar feedback multilingüe con modelos de OpenAI/Gemini, embeddings y arquitectura RAG, pensado para que se vea qué aporta la IA cuando se usa con cabeza.',
    tags: ['GenAI', 'LLMs', 'Python', 'LangChain', 'Streamlit / Gradio'],
    repoUrl: 'https://github.com/AraceliFradejas',
    demoUrl: 'https://medium.com/@araceli.fradejas',
    featured: true
  },
  {
    title: 'KelceTS Business School Landing',
    category: 'Frontend & UI Design',
    description: 'Landing page para una escuela de negocios con estructura semántica, animaciones suaves y diseño responsive.',
    tags: ['HTML5', 'CSS3 Moderno', 'JavaScript', 'UI/UX', 'Full Responsive'],
    repoUrl: 'https://github.com/AraceliFradejas',
    demoUrl: 'https://github.com/AraceliFradejas',
    featured: false
  },
  {
    title: 'Oniria - Creative Web Experience',
    category: 'Diseño Web Creativo',
    description: 'Experimento frontend con una interfaz interactiva, efectos visuales y varias microinteracciones.',
    tags: ['JavaScript', 'CSS Animations', 'Design System', 'Clean Code'],
    repoUrl: 'https://github.com/AraceliFradejas',
    demoUrl: 'https://github.com/AraceliFradejas',
    featured: false
  },
  {
    title: 'Power Platform & Business Analytics',
    category: 'Low-Code & Data',
    description: 'Solución para automatizar la gestión de parking y operaciones con Dataverse, Power Automate y Power BI.',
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
    description: 'Reflexión sobre cómo los referentes femeninos en la cultura y los medios influyen en la presencia de mujeres en tecnología y ciencia.',
    url: 'https://medium.com/@araceli.fradejas',
    readTime: '5 min de lectura'
  },
  {
    title: 'This is my AI Era: Building a Multilingual Customer Experience System with GenAI',
    platform: 'Medium',
    date: 'Abril 2025',
    description: 'Guía práctica para desarrollar pipelines de análisis de sentimiento, extracción de insights y clasificación automática con modelos generativos.',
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
    text: 'Seguir aprendiendo programación e IA para entender mejor las soluciones que lidero y no quedarme solo en la parte de gestión.',
    url: 'https://es.linkedin.com/posts/araceli-fradejas-munoz-transformaciondigital_negocio-tecnolog%C3%ADa-liderar-activity-7380840495222124544-9LkN'
  },
  {
    label: 'Divulgación',
    title: 'IA, LLMs y agentes: que funcione de verdad',
    text: 'Una mirada práctica a los agentes, los LLMs, la adopción y el cambio cultural, sin vender humo.',
    url: 'https://es.linkedin.com/posts/araceli-fradejas-munoz-transformaciondigital_ia-llms-iaagents-activity-7387359699383431171-whzB'
  },
  {
    label: 'Innovación',
    title: 'Innovación con sentido, no por poner la palabra IA',
    text: 'Innovación, datos, IA y ciberseguridad desde la colaboración y con un propósito claro.',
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
