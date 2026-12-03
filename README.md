# Lena Semmler — Digital Portfolio

A portfolio of my work in interaction design, visual communication, and photography. It includes my professional experience, contact details, and four project pages: Cheetah, Aesthetic Shot, Passion Shot, and Headshot.

**Live site:** [lenasmlr.github.io/portfolio-page](https://lenasmlr.github.io/portfolio-page/)

## Features

- Play the Cheetah advert on its project page.
- Enlarge photographs and view their camera settings on the photography pages.
- Open and close the navigation menu on mobile.
- Download my CV as a PDF from the Experience page.

## Tech stack

- **React and TypeScript** for the interface and reusable components
- **Vite** for local development and production builds
- **React Router** for navigation, using hash-based URLs on GitHub Pages
- **CSS** for styling, responsive layouts, and motion
- **Lucide React** for the camera settings icons
- **GitHub Pages** for hosting and **GoatCounter** for visitor analytics

## Run locally

With Node.js and npm installed, run these commands from the project folder:

```sh
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Build and preview

```sh
npm run build
npm run preview
```

The build checks the TypeScript code and generates the production files in `dist/`. The preview server lets you check the built version locally. Open the URL printed in the terminal.

## Publish to GitHub Pages

From the project folder, run:

```sh
npm run deploy
```

This command starts the deployment manually. The `predeploy` script runs the build first, then the deployment script publishes `dist/` to the `gh-pages` branch. The source code lives on `main`.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/App.tsx` | Page routes, shared navigation, and footer |
| `src/pages/` | Main pages and individual project pages |
| `src/components/` | Reusable components, including `MobileNav`, `PhotoViewer`, and `PhotoSpecs` |
| `src/App.css` | Layout, typography, and styles for individual pages and components |
| `src/index.css` | Global styles |
| `src/assets/` | Images and graphics imported by components |
| `public/` | Static files served directly, including project photos |
| `index.html` | HTML entry point and GoatCounter script |
| `package.json` | Project dependencies and commands for development, building, and deployment |
