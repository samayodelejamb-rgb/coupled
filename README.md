# Coupled

Marketing site for **Coupled**, AI-assisted PCB design (place & route a KiCad design,
start from scratch with AI, or route only). Vite + React 19 + React Router + Tailwind 4,
with a scroll-choreographed 3D board built in Three.js.

## How to run

Requires Node 20 or newer.

```bash
npm install
npm run dev        # open http://localhost:3000
```

| Command                 | What it does                                  |
| ----------------------- | --------------------------------------------- |
| `npm run dev`           | Dev server on port 3000 (also on your LAN)    |
| `npm run build`         | Production build into `dist/`                 |
| `npm run preview`       | Serve the production build locally            |
| `npm run lint`          | Type-check with `tsc`                         |
| `npm test`              | Unit tests (build modes, scroll stage, presets) |
| `npm run convert-board` | Rebuild `public/models/board.*` from `scripts/all.wrl` |

Bun also works: `bun install && bun run dev`.

## Structure

```
src/
  App.tsx, main.tsx          routes (/, /auth, /sign-in, /sign-up)
  layout/                    AppLayout (theme, dialog, projects) + context hook
  pages/                     HomePage, AuthPage
  components/                Navbar, Footer, HowItWorksSection, StartDialog,
                             PcbScrollStage (pinned scroll section), PcbSceneCanvas (WebGL)
  hooks/useTheme.ts          persisted theme, no flash on load
  three/                     buildBoardModel (loads public/models), footprints
  utils/                     buildModes, projects, scrollStage, pcbLayout (+ tests)
public/models/               board.json + board.bin (generated from the KiCad VRML)
scripts/convert-board.mjs    VRML -> compact binary converter (needs scripts/all.wrl)
```

## Notes

- Sign-in/up and "Start building" are front-end previews; nothing is sent anywhere.
- The 3D scene always shows the converted board; the reference-board picker only changes labels.
- `public/_redirects` makes deep links like `/auth` work on Netlify. Other hosts need an
  equivalent "serve index.html for unknown paths" rule.
- Set absolute URLs for `og:image` / `twitter:image` in `index.html` once you have a domain.
