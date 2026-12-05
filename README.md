# Suruthi S - Portfolio

A frontend-only developer portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. There is no backend, database, or authentication.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)

## Folder Structure

```text
suruthi-portfolio/
├── public/
│   ├── images/              # Exported Figma images go here (optional)
│   └── resume.pdf           # Served by the Download Resume buttons
├── src/
│   ├── components/          # Reusable UI: Navbar, Footer, Button, Reveal, SectionHeading
│   ├── data/
│   │   └── portfolio.ts     # All content (edit this file to update the site)
│   ├── hooks/
│   │   └── useActiveSection.ts
│   ├── sections/            # One file per page section
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Setup

Requires Node.js 18 or newer.

```bash
# 1. Go into the project folder
cd suruthi-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server (http://localhost:5173)
npm run dev

# 4. Type-check and build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

No environment variables are required.

## Updating Content

All text, links, skills, projects, and education live in `src/data/portfolio.ts`.

- **Add a GitHub repo or live demo link:** set `repoUrl` or `liveUrl` on a project. The buttons appear only when these are set.
- **Replace the resume:** overwrite `public/resume.pdf`.

## Deployment (Netlify or Vercel)

Both platforms detect Vite automatically.

**Netlify**
1. Push the project to GitHub.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Set the build command to `npm run build` and the publish directory to `dist`.
4. Deploy.

**Vercel**
1. Push the project to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite. Keep the defaults (`npm run build`, output `dist`).
4. Deploy.

## Accessibility and Performance Notes

- Skip-to-content link, semantic landmarks, and ARIA labels on icon-only buttons.
- Keyboard-accessible mobile menu (closes on Escape) and project filter tabs.
- Animations respect the OS "reduce motion" setting.
