# Asfina Magi — Personal Portfolio

🔗 **Live Demo:** [portfolio-three-ruddy-7v2d4hnf1v.vercel.app](https://portfolio-three-ruddy-7v2d4hnf1v.vercel.app)

A modern, responsive, single-page personal portfolio built with **React.js (Vite)**, **plain CSS**, **Framer Motion**, and **React Icons**.

## Features

- **Centralized Content (`src/data.js`)**: Update profile info, skills, experience, projects, education, certifications, and achievements in one file.
- **Dark / Light Theme Toggle**: Deep navy dark theme by default with a persistent light/dark mode switch (`localStorage`).
- **Smooth Scroll & Active Section Tracking**: Sticky navigation bar with mobile drawer support and scroll-spy highlights.
- **Subtle Motion**: Scroll-triggered reveal animations via `framer-motion`.
- **Resume Download**: Serves `public/resume.pdf` directly from the Hero "Download Resume" button.
- **Contact Form**: Ready for Formspree (configurable in `src/data.js`) with graceful `mailto:` fallback when using the placeholder ID.

## Project Structure

```text
├── public/
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open the local URL printed in the terminal (by default `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

The production-ready static bundle is output to `dist/`. You can preview it locally with:

```bash
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository.
4. Vercel auto-detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.

Alternatively, deploy directly from the CLI:

```bash
npm i -g vercel
vercel --prod
```

## Deploy to GitHub Pages

1. In `vite.config.js`, set `base: '/<your-repo-name>/'` (omit if deploying to `<username>.github.io`).
2. Run `npm run build` and push `dist/` to the `gh-pages` branch (e.g., via `gh-pages` or GitHub Actions).
3. Enable **Settings → Pages → Deploy from a branch (`gh-pages`)** in your GitHub repository.

## Customization

- **Edit Content**: Modify `src/data.js` (including `contactForm.formspreeEndpoint` to enable live form submissions).
- **Replace Resume**: Overwrite `public/resume.pdf` with your latest exported PDF resume.
