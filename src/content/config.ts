import { defineCollection, z } from "astro:content";

const proyectos = defineCollection({
  type: "content",
  schema: ({ image }) => z.object({
    idioma: z.enum(["es", "en"]),
    titulo: z.string(),
    corto: z.string(), // etiqueta en el cronograma
    orden: z.number(), // posición en la lista
    inicio: z.date().optional(), // con inicio: barra; sin él: hito
    fecha: z.date(),
    resumen: z.string(),
    // Solo se muestran en los proyectos destacados
    problema: z.string().optional(),
    hecho: z.string().optional(),
    estado: z.string().optional(),
    imagen: image().optional(), // captura en src/assets/proyectos
    imagen_alt: z.string().optional(),
    imagen_pie: z.string().optional(),
    stack: z.array(z.string()),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    destacado: z.boolean().default(false),
    badge: z.string().optional(),
  }),
});

const experiencia = defineCollection({
  type: "content",
  schema: z.object({
    idioma: z.enum(["es", "en"]),
    puesto: z.string(),
    empresa: z.string(),
    corto: z.string(),
    orden: z.number(), // el puesto principal, primero
    periodo: z.string(),
    inicio: z.date(),
    fin: z.date().optional(),
    logros: z.array(z.string()),
  }),
});

const titulos = defineCollection({
  type: "content",
  schema: z.object({
    idioma: z.enum(["es", "en"]),
    titulo: z.string(),
    institucion: z.string(),
    fecha_inicio: z.date().optional(),
    fecha: z.date(),
    categoria: z.string(),
  }),
});

const certificaciones = defineCollection({
  type: "content",
  schema: z.object({
    idioma: z.enum(["es", "en"]),
    titulo: z.string(),
    emisor: z.string(),
    fecha: z.date(),
    categoria: z.string(),
    logo: z.string().default(""),
    enlace_verificacion: z.string().url().optional(),
    credencial_id: z.string().optional(),
    pdf: z.string().optional(),
  }),
});

const repos = defineCollection({
  type: "content",
  schema: z.object({
    idioma: z.enum(["es", "en"]),
    titulo: z.string(),
    descripcion: z.string(),
    repo: z.string().url(),
    lenguaje: z.string(),
    color: z.string().default("#3572A5"),
    tags: z.array(z.string()),
    destacado: z.boolean().default(false),
    oculto: z.boolean().default(false), // true si el repo no es público
  }),
});

const prompts = defineCollection({
  type: "content",
  schema: z.object({
    idioma: z.enum(["es", "en"]),
    titulo: z.string(),
    categoria: z.string(),
    descripcion: z.string(),
    tags: z.array(z.string()),
    github: z.string().url().optional(),
    demo: z.string().optional(),
  }),
});

const articulos = defineCollection({
  type: "content",
  schema: z.object({
    idioma: z.enum(["es", "en"]),
    titulo: z.string(),
    fuente: z.string(),
    fecha: z.date(),
    url: z.string().url(),
    resumen: z.string(),
    tags: z.array(z.string()),
    imagen: z.string().optional(),
  }),
});

export const collections = {
  proyectos,
  experiencia,
  titulos,
  certificaciones,
  repos,
  prompts,
  articulos,
};
