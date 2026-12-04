Lena Semmler — Digital Portfolio

I made this site for my Interactive Media Project module. It brings together my design work, photography, experience and CV.

Live site · Photography Journal

Under Projects, you can watch the Cheetah advert and read about what I worked on. The Photography Journal has my Aesthetic Shot, Passion Shot and Headshot in one place. You can click each photo to see the larger edit and read about the settings I used.

I built the site with React, TypeScript, Vite and CSS. I used React Router to link the pages, Lucide for the camera settings icons and GoatCounter to see whether people visit the site.

Run it locally

With Node.js 22 installed, run these from the project folder:

npm ci
npm run dev

Open the link printed in the terminal. To check the version that will go online, run:

npm run build
npm run preview

The build checks the TypeScript code and puts the finished site in dist/.

Update the live site

When I’m happy with my changes, I commit them and push to main. GitHub Actions installs the dependencies, runs the build and publishes the contents of dist/ to GitHub Pages if the build passes. I check the Actions tab to make sure it went through.

The workflow is in .github/workflows/deploy.yml.

Where things are

• src/App.tsx contains the routes and the shared navigation and footer.
• src/pages/ contains the page content, including the Photography Journal.
• src/components/ holds the pieces I reuse, such as the mobile menu, photo viewer and camera settings panel.
• src/App.css and src/index.css contain the styles.
• public/ holds files the site links to directly, including the photos and my CV.