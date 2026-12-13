# CLAUDE.md

Medport® product site for Esteline LLC (Yerevan). Vite + React 18 + TypeScript, three.js via
@react-three/fiber, GSAP + ScrollTrigger, one global CSS file. Static build, no backend.

## Commands

- `npm run dev`: dev server
- `npm run build`: `tsc --noEmit` + `vite build` → `dist/`
- `npm run typecheck`: types only
- `npm run shots`: Playwright screenshots of every section at 360×740, 390×844, 430×932, 768×1024, 844×390 and 1440×900 into `screenshots/`, plus overflow and tap-target checks (needs a build first)
- `npm run og`: renders `public/og-image.jpg` from the hero (needs a build first)

After visual changes, run `npm run build && npm run shots` and look at the screenshots.

## Where things live

- **All copy**: `src/content.ts` (`site` = language-independent facts, `dictionaries.en|hy|ru` = copy). Product facts come from the manufacturer catalogue `../Masport.pdf`. Never hard-code user-facing text in components. `index.html` meta tags are filled from it by the plugin in `vite.config.ts` (`{{title}}`, `{{description}}`, …).
- **Keyframes**: `src/three/keyframes.ts` is the only place for poses (desktop and compact sets, product row, carousel, open-box params).
- **Pose logic**: `src/three/pose.ts` `poseScene()` is a pure function used by both the render loop (`Scene.tsx` Rig) and the fitter (`fit.ts`). Keep it that way so the fit matches what renders.
- **Shared state**: `src/three/state.ts` has no three.js imports, because the HTML UI (ProductViewer) writes to it before the 3D chunk loads. `viewer` (selected/open) is owned by the UI; `motion.ts` animates the 3D toward it.
- **Breakpoints**: `src/lib/layout.ts` `MQ` and the matching media queries in `src/styles/global.css`. Change both together.
- **Textures**: `public/textures/<150|300|500>_<front|top|bottom|right|left|inside|label>.jpg`, plus `esteline-logo-mask.png` (CSS mask logo and generated favicon).
- **Languages**: locale comes from the URL (`/`, `/hy/`, `/ru/`), see `detectLocale()` in `content.ts`. Switching reloads the page. The build plugin in `vite.config.ts` writes `dist/hy/index.html` and `dist/ru/index.html` with translated meta tags and hreflang links.
- **Pages**: home (`App.tsx`, the 3D product story) plus sub-pages `about/`, `medical/`, `contact/` (`src/pages/`, listed in `SUBPAGES` in `content.ts`). Sub-pages share `PageShell` (glass molecules, header, footer, gate). The build plugin writes `<lang>/<page>/index.html` with each page's meta (`about.meta`, `info.meta`, `contact.meta`). Adding a page: add it to `SUBPAGES`, give it a `meta`, add it to the `metas` map in `vite.config.ts` and to `PAGES` in `main.tsx`.
- **Medical information** is the physicians' clinical guide "Medport® Aesthetic medicine" (`../Medport_Aesthetic_Medicine_EN|HY|RU.pdf`). Its copy lives in `src/guide.ts` (not `content.ts`); `src/sections/Info.tsx` (`MedicalTabs`) shows one tab at a time, and one treatment area at a time. The URL hash picks the view (`medical/#dosing`, `medical/#area-05`). Injection maps are `public/guide/<01–17|muscles>.jpg`, cropped from the PDF without its captions (captions are HTML text); the PDFs themselves are in `public/guide/` for download. The **contact form** (`src/sections/ContactForm.tsx`) lives on the Contact page.
- Every `main > section` on the home page is a 3D keyframe, in order. Don't add or remove home sections without updating `keyframes.ts`.
- **Background molecules**: `src/three/Molecules3D.tsx` (3D glass, outside the fitted stage, per-layout anchors in screen coordinates). `src/components/Molecules.tsx` is the flat SVG fallback, shown only when WebGL is unavailable. The floor `shadowMaterial` has `depthWrite={false}` so it does not hide them.
- **HCP gate**: `src/components/HcpGate.tsx`, answer stored in localStorage `medport-hcp-confirmed`.
- Reference prototype (visual/motion source of truth): `medport-assets/reference/prototype.html`.

## Conventions

- Units: 1 three.js unit = 40 mm. Box W/H/D and vial radius are in `src/three/constants.ts`.
- Light intensities are the prototype's values ×π (three.js physical light units).
- The canvas uses `frameloop="demand"`: call `requestRender()` (UI) or `invalidate()` (3D) after changing state. The Rig keeps rendering only while something moves.
- The 3D (`three/Scene.tsx`) and GSAP are loaded with dynamic `import()` after first paint. Don't import them statically from `App.tsx` or the sections.
- The canvas is `aria-hidden`; every fact must also be in the HTML.
- Colors are CSS variables on `:root` with dark-mode overrides. Strength colors: soft (`--s150` etc.) for dots/3D, dark (`--s150-dark` etc.) for white text on color. Mirrored in `STRENGTH_COLORS`.
- Phone layout: 3D in the top of the screen, text card `position: sticky` at the bottom. `measureRegion()` reads the tallest card, so the 3D shrinks rather than being covered.
- Use `svh`/`lvh` with a `vh` fallback, never plain `vh` alone. Tap targets ≥ 48px, body text ≥ 16px on phones.
- Respect `prefers-reduced-motion`: no idle float or parallax, scrub without smoothing.

## Open placeholders

- `site.form.endpoint` is empty: the contact form falls back to opening the visitor's mail app. Set a Formspree or Web3Forms endpoint to send directly.
- Armenian (`hy`) and Russian (`ru`) copy needs review by a native medical translator.
- The "Report a side effect" button was removed on request; add it back in `Contact` (`src/sections/Sections.tsx`) once there is a URL.
