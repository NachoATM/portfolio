export type Lang = "es" | "en";

export const ui = {
  es: {
    title: "Jose Ignacio Esteban González, Data Engineer y Data Scientist",
    description:
      "Data Engineer y Data Scientist en Madrid. Pipelines de datos, machine learning y software para construcción, industria y energía.",
    skip: "Saltar al contenido",
    menu: "Menú",
    theme: "Tema oscuro",
    otherLang: "English",
    role: "Data Engineer y Data Scientist",
    intro:
      "Construyo pipelines, modelos y aplicaciones que se usan en el trabajo diario, sobre todo en construcción industrializada, fabricación y energía.",
    seeProjects: "Ver proyectos",
    seeCv: "Ver CV (PDF)",
    sheet: [
      ["Ubicación", "Madrid, con disponibilidad para reubicarme en la UE o EE. UU."],
      ["Ahora", "Datos y software en QubiQ, y docencia en la Universidad de Nebrija"],
      ["Certificación", "AWS Cloud Practitioner"],
      ["Idiomas", "Español nativo, inglés B2, francés A2"],
    ],
    timeline: "Cronograma",
    timelineHelp: "Cada fila enlaza a su detalle.",
    work: "Trabajo",
    projects: "Proyectos",
    education: "Formación",
    today: "Hoy",
    todayRange: "hoy",
    bar: "Periodo",
    milestone: "Entrega o última versión",
    experience: "Experiencia",
    problem: "Problema",
    done: "Qué hice",
    status: "Estado",
    tools: "Tecnologías",
    code: "Ver código",
    demo: "Ver demo",
    enlarge: "Ampliar captura",
    otherProjects: "Proyectos académicos",
    degrees: "Estudios",
    certs: "Certificaciones",
    verify: "Verificar",
    repos: "Código",
    profile: "Perfil de GitHub",
    prompts: "Prompts",
    promptsIntro: "Dos plantillas para empezar un análisis o un pipeline. Cópialas y rellena los campos entre corchetes.",
    showPrompt: "Ver prompt",
    copy: "Copiar prompt",
    copied: "Copiado",
    copyFail: "Selecciona y copia el texto",
    articles: "Lecturas",
    articlesIntro: "Estudios de otros autores relacionados con mis proyectos, y por qué me interesan.",
    contact: "Contacto",
    contactText: "¿Tienes un puesto o un proyecto de datos? Escríbeme y lo hablamos.",
  },
  en: {
    title: "Jose Ignacio Esteban González, Data Engineer and Data Scientist",
    description:
      "Data Engineer and Data Scientist in Madrid. Data pipelines, machine learning and software for construction, manufacturing and energy.",
    skip: "Skip to content",
    menu: "Menu",
    theme: "Dark theme",
    otherLang: "Español",
    role: "Data Engineer and Data Scientist",
    intro:
      "I build pipelines, models and applications that people use in their daily work, mostly in industrialized construction, manufacturing and energy.",
    seeProjects: "See projects",
    seeCv: "See CV (PDF)",
    sheet: [
      ["Location", "Madrid, open to relocating within the EU or to the US"],
      ["Now", "Data and software at QubiQ, and teaching at Nebrija University"],
      ["Certification", "AWS Cloud Practitioner"],
      ["Languages", "Native Spanish, B2 English, A2 French"],
    ],
    timeline: "Timeline",
    timelineHelp: "Each row links to its details.",
    work: "Work",
    projects: "Projects",
    education: "Education",
    today: "Today",
    todayRange: "today",
    bar: "Period",
    milestone: "Delivery or latest version",
    experience: "Experience",
    problem: "Problem",
    done: "What I did",
    status: "Status",
    tools: "Technologies",
    code: "See code",
    demo: "See demo",
    enlarge: "Enlarge screenshot",
    otherProjects: "Academic projects",
    degrees: "Degrees",
    certs: "Certifications",
    verify: "Verify",
    repos: "Code",
    profile: "GitHub profile",
    prompts: "Prompts",
    promptsIntro: "Two templates to start an analysis or a pipeline. Copy one and fill in the fields in brackets.",
    showPrompt: "Show prompt",
    copy: "Copy prompt",
    copied: "Copied",
    copyFail: "Select and copy the text",
    articles: "Reading",
    articlesIntro: "Studies by other authors related to my projects, and why they matter to me.",
    contact: "Contact",
    contactText: "Have a data role or project in mind? Write to me and let's talk.",
  },
} as const;

/** Ruta interna con el `base` de Astro, sin depender de su barra final. */
export const path = (p = "") =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${p}`;

export const home = (lang: Lang) => path(lang === "en" ? "en/" : "");

/** Id de ancla a partir del id de contenido: "planobra.es.md" -> "planobra". */
export const anchor = (id: string) => id.replace(/\.(es|en)\.md$/, "");

/** "2022" o "2022–2026". Las fechas del frontmatter son UTC. */
export const years = (from: Date | undefined, to: Date | string) => {
  const end = typeof to === "string" ? to : String(to.getUTCFullYear());
  const start = from && String(from.getUTCFullYear());
  return start && start !== end ? `${start}–${end}` : end;
};
