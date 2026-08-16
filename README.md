# Portafolio de Santiago Salazar 🚀

Hola, soy **Santiago Salazar** — ingeniero de software y diseñador gráfico. Este es el código fuente de mi portafolio personal, construido con **Next.js 16**, donde muestro mi trabajo, mi experiencia y escribo sobre lo que aprendo.

## ✨ ¿Qué encontrarás aquí?

| Sección | Descripción |
|---------|-------------|
| **🏠 Inicio** | Hero con mi presentación y accesos rápidos |
| **👤 Sobre mí** | Habilidades técnicas, soft skills, stack, experiencia laboral y formación académica |
| **💼 Proyectos** | Trabajos reales en los que he participado |
| **✍️ Blog** | Artículos sobre desarrollo, buenas prácticas y tecnología |
| **📬 Contacto** | Formulario funcional que me llega por correo |

## 🛠️ Stack tecnológico

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** en modo estricto
- **Tailwind CSS v4** con sistema de tokens y modo oscuro por defecto
- **MDX** para los artículos del blog (con resaltado de sintaxis y diagramas Mermaid)
- **Resend** para el envío de correos desde el formulario de contacto
- **Lenis** para scroll suave + **GSAP / Motion** para animaciones

## 🎨 Identidad visual

- **Modo oscuro por defecto** con acento rojo (`#e71b1f`)
- Tipografías: **DM Sans** (texto), **Fraunces** (titulares), **Geist Mono** (código)
- Diseño editorial, limpio y responsive

## 🚀 Cómo ejecutarlo

### Requisitos

- Node.js 20+
- (Opcional) Una API key de [Resend](https://resend.com/api-keys) para el formulario de contacto

### Pasos

```bash
# 1. Instala las dependencias
npm install

# 2. Configura las variables de entorno
cp .env.local.example .env.local
# Edita .env.local y pega tu API key de Resend

# 3. Levanta el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) 🎉

## 📜 Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | Revisa el código con ESLint |
| `npm run lint:fix` | Corrige errores de ESLint automáticamente |
| `npm run format` | Formatea el código con Prettier |
| `npm run format:check` | Verifica el formato |
| `npm run typecheck` | Verifica tipos con TypeScript |

## 🗂️ Estructura del proyecto

```
├── app/                     # Rutas de Next.js (App Router)
│   ├── about/               # Página "Sobre mí"
│   ├── api/contact/         # API del formulario de contacto (Resend)
│   ├── blog/                # Listado de artículos + artículo individual
│   ├── projects/            # Página de proyectos
│   ├── layout.tsx           # Layout raíz (fuentes, nav, social dock)
│   └── page.tsx             # Página de inicio
├── components/              # Componentes React por sección
│   ├── about/               # Habilidades, stack, experiencia, educación
│   ├── blog/                # Lista de posts y diagramas Mermaid
│   ├── contact/             # Tarjeta y formulario de contacto
│   ├── hero/                # Hero de la portada
│   ├── layout/              # Nav, social dock, proveedores
│   ├── mdx/                 # Componentes personalizados para MDX
│   └── ui/                  # Primitivas reutilizables
├── content/blog/            # Artículos en Markdown/MDX
├── lib/                     # Utilidades y configuración
│   ├── metadata.ts          # Config del sitio y SEO
│   ├── projects.ts          # Datos de los proyectos
│   └── mdx/                 # Procesador MDX
├── public/                  # Imágenes, logos y assets estáticos
└── styles/                  # Estilos globales adicionales
```

## ✏️ Personalizar contenido

- **Datos generales y SEO** → `lib/metadata.ts` (nombre, descripción, URL, redes)
- **Proyectos** → `lib/projects.ts`
- **Artículos del blog** → agrega archivos `.mdx` en `content/blog/`
- **Experiencia y educación** → `components/about/experience.tsx` y `components/about/education.tsx`
- **Habilidades** → `components/about/skills.tsx`
- **Formulario de contacto** → configura `RESEND_API_KEY` en `.env.local` y revisa el destinatario en `app/api/contact/route.ts`

> **Importante:** antes de desplegar, actualiza `siteConfig.url` en `lib/metadata.ts` con tu dominio real para que el Open Graph y el sitemap generen URLs correctas.

## 📧 Contacto

¿Quieres conversar o trabajar juntos? Escríbeme a través del formulario de mi portafolio o por GitHub: [@Santiagx2001](https://github.com/Santiagx2001)

---

Hecho con ❤️ por Santiago Salazar — [santiagosalazar.dev](https://santiagosalazar.dev)