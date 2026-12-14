# Srinivas Anga — Developer Portfolio

A responsive dark premium portfolio built with React, Vite, and plain CSS.

## Component structure
Each portfolio section is maintained in its own React component:
- `src/components/Header.jsx`
- `src/components/Hero.jsx`
- `src/components/About.jsx`
- `src/components/Skills.jsx`
- `src/components/Services.jsx`
- `src/components/Projects.jsx`
- `src/components/Education.jsx`
- `src/components/Contact.jsx`
- `src/components/Footer.jsx`
- `src/components/SectionHeading.jsx`
- `src/data/portfolioData.js` contains the reusable skills, project links, and education data.

`src/App.jsx` only assembles these components.

## Included
- Responsive navigation and sections: Home, About, Skills, Projects, Education, Contact
- Resume download
- GitHub, LinkedIn, email and phone links
- Dark black / purple / blue visual theme
- No backend required

## Run locally
1. Install Node.js (LTS): https://nodejs.org/
2. Extract this ZIP and open the `srinivas-portfolio` folder in VS Code.
3. Open Terminal in VS Code and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Before publishing
1. In `src/App.jsx`, replace the GitHub profile links in each project with the exact repository URLs.
2. Add real deployed project URLs in each project's `demo` field. Leave it empty if you do not have one yet.
3. Check phone, email, LinkedIn and resume details.
4. The resume is stored at `public/Srinivas_Anga_Resume.pdf`.

## Build
```bash
npm run build
npm run preview
```
The production website is generated in the `dist` folder.

## Deploy to Vercel
1. Create a GitHub repository, for example `srinivas-portfolio`.
2. In this project folder run:

```bash
git init
git add .
git commit -m "Create developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/srinivas-portfolio.git
git push -u origin main
```

3. Sign in to https://vercel.com/ using GitHub.
4. Select **Add New → Project**, then import `srinivas-portfolio`.
5. Vercel should detect Vite. Confirm:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
6. Click **Deploy**. Vercel gives you a public URL.
7. Future pushes to the `main` branch trigger redeployment automatically.

## Deploy to Netlify (alternative)
1. Push the project to GitHub.
2. In Netlify choose **Add new site → Import an existing project**.
3. Select the GitHub repository.
4. Build command: `npm run build`; publish directory: `dist`.
5. Deploy.
