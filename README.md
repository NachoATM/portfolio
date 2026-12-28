# 💼 Portfolio Personal — Jose Ignacio Esteban González

¡Bienvenido a mi portfolio personal! Este proyecto centraliza mi trayectoria como **AI Engineer, Data Scientist y Desarrollador Odoo**. Está diseñado para ser ultra rápido, minimalista, totalmente accesible y bilingüe.

🚀 **Demostración en vivo:** [nachoatm.github.io/portfolio](https://nachoatm.github.io/portfolio)

---

## 🛠️ Stack Tecnológico

El sitio está construido utilizando arquitectura de islas para un rendimiento óptimo y carga instantánea.

| Tecnología | Rol en el proyecto |
| :--- | :--- |
| **[Astro 4](https://astro.build)** | Framework principal (Generación de Sitios Estáticos - SSG) |
| **[Tailwind CSS 3](https://tailwindcss.com)** | Estilos basados en utilidades y diseño responsivo |
| **[React 18](https://react.dev)** | Componentes interactivos aislados (cuando aplica) |
| **Barlow** | Tipografía incluida en `src/assets/fonts` (Barlow y Barlow Condensed, licencia OFL) |

---

## 💻 Inicio Rápido

### Requisitos previos
Asegúrate de tener instalado **Node.js** (versión 18 o superior) y **npm**.

### Instalación y desarrollo
1. Clona el repositorio y entra en el directorio.
2. Instala las dependencias y levanta el servidor local:


# Instalar dependencias
npm install

# Iniciar servidor de desarrollo en http://localhost:4321/portfolio
npm run dev

# Compilar el proyecto para producción (genera la carpeta /dist)
npm run build

# Previsualizar el build de producción localmente
npm run preview



---

## 📂 Estructura del Proyecto

El proyecto sigue una estructura limpia donde el contenido está estrictamente separado de la lógica de renderizado.


```bash
src/
├── i18n.ts            # Textos de la interfaz en ES y EN
├── assets/fonts/
├── components/
│   ├── Home.astro         # Monta la portada para los dos idiomas
│   ├── Hero.astro
│   ├── Timeline.astro     # Cronograma, generado a partir del contenido
│   ├── ProjectSheet.astro
│   ├── PromptCard.astro
│   ├── Section.astro
│   ├── Nav.astro
│   └── Footer.astro
├── content/
│   ├── articulos/
│   ├── certificaciones/
│   ├── experiencia/
│   ├── prompts/
│   ├── proyectos/
│   ├── repos/
│   └── titulos/
├── layouts/Base.astro
├── pages/
│   ├── index.astro        # Español
│   ├── en/index.astro     # Inglés
│   └── es/index.astro     # Redirige a la raíz
└── styles/global.css
scripts/generate-og.cjs    # Regenera public/og-image.png
```

---

## ✍️ Gestión de Contenido (Añadir nuevos elementos)

El contenido se gestiona en **pares de archivos Markdown** (`.es.md` y `.en.md`). Para añadir un elemento, crea ambos archivos en su respectiva carpeta de `src/content/` y rellena el *frontmatter* siguiendo las plantillas de [CLAUDE.md](CLAUDE.md). El cronograma se actualiza solo a partir de las fechas.


> **Nota:** El cuerpo del archivo Markdown (`.md`) de los prompts se convertirá automáticamente en el texto copiable de la tarjeta en la interfaz.

---

## 🎨 Estilo

La identidad parte de un plano de obra: blanco sobre azul en la cabecera, un cajetín con los datos principales y un cronograma Gantt. Los colores son variables CSS en `src/styles/global.css`, con valores para tema claro y oscuro:

| Variable | Valor (claro) | Uso |
| --- | --- | --- |
| `--plan` | `#12408f` | Fondo de cabecera, menú y pie |
| `--mark` | `#ffc93c` | Hitos y línea de hoy |
| `--paper` | `#f6f9fd` | Fondo de página |
| `--ink` | `#10213d` | Texto |
| `--link` | `#12408f` | Enlaces |

---

## 🌐 Internacionalización (i18n)

El sitio soporta **Español (ES)** e **Inglés (EN)** de forma nativa con el español en la raíz y el inglés en `/en/`.

* Cada vez que agregues un contenido en un idioma, **es obligatorio** crear su contraparte en el otro idioma para evitar inconsistencias en el renderizado de las páginas.
* Las colecciones de Astro filtran automáticamente los archivos usando el parámetro `idioma` definido en el frontmatter.

---

## 🚀 Despliegue Continuo (CI/CD)

El proyecto cuenta con un flujo de trabajo automatizado mediante **GitHub Actions**.

Cada vez que realizas un `push` a la rama `main`, el archivo `.github/workflows/deploy.yml` se activa automáticamente para compilar el sitio con Astro y desplegarlo en **GitHub Pages**.


# Pasos para actualizar el portfolio en vivo:
git add .

git commit -m "feat: añade nuevo proyecto de NLP"

git push origin main





