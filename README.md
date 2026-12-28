# Bhanu Prakash Ponugupati | Portfolio

[Visit the live portfolio](https://bhanu2711-portfolio.vercel.app/)

A responsive personal portfolio showcasing my experience, technical skills, education, certifications, and practical software and AI projects. The current **Paper Studio** design brings a warm cream dotted-paper background, hand-drawn window-inspired cards, terminal-style project illustrations, and original interactive robot mascots.

## Current features

- Responsive single-page layout with accessible section navigation.
- Original cursor-reactive mascots; the project mascot moves between cards as visitors hover or navigate by keyboard.
- Touch and scroll-aware project mascot on mobile-sized screens.
- Latest project spotlight: Job Application Tracker v1.0.0, with a clearly labelled fictional terminal illustration.
- Clickable GitHub project cards for published projects.
- Current downloadable resume and three verified certificate links.
- Reduced-motion support for animations.

## Projects

| Project | Focus |
| --- | --- |
| FireGuard | Python and machine-learning fire detection using CNNs |
| Message Encode Decode | Python, Tkinter, and AES-256 message encoding and decoding |
| [Local Mail Brief](https://github.com/Bhanu2711/local-mail-brief) | Local AI, read-only Gmail summarization and prioritization |
| [Job Application Tracker](https://github.com/Bhanu2711/job-application-tracker) | Local Windows web app for pairing resumes with job descriptions through Claude and Google Drive |

The portfolio links to the published repositories when available. It does not invent repository links for projects without one.

## Technology stack

- React and TypeScript for modular components and typed content
- Vite for development and production builds
- Framer Motion for shared-layout mascot transitions and section reveals
- Lucide React for interface icons
- Plain CSS and original inline SVG artwork for the Paper Studio theme

## Development

Install dependencies using the committed lockfile, then run the local server:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. The development server binds to localhost.

## Build and verify

```bash
npm run lint
npm run build
npm run preview
```

Vite generates the static production site in `dist/`. The portfolio is deployed to Vercel from the GitHub `main` branch. Verify the build and preview locally before publishing changes.

## Project structure

- `src/App.tsx`: single-page layout and latest-project illustration
- `src/data/portfolio.ts`: profile, projects, skills, experience, education, certificates, and contact links
- `src/components/ProjectShowcase.tsx`: project cards, clickable repository links, and desktop/mobile mascot behavior
- `src/components/SketchBot.tsx`: original SVG mascot and pointer/touch reactions
- `src/components/FloatingNav.tsx`: navigation and resume download
- `src/styles.css`: responsive layout, cream-paper palette, window-inspired cards, and animation styles
- `public/assets/resume/`: current resume PDF
- `public/assets/certificates/`: certificate PDFs and image

Update project details in `src/data/portfolio.ts` and keep asset paths aligned with the corresponding current files. Generated builds and temporary outputs are intentionally excluded from version control; the current source and public assets are the source of truth.

## Release notes

See [CHANGELOG.md](CHANGELOG.md) for the current redesign and repository cleanup.
