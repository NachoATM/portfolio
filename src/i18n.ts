export type Lang = "es" | "en";

export const LINKEDIN = "https://linkedin.com/in/jose-ignacio-esteban-gonzalez";
export const GITHUB = "https://github.com/NachoATM";
export const EMAIL = "nachoestebang@gmail.com";

export const ui = {
  es: {
    title: "Jose Ignacio Esteban González, Data Engineer y Software Engineer",
    description:
      "Data Engineer y Software Engineer en Madrid, con más de 4 años en producción. Pipelines de datos, machine learning y aplicaciones para construcción e industria.",
    skip: "Saltar al contenido",
    theme: "Tema oscuro",
    otherLang: "English",
    role: "Data Engineer y Software Engineer con más de 4 años en producción",
    intro:
      "Construyo pipelines, modelos y aplicaciones para construcción, industria y energía. Trabajo en QubiQ y doy clases de datos en la Universidad de Nebrija.",
    place: "Madrid. Disponible para reubicarme en la UE o EE. UU.",
    linkedin: "Escríbeme por LinkedIn",
    cv: "Ver CV (PDF)",
    projects: "Proyectos",
    otherProjects: "Otros proyectos",
    experience: "Experiencia",
    background: "Trayectoria",
    menu: {
      open: "Menú",
      experience: "QubiQ y Universidad de Nebrija",
      skills: "Datos, machine learning y aplicaciones",
      educationTitle: "Formación y certificaciones",
      education: "Grado, dos másteres y certificados",
      cv: "Todo en una página",
    },
    skills: "Tecnologías",
    skillGroups: [
      ["Datos y cloud", "Apache Spark, PySpark, ETL/ELT, AWS, Docker, Git"],
      ["Machine learning", "Python, Scikit-learn, XGBoost, series temporales, Pandas, NumPy"],
      ["Bases de datos", "SQL, PostgreSQL, modelado de datos, optimización de consultas"],
      ["Aplicaciones", "Odoo, JavaScript, Node.js, React, Supabase"],
      ["Idiomas", "Español nativo, inglés B2, francés A2"],
    ],
    education: "Formación",
    certs: "Certificaciones",
    verify: "Verificar",
    demo: "Ver demo",
    enlarge: "Ampliar captura",
    contact: "¿Hablamos?",
    contactText: "Si buscas a alguien de datos para tu equipo o tienes un proyecto, escríbeme.",
    resources: "Prompts y lecturas",
    resourcesTitle: "Prompts y lecturas, Jose Ignacio Esteban González",
    resourcesDescription: "Plantillas de prompts para análisis y pipelines de datos, y estudios relacionados con mis proyectos.",
    back: "Volver al portfolio",
    prompts: "Prompts",
    promptsIntro: "Dos plantillas para empezar un análisis o un pipeline. Cópialas y rellena los campos entre corchetes.",
    showPrompt: "Ver prompt",
    copy: "Copiar prompt",
    copied: "Copiado",
    copyFail: "Selecciona y copia el texto",
    articles: "Lecturas",
    articlesIntro: "Estudios de otros autores relacionados con mis proyectos, y por qué me interesan.",
  },
  en: {
    title: "Jose Ignacio Esteban González, Data Engineer and Software Engineer",
    description:
      "Data Engineer and Software Engineer in Madrid with 4+ years in production. Data pipelines, machine learning and applications for construction and manufacturing.",
    skip: "Skip to content",
    theme: "Dark theme",
    otherLang: "Español",
    role: "Data Engineer and Software Engineer with 4+ years in production",
    intro:
      "I build pipelines, models and applications for construction, manufacturing and energy. I work at QubiQ and teach data at Nebrija University.",
    place: "Madrid. Open to relocating within the EU or to the US.",
    linkedin: "Message me on LinkedIn",
    cv: "See CV (PDF)",
    projects: "Projects",
    otherProjects: "Other projects",
    experience: "Experience",
    background: "Background",
    menu: {
      open: "Menu",
      experience: "QubiQ and Nebrija University",
      skills: "Data, machine learning and applications",
      educationTitle: "Education and certifications",
      education: "Degree, two master's and certificates",
      cv: "Everything on one page",
    },
    skills: "Technologies",
    skillGroups: [
      ["Data and cloud", "Apache Spark, PySpark, ETL/ELT, AWS, Docker, Git"],
      ["Machine learning", "Python, Scikit-learn, XGBoost, time series, Pandas, NumPy"],
      ["Databases", "SQL, PostgreSQL, data modeling, query optimization"],
      ["Applications", "Odoo, JavaScript, Node.js, React, Supabase"],
      ["Languages", "Native Spanish, B2 English, A2 French"],
    ],
    education: "Education",
    certs: "Certifications",
    verify: "Verify",
    demo: "See demo",
    enlarge: "Enlarge screenshot",
    contact: "Let's talk",
    contactText: "If you need a data person on your team or have a project in mind, write to me.",
    resources: "Prompts and reading",
    resourcesTitle: "Prompts and reading, Jose Ignacio Esteban González",
    resourcesDescription: "Prompt templates for data analysis and pipelines, and studies related to my projects.",
    back: "Back to portfolio",
    prompts: "Prompts",
    promptsIntro: "Two templates to start an analysis or a pipeline. Copy one and fill in the fields in brackets.",
    showPrompt: "Show prompt",
    copy: "Copy prompt",
    copied: "Copied",
    copyFail: "Select and copy the text",
    articles: "Reading",
    articlesIntro: "Studies by other authors related to my projects, and why they matter to me.",
  },
} as const;

/** Ruta interna con el `base` de Astro, sin depender de su barra final. */
export const path = (p = "") =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${p}`;

/** Ruta de una página en un idioma: page("en", "recursos/") -> /portfolio/en/recursos/ */
export const page = (lang: Lang, p = "") => path((lang === "en" ? "en/" : "") + p);

/** Id de ancla a partir del id de contenido: "planobra.es.md" -> "planobra". */
export const anchor = (id: string) => id.replace(/\.(es|en)\.md$/, "");

/** "2022" o "2022–2026". Las fechas del frontmatter son UTC. */
export const years = (from: Date | undefined, to: Date) => {
  const end = to.getUTCFullYear();
  const start = from?.getUTCFullYear() ?? end;
  return start === end ? `${end}` : `${start}–${end}`;
};
