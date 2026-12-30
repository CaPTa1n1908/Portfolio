# Chau Phi Truong portfolio

React, TypeScript, Vite and plain CSS. No animation library.

    npm install
    npm run dev      # development
    npm run build    # type-check and build to dist/

## Where to edit

- `src/i18n/en.ts` and `src/i18n/vi.ts`: all text, in English and Vietnamese
- `src/data/`: project facts, skills, logos and links
- `src/styles/tokens.css`: colours for both themes
- `src/motion/`: reusable animation modules
- `public/images/`: portrait and project screenshots (add `screenshot` to a project in `src/data/projects.ts`)
- `public/Chau-Phi-Truong-CV.pdf`: the downloadable CV (also replace the previews `public/images/cv-page-1.png` and `cv-page-2.png`)

## Deploy

On Vercel or Netlify, use build command `npm run build` and output folder `dist`.
