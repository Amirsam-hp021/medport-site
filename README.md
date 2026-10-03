# Medport® website

Scroll-driven 3D product site for Medport® (botulinum toxin type A) by Esteline LLC, Yerevan.
Vite + React + TypeScript, three.js via @react-three/fiber, GSAP ScrollTrigger. Static output, no backend.

## Install and run

Requires Node 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + static site in ./dist
npm run preview    # serve ./dist locally
```

Deploy by uploading `dist/` to any static host (Netlify, Vercel, S3, nginx…). No server config needed:
it is a single page with anchor links.

### Screenshots and social image

Both scripts use Playwright. Install its browser once with `npx playwright install chromium`.

```bash
npm run build && npm run shots   # ./screenshots/<size>/*.png at 360×740 … 1440×900, plus overflow / tap-target checks
npm run build && npm run og      # renders the hero into public/og-image.jpg; run `npm run build` again afterwards
```

Until `npm run og` has been run, the build uses the box front (`textures/500_front.jpg`) as the Open Graph image.

## Where to edit text

All copy, the address, phone and email are in **`src/content.ts`**.

- `site` holds facts shared by every language (address, phone, email, the public site URL).
- `dictionaries.en` holds the English copy. To add Armenian or Russian, copy `en` to `hy` / `ru`,
  translate it and add it to `dictionaries`. TypeScript reports any missing key.
- The page title, meta description and Open Graph tags are filled from `content.ts` at build time.
- Set `site.url` to the live URL (e.g. `https://medport.am`) so Open Graph links are absolute.

## How to swap textures

Textures are in `public/textures`, named `<strength>_<face>.jpg` for strengths 150, 300 and 500:

| face     | where it goes                                          |
| -------- | ------------------------------------------------------ |
| `front`  | front and back of the box                              |
| `top`    | top panel (shown in "Storage and handling")            |
| `bottom` | bottom panel                                           |
| `right`  | the opening end flap (vertical "MEDPORT k")            |
| `left`   | the closed end                                         |
| `inside` | the inside of the box and flap (repeatable pattern)    |
| `label`  | the vial label, wrapped 4.5 rad around the vial        |

Replace a file with a new one of the same name and proportions. `esteline-logo-mask.png` is the logo
as an alpha mask; it is used for the header logo (CSS mask, so it can be navy or white) and for the
generated favicon.

## How it works

```
src/
  content.ts            all text (i18n-ready)
  App.tsx               page shell; lazy-loads the 3D after first paint
  sections/             Hero, story sections, ProductViewer (HTML + controls)
  components/           Header (with accessible phone menu), icons, spec list, static fallback
  fx/scrollFx.ts        navy background for the company section, phone card fades
  lib/                  layout breakpoints, device profile, GSAP setup, tiny store
  three/
    Scene.tsx           canvas, lights, environment, render-on-demand loop
    Box.tsx, Vial.tsx   the 3D models
    keyframes.ts        every keyframe and the product viewer layout
    pose.ts             turns the animation state into object positions
    fit.ts              scales the scene so every keyframe fits the free screen area
    motion.ts           ScrollTriggers and product viewer animations
    state.ts            shared animation state (no three.js, usable from the UI)
```

- **Scroll choreography**: each section has one scrubbed ScrollTrigger (start `top bottom`, end `top 20%`)
  that tweens one shared state object from the previous section's keyframe to its own. Desktop and
  compact (phone/landscape) layouts have separate keyframe sets in `src/three/keyframes.ts`.
- **Fitting**: on every resize, `fit.ts` poses the scene in every keyframe (and every product opened),
  projects the real vertices and scales/positions the stage so all of it fits the area not covered by
  text, with a margin. Change keyframes freely; nothing will be clipped.
- **Layouts**: desktop (text left, 3D right), phone (3D top, text card pinned to the bottom) and phone
  landscape (text left, 3D right). Breakpoints are in `src/lib/layout.ts` and repeated in `global.css`.
- **Performance**: the canvas renders only when something moves; DPR is capped at 1.5 on phones and 2
  on desktop; phones use 1024px shadows and fewer segments; weak devices get glass without transmission;
  without WebGL a static image of the box is shown.
