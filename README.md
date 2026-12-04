Lena Semmler — Digital Portfolio
A portfolio of my work in interaction design, visual communication, photography and video production. The Projects page features the Cheetah advert and a Photography Journal that brings together Aesthetic Shot, Passion Shot and Headshot. The site also includes my professional experience, education, CV and contact details.

Live site: Lena Semmler — Digital Portfolio

Photography project: Photography Journal
Features
- Play the Cheetah advert and read about my contribution to the group project.
- Browse three studies in the Photography Journal and open each edited thumbnail to see its larger image.
- Read the camera settings and editing notes for each photograph.
- Open and close the mobile navigation menu and download my CV from the Experience page.
Tech stack
- React and TypeScript for pages and reusable components
- Vite for local development and production builds
- React Router for navigation using hash-based URLs on GitHub Pages
- CSS for responsive layouts, typography and motion
- Lucide React for camera settings icons
- GoatCounter for visitor analytics
Run locally
Install Node.js 22 (the version used in the workflow) and npm, then run these commands from the project folder:
npm ci
npm run dev
Open the local URL printed in your terminal. Saved edits appear in the local preview.
Build and preview
npm run build
npm run preview
The build runs the TypeScript check before Vite generates the site in dist/. The preview command serves those files locally. Open the URL printed in the terminal.
Publish to GitHub Pages
Commit your changes and push them to main. GitHub Actions runs the workflow in [deploy.yml](.github/workflows/deploy.yml):
1. The build job installs dependencies with npm ci and runs npm run build.
2. The workflow uploads dist/ as an artifact, which passes the built files to the deployment job.
3. After the build succeeds, the deployment job publishes the artifact to GitHub Pages.
The repository's Pages source is set to GitHub Actions. Check the Actions tab for the build and deploy status, then verify the update on the live site.
Project structure
Path	Purpose
src/App.tsx	Page routes, shared navigation and footer
src/pages/	Page content, including the Cheetah project and Photography Journal
src/components/	Reusable components including MobileNav, PhotoViewer and PhotoSpecs
src/App.css	Responsive layouts, component styles and motion
src/index.css	Global styles
src/assets/	Images and graphics imported by components
public/	Static files, including photo previews, larger images and the CV
index.html	HTML entry point and GoatCounter script
package.json	Dependencies and local npm commands
.github/workflows/deploy.yml	Automatic build and deployment workflow
