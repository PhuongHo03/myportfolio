<div align="center">

# Phineas Ho — AI Developer Portfolio

**A responsive portfolio focused on production-oriented RAG, Speech AI, and Computer Vision projects.**

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-222?style=for-the-badge&logo=github)

[Run locally](#run-locally) · [Customize](#customize) · [Deploy free](#deploy-free-with-github-pages) · [Repository map](#repository-map)

</div>

## Overview

The site presents Phineas Ho's experience, selected AI/ML projects, technical toolkit, university experiments, certificates, resume, and contact links. Content is based on the supplied resume and public project sources.

| Area | Implementation |
|---|---|
| UI | Responsive React single-page portfolio |
| Content | Centralized in one data file |
| Theme | Dark/light mode persisted in local storage |
| Motion | Intersection-based reveal with reduced-motion support |
| Hosting | GitHub Pages workflow included |

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Validate the production build with:

```bash
npm run lint
npm run build
npm run preview
```

## Customize

Most personal content lives in:

```text
src/features/portfolio/data/portfolioData.js
```

Update that file to change the profile, metrics, focus areas, projects, skills, links, and university experiments. Replace `public/documents/Phineas-Ho-Resume.pdf` when the resume changes. Project screenshots belong under `public/images/projects/<project-name>/`.

Global colors and visual tokens are at the top of `src/shared/styles/global.css`.

## Deploy free with GitHub Pages

The repository includes `.github/workflows/deploy.yml`.

1. Create a new GitHub repository, for example `portfolio`.
2. Push this project to the `main` branch.
3. Open the repository on GitHub.
4. Go to **Settings → Pages**.
5. Under **Build and deployment → Source**, choose **GitHub Actions**.
6. Open the **Actions** tab and wait for `Deploy portfolio to GitHub Pages` to finish.
7. GitHub will show the public URL, usually `https://<username>.github.io/<repository>/`.

Push future edits to `main`; the workflow will rebuild and redeploy automatically.

### First push commands

```bash
git init
git add .
git commit -m "feat: build AI developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY` before running the last two commands.

## Repository map

```text
src/
├── features/portfolio/
│   ├── components/      Portfolio-only sections
│   ├── data/            Editable profile and project content
│   ├── hooks/           Theme, menu, and reveal orchestration
│   └── screens/         Page composition
├── shared/
│   ├── components/      Shared icon component
│   ├── layouts/         Header and footer
│   └── styles/          Global design system and responsive CSS
└── main.jsx             React entrypoint
```

## Notes on accuracy

- Professional experience and technical skills are sourced from the supplied resume.
- Project summaries are based on public repository README files and the shared Google Drive folder names.
- The contact interaction uses `mailto:` and does not submit data to a backend.
- Google Fonts are loaded over the internet; system fonts remain as a fallback.
