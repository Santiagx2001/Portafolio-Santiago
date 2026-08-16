# Red Accent Design — #e71b1f Subtle Color Layer

**Date:** 2026-08-14
**Status:** Approved by user (visual mockup, Option B · Equilibrio sutil)

## Context

The portfolio frontend (rbp-portfolio template) is currently strictly monochromatic:
black/white with opacity variations. The hero image (`yo-animado.png`) has a
distinctive reddish tone (`#e71b1f`). The user wants that red to appear in a few
places as **subtle accents** so the image and the page feel coherent, while the
monochrome base remains dominant.

The current `--ring` token is the only existing accent color:
- light: `#0066ff` (blue)
- dark: `#3b82f6` (blue)

## Decision

**Option B · Equilibrio sutil** (selected by user in visual mockup).

The red appears in exactly 5 accent points. **No structural changes** — same
sections, same components, same layout, same proportions. This is a color-only
layer on top of the existing page.

## Scope

### In scope
- Add `--accent` color token (`#e71b1f`) with light/dark variants.
- Replace the blue `--ring` with the red accent (focus rings).
- Apply red to 5 accent points (below).
- Update `site.webmanifest` theme color if applicable (optional, no-op).

### Out of scope (explicit)
- No layout/structural changes: no section moves, no component redesigns, no
  navigation changes, no new components.
- No other new colors. Only `#e71b1f`.
- Hero image untouched (already has the reddish tone).
- Secondary/ghost buttons stay monochrome.
- No text-over-light red usage: red is only used as solid background + white
  text, or as small dot/icon/underline accents (contrast-safe).

## The 5 Accent Points

1. **Primary CTA** — solid red background (`#e71b1f`) + white text for:
   - "Ver proyectos" button in hero (`hero-ctas.tsx`)
   - "Escríbeme" / "Enviar" buttons in contact (`contact-card-ctas.tsx`,
     `contact-form.tsx`)
2. **First project icon** — the icon tile of the highlighted/first project gets
   red background (`projects.tsx`).
3. **Tech tags dot** — a small red dot at the start of the language tag for the
   highlighted project (`projects.tsx`).
4. **Focus ring** — inputs and focusable links use red ring/border instead of
   the current blue (`globals.css` `--ring` token + `focus-ring` utility usage).
5. **Active nav underline** — the current section link in the nav gets a red
   underline (`nav.tsx`).

## Tokens

Add to `frontend/app/globals.css`:

```css
:root {
  --accent: #e71b1f;
  --ring: #e71b1f; /* replaces #0066ff */
}

.dark {
  --accent: #e71b1f;
  --ring: #e71b1f; /* replaces #3b82f6 */
}
```

Register in `@theme inline`:

```css
--color-accent: var(--accent);
```

The same red works in both modes (it is already a saturated mid-tone readable
on both `#ffffff` and `#0a0a0a` backgrounds when used as a solid fill with
white text, or as a small dot/underline).

## Implementation Notes

- Follow the existing `focus-ring` utility pattern; the ring color comes from
  `--ring`, so swapping the token changes all focus rings at once.
- Primary CTA buttons currently use `bg-background ... text-foreground` ghost
  styling; convert only the primary one to `bg-accent text-white` — secondary
  buttons stay as-is.
- Project cards render a small icon tile (`inline-flex h-8 w-8 ... border`);
  add the accent only to the first project's icon and tag dot, matching the
  mockup (highlighted project).
- Nav active link currently uses `text-foreground/60 hover:text-foreground`;
  add the red underline marker only for the active section.
- Dark mode: the red is used identically; no separate dark variant needed.

## Files to Touch

- `frontend/app/globals.css` — accent token + ring swap
- `frontend/components/hero/hero-ctas.tsx` — primary CTA accent
- `frontend/components/contact/contact-card-ctas.tsx` — primary CTA accent
- `frontend/components/contact/contact-form.tsx` — submit button accent
- `frontend/components/projects/projects.tsx` — first project icon + tag dot
- `frontend/components/layout/nav.tsx` — active link red underline

## Verification

- `npm run build` in `frontend/` passes (typecheck + build).
- Manual visual check in light and dark mode: accents visible, base stays
  monochrome, focus rings are red.
- No structural diff: `git diff --stat` shows only class/token changes in the
  listed files.