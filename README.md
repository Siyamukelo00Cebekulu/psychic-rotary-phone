# Siyamukelo Cebekulu — Developer Portfolio

A responsive personal portfolio for Siyamukelo Cebekulu, a junior software developer focused on practical applications, dependable APIs, SQL, and maintainable code. 

The site presents selected projects, professional experience, technical skills, a blog-style writing section, and contact details in a clean editorial design. It supports mobile navigation, reduced-motion preferences, light and dark system themes, and reveal animations.

## Live sections

- **Projects** — selected portfolio work and technical focus areas
- **Experience** — professional roles and responsibilities
- **Toolkit** — languages, frameworks, tools, and practices
- **Blog** — concise engineering and professional development notes
- **About** — background and interests
- **Contact** — email, GitHub, and LinkedIn links

## Tech stack

- React 19
- TypeScript
- Vite
- Lucide React
- CSS with responsive layouts and system-theme support

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal, usually `http://localhost:5173`.

## Available scripts

```bash
npm run dev      # Start the local development server
npm run build    # Type-check and create the production build
npm run preview  # Preview the built site locally
```

## Project structure

```text
src/
  App.tsx                 # Page composition and primary navigation
  main.tsx                # React entry point
  styles.css              # Shared styles and responsive themes
  components/
    AboutSection.tsx
    BlogSection.tsx
    ExperienceSection.tsx
    ProjectsSection.tsx
```

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. It:

1. Installs dependencies with `npm ci`
2. Builds the site with `npm run build`
3. Uploads `dist`
4. Deploys the artifact to GitHub Pages

The workflow runs automatically after pushes to `main` and can also be started manually.

In the GitHub repository settings, open **Pages > Build and deployment > Source** and select **GitHub Actions**.

## Content updates

- Projects: `src/components/ProjectsSection.tsx`
- Experience: `src/components/ExperienceSection.tsx`
- Blog: `src/components/BlogSection.tsx`
- About: `src/components/AboutSection.tsx`
- Social links and navigation: `src/App.tsx`
- Visual styles: `src/styles.css`

## Author

**Siyamukelo Cebekulu**

- GitHub: [Siyamukelo00Cebekulu](https://github.com/Siyamukelo00Cebekulu)
- LinkedIn: [Siyamukelo Cebekulu](https://linkedin.com/in/siyamukelo-cebekulu-939199221)
