# Akheel Shaik: Cinematic Developer Portfolio

React + Vite + Tailwind CSS + Framer Motion, with a Three.js hero, GSAP intro and Lucide icons.

## Requirements
Node.js 18 or newer.

## Install and run
```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build
```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

## Deploy

### GitHub Pages (https://akheelshaik70.github.io/Portfolio_/)
1. Push this folder to https://github.com/AkheelShaik70/Portfolio (branch `main`):
   ```bash
   git init
   git add .
   git commit -m "Cinematic portfolio"
   git branch -M main
   git remote add origin https://github.com/AkheelShaik70/Portfolio.git
   git push -u origin main
   ```
2. On GitHub: Settings > Pages > Source: **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push to `main`.

### Vercel
Import the repository on vercel.com. Framework preset: Vite. Build command `npm run build`, output directory `dist`.

## Edit your content
All content lives in `src/data/`: `profile.js`, `skills.js`, `projects.js`, `education.js`, `journey.js`, `architecture.js`.

- Profile photo: replace `src/assets/profile.jpg` (square works best).
- Resume: replace `public/Akheel_Shaik_Resume.pdf`.
- Social preview image: replace `public/og-image.png` (1200x630).
- The contact form opens the visitor's email app with the message filled in (no backend needed). To receive messages directly, connect a form service such as Formspree in `src/sections/Contact.jsx`.
- The AI assistant panel is marked "In development". Update `src/components/AIStatusPanel.jsx` once the Groq integration is tested and complete.

## Structure
```
src/
  assets/  components/  sections/  layouts/  data/  hooks/  styles/
  App.jsx  main.jsx
```
