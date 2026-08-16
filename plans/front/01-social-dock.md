# Plan: Isla Flotante de Redes Sociales

## Contexto

El portafolio tiene un navbar flotante en la parte superior con estilo pill (rounded-full). Se quiere replicar ese concepto en la parte inferior de cada página: una "isla" flotante con los iconos de redes sociales que aparezca con animación al hacer scroll hacia abajo.

## Objetivo

Crear un componente `SocialDock` que:
- Flote en la parte inferior-centro de la pantalla (similar al navbar superior)
- Contenga iconos de LinkedIn, GitHub y X (Twitter)
- Aparezca con animación (fade-in + slide-up) cuando el usuario haga scroll
- Desaparezca cuando el usuario vuelva arriba (opcional, pero recomendado)
- Tenga el mismo estilo visual del navbar: pill redondeado, fondo con blur, borde sutil
- Los iconos tengan hover con efecto sutil (escala + color accent)
- Sea visible en todas las páginas (Home, Proyectos, Blog, Sobre mí, posts individuales)

## Especificaciones técnicas

### Estilo visual
- Posición: `fixed bottom-6 left-1/2 -translate-x-1/2`
- Forma: pill redondeado (`rounded-full`)
- Fondo: `bg-background/80` con `backdrop-blur-md`
- Borde: `border border-foreground/8`
- Padding: `p-2` o `p-2.5`
- Gap entre iconos: `gap-1` o `gap-1.5`
- Iconos: 40x40px (`h-10 w-10`), redondeados (`rounded-xl`)
- Color iconos: `text-foreground/70` → hover `text-foreground`
- Hover del icono: `bg-foreground/5` + `scale-110` + transición suave
- Z-index: alto pero menor que el navbar (`z-40`)

### Animación de entrada
- Usar Framer Motion (ya instalado: `motion/react`)
- Initial: `opacity: 0, y: 20`
- Animate: `opacity: 1, y: 0`
- Transition: `duration: 0.4, ease: [0.22, 1, 0.36, 1]`
- Activar cuando el usuario haya scrolleado más de ~300px

### Links
- LinkedIn: `https://www.linkedin.com/in/santiago-salazar-becerra-568561360/`
- GitHub: `https://github.com/Santiagx2001`
- X: TBD (dejar placeholder o buscar el handle)

### Iconos
- Usar `lucide-react` (ya instalado): `Linkedin`, `Github`, `Twitter` (X usa el icono de Twitter en lucide)
- Todos con `strokeWidth={2}`

## Archivos a crear/modificar

### Crear
- `frontend/components/layout/social-dock.tsx` — componente principal

### Modificar
- `frontend/app/layout.tsx` — agregar `<SocialDock />` dentro del body (después de `<Nav />`)
- `frontend/app/globals.css` — NO necesita cambios (usa tokens existentes)

## Criterios de aceptación

1. La isla aparece en todas las páginas (home, projects, about, blog, blog/[slug])
2. Aparece con animación suave al hacer scroll > 300px
3. Los 3 iconos (LinkedIn, GitHub, X) son clickeables y abren en nueva pestaña
4. El estilo coincide con el navbar (pill, blur, borde sutil)
5. Hover en iconos: escala + cambio de color
6. No interfiere con el footer ni con el contenido
7. Responsive: se ve bien en móvil y desktop
8. Respeta `prefers-reduced-motion` (animación instantánea si está activo)

## Notas

- El componente debe ser `"use client"` porque usa scroll listener y Framer Motion
- Usar `useSyncExternalStore` o un hook simple para detectar scroll
- No agregar más redes sociales de las pedidas (LinkedIn, GitHub, X)
- El handle de X se puede dejar como `#` o buscarlo después
