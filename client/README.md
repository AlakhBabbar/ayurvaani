# Ayurvaani web app

The screens for patients (start at `/`) and doctors (start at `/doctor`).
React, Vite, TypeScript and Tailwind CSS. The design rules are in `DESIGN.md`.

## Run

```
npm install
npm run dev
```

Opens on http://localhost:5173. Calls to `/api` are sent to the API server on
http://localhost:4000 (see `vite.config.ts`), so start the server too.

## Other commands

- `npm run build`: type-check and build for production into `dist`
- `npm run lint`: lint the code

## Folders (`src`)

- `pages`: one file per screen, loaded on demand
- `components`: `ui` (shared building blocks), `illustrations`, and one folder per screen area
- `layouts`: the frame around patient screens and around doctor screens
- `hooks`: data hooks (`queries`, `mutations`), voice, language, session
- `services/api`: one function per API endpoint
- `routes`: the router, route guards and `paths.ts` (every address in the app)
- `i18n/en`: the English text of every screen; other languages come from the server
- `types`, `constants`, `utils`, `styles`
