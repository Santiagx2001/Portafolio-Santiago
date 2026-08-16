# Plan: Botón de Descarga de CV

## Contexto

El portafolio necesita facilitar la descarga del CV de Santiago. Actualmente no hay una forma directa de obtenerlo. Se quiere:
1. Agregar un botón especial en el navbar para descargar el CV
2. Cambiar el CTA principal del hero de "Ver proyectos" a "Descargar CV"

El archivo del CV ya está en `frontend/public/` (nombre TBD).

## Objetivo

Crear una experiencia de descarga de CV que sea:
- Visible pero no intrusiva
- Coherente con el diseño del sitio
- Funcional en desktop y móvil
- Con feedback claro al usuario

## Especificaciones técnicas

### 1. Botón en el Navbar

**Ubicación:**
- Al lado derecho del navbar, antes del toggle de tema
- O como último item de navegación (después de "Sobre mí")

**Estilo visual:**
- Debe destacarse del resto de items del nav (es "especial")
- Opciones:
  - **Opción A:** Botón con fondo accent (rojo) + texto blanco
  - **Opción B:** Botón con borde accent + texto accent
  - **Opción C:** Icono de descarga + texto "CV"
  
**Recomendación: Opción A** (más visible, coherente con CTAs primarios)

**Especificaciones:**
- Texto: "CV" o "Descargar CV" (corto para móvil)
- Icono: `Download` de lucide-react (opcional, solo en desktop)
- Fondo: `bg-accent` (rojo #e71b1f)
- Texto: `text-white`
- Padding: `px-3 py-1.5` (compacto para navbar)
- Border radius: `rounded-lg` o `rounded-full`
- Font size: `text-sm` (igual al resto del nav)
- Hover: `bg-accent/90` + transición suave
- En móvil: solo icono o texto muy corto ("CV")

**Comportamiento:**
- Al hacer clic: descarga el archivo PDF
- Atributo `download` en el link
- No abre nueva pestaña (es descarga directa)
- Feedback visual: cambio de color al hover/active

### 2. CTA del Hero

**Cambio actual:**
```tsx
// Antes
<Link href="/projects">Ver proyectos</Link>

// Después
<a href="/cv.pdf" download>Santiago Salazar - CV</a>
```

**Estilo:**
- Mantiene el estilo de botón primario actual (bg-accent, text-white)
- Texto: "Descargar CV" o "Descargar mi CV"
- Icono: `Download` de lucide-react al lado del texto
- Mismo tamaño y estilo que el botón actual

**Secundario:**
- El botón secundario del hero ("Contacto") se mantiene igual
- Opcional: agregar un tercer botón "Ver proyectos" como secundario

### 3. Archivo del CV

**Ubicación:**
- `frontend/public/HV_portafolio.pdf`
- Accesible en: `/HV_portafolio.pdf`

**Nombre del archivo descargado:**
- Usar atributo `download="Santiago_Salazar_CV.pdf"` para nombre limpio

## Archivos a crear/modificar

### Modificar
1. `frontend/components/layout/nav.tsx` — agregar botón de descarga
2. `frontend/components/hero/hero-ctas.tsx` — cambiar CTA principal
3. `frontend/app/globals.css` — NO necesita cambios

### Verificar
- Confirmar nombre exacto del archivo CV en `frontend/public/`

## Criterios de aceptación

1. **Navbar:**
   - Botón de CV visible en todas las páginas
   - Estilo distintivo (fondo rojo o borde rojo)
   - Funciona en desktop y móvil
   - En móvil: texto corto o solo icono
   - Descarga el PDF al hacer clic

2. **Hero:**
   - CTA principal dice "Descargar CV" (o similar)
   - Tiene icono de descarga
   - Mantiene estilo de botón primario
   - Descarga el PDF al hacer clic
   - Botón secundario ("Contacto") se mantiene

3. **UX:**
   - No abre nueva pestaña (es descarga directa)
   - Nombre del archivo descargado es limpio
   - Feedback visual al hover/click
   - Responsive: se ve bien en todos los tamaños

4. **Performance:**
   - No afecta carga de la página
   - PDF se carga solo al hacer clic (no preload)

## Notas

- El botón del navbar debe ser compacto para no romper el layout en móvil
- Considerar usar `hidden sm:inline-flex` para ocultar texto en móvil y mostrar solo icono
- El CTA del hero puede tener texto completo siempre (hay más espacio)
- Si el archivo CV no existe aún, usar placeholder o crear estructura para agregarlo después
- Opcional: agregar analytics/evento cuando se descargue el CV

## Próximos pasos

1. Confirmar nombre exacto del archivo CV en `public/`
2. Implementar botón en navbar
3. Actualizar CTA del hero
4. Testear descarga en desktop y móvil
5. Ajustes de estilo si son necesarios
