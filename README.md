# Harish Sivakumar — Personal Portfolio

Personal portfolio website built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Customizing Content & Assets

All profile details, experience bullets, skills, projects, and links are centralized in `src/data/portfolio.ts`:

- **Contact links**: Update `PROFILE.links.email` and `PROFILE.links.linkedin` with your exact contact email and LinkedIn profile URL.
- **Portrait photograph**: Add your photo at `public/images/harish-portrait.jpg` and set `PROFILE.hasPortrait: true` in `src/data/portfolio.ts`.
- **Project screenshots & demos**: Add `screenshotPath` (under `public/images/`) and `liveDemoUrl` fields to any entry in `FEATURED_PROJECTS`.

## Verification

```bash
npm run lint
npm run build
```
