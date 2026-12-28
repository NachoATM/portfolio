# Portfolio — CLAUDE.md

Lee este archivo antes de hacer cualquier cambio.

## Arquitectura

```
src/
├── i18n.ts           ← textos de la interfaz ES/EN
├── content/          ← SOLO edita aquí para añadir contenido
│   ├── experiencia/  → nombre.es.md + nombre.en.md
│   ├── proyectos/    → nombre.es.md + nombre.en.md
│   ├── titulos/      → nombre.es.md + nombre.en.md
│   ├── certificaciones/
│   ├── repos/
│   ├── prompts/
│   └── articulos/
├── pages/
│   ├── index.astro      ← protegido (español)
│   └── en/index.astro   ← protegido
├── components/          ← protegido (Home.astro monta la portada en los dos idiomas)
├── layouts/             ← protegido
└── styles/global.css    ← protegido
```

## Para añadir contenido

1. Crea `src/content/<seccion>/nombre.es.md` y `nombre.en.md`
2. Rellena el frontmatter (ver plantillas abajo)
3. `npm run dev` para previsualizar
4. `git push main` para publicar

## Plantillas de frontmatter

### Proyecto
```yaml
idioma: "es"
titulo: "Nombre del proyecto"
corto: "Nombre corto"        # etiqueta en el cronograma
orden: 1                      # posición en la lista
inicio: 2025-09-01            # opcional: con inicio es una barra, sin él un hito
fecha: 2026-01-15             # entrega o última versión
badge: "Proyecto personal"
resumen: "Una frase de qué hace"
problema: "Qué hacía falta"   # problema, hecho y estado solo se ven si es destacado
hecho: "Qué construiste"
estado: "En qué punto está"
imagen: "../../assets/proyectos/captura.webp"   # opcional, solo si es destacado
imagen_alt: "Qué se ve en la captura"
imagen_pie: "Pie de la captura"
stack: ["Tech1", "Tech2"]
repo: "https://github.com/usuario/repo"   # opcional
demo: "https://demo.com"                  # opcional
destacado: true               # false: va en "Proyectos académicos"
```

### Experiencia
```yaml
idioma: "es"
puesto: "Puesto"
empresa: "Empresa, Ciudad"
corto: "Empresa"
orden: 1
periodo: "Desde junio de 2022"
inicio: 2022-06-01
fin: 2026-01-01               # opcional: sin fin, sigue en curso
logros: ["Qué haces"]
```

### Título académico
```yaml
idioma: "es"
titulo: "Nombre del título"
institucion: "Nombre de la institución"
fecha: 2024-06-15
categoria: "Ingeniería"
```

### Certificación
```yaml
idioma: "es"
titulo: "Nombre de la certificación"
emisor: "Emisor"
fecha: 2025-01-15
categoria: "Cloud"
logo: "AWS"
enlace_verificacion: "https://..."   # opcional
credencial_id: ""
```

### Repo
```yaml
idioma: "es"
titulo: "Nombre legible"
descripcion: "Qué hace"
repo: "https://github.com/usuario/repo"
lenguaje: "Python"
color: "#3572A5"
tags: ["tag1"]
destacado: false
oculto: false                 # true si el repo no es público
```

## Reglas

- Todo contenido necesita versión ES y EN con el mismo nombre de archivo (también es el ancla del cronograma)
- No toques `src/pages/`, `src/components/`, `src/layouts/` sin preguntar
- El tema claro/oscuro usa la clase `dark` en `<html>` (gestionado por JS en Base.astro)
- Deploy automático al hacer push a `main`
- Configura `site` y `base` en `astro.config.mjs` con tu usuario y nombre de repo de GitHub
