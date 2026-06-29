# Sanwal Mir — Portfolio

An AI-themed React + Three.js portfolio. The hero background is a live neural network — layered nodes connected by synapses, with signal pulses traveling through it, like activations firing.

## Stack
- React 19 + Vite
- Three.js via `@react-three/fiber`
- Tailwind CSS v4
- Framer Motion (animations)
- lucide-react + react-icons (icons, including real brand-colored tech logos)

## Run locally
```bash
npm install
npm run dev
```
Opens at `http://localhost:5173`.

## Build for production
```bash
npm run build
```
Output goes to `dist/` — upload that folder to any static host (Vercel, Netlify, GitHub Pages, etc.).

## Profile photo
Sanwal's real photo is already wired in at `src/assets/sanwal.jpeg` and used in the hero (`src/components/Hero.jsx`):
```jsx
<ProfilePhoto src={sanwalPhoto} size={280} />
```
To swap it for a different photo later: replace the file at `src/assets/sanwal.jpeg` (keep the same filename) or update the import path in `Hero.jsx`.

## Colored tech icons
Skill and project tags show real brand-colored icons (Python blue, Docker blue, TensorFlow orange, etc.) via `src/components/icons/TechIcon.jsx`. Concepts without an official logo (e.g. "REST APIs", "Cron Jobs") get a theme-tinted icon instead of a missing one. To add more, extend the `TECH_ICON_MAP` in that file.

## LinkedIn
Sanwal's LinkedIn link lives in `src/data/content.js` under `profile.linkedin`. It's used in the nav bar icon and the contact section button.

## Editing content
All text content (summary, services, skills, experience, projects, education) lives in:
```
src/data/content.js
```
Edit that file to update anything — no need to touch components for text changes.

## Structure
```
src/
  assets/
    sanwal.jpeg          -> profile photo
  components/
    icons/
      LinkedInIcon.jsx    -> custom LinkedIn glyph (lucide dropped brand icons)
      TechIcon.jsx         -> colored tech-stack icon map (Python, Docker, etc.)
    NeuralField.jsx        -> the Three.js neural network hero visual
    ProfilePhoto.jsx        -> glowing ring photo frame
    Hero.jsx
    Nav.jsx
    Services.jsx            -> services/offerings grid with icons
    About.jsx
    Skills.jsx               -> skill pills with colored brand icons
    Experience.jsx
    Projects.jsx             -> project tags with colored brand icons
    Education.jsx
    Contact.jsx
    SectionHeading.jsx
  data/
    content.js                -> all editable copy + links
  index.css                    -> design tokens (colors, fonts)
```

## Design tokens
Defined in `src/index.css` under `:root`:
- `--bg` deep space-blue background (`#06080F`)
- `--accent` electric violet (`#7C5CFC`), `--accent-2` cyan (`#39E6E0`) — used together as gradients
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (labels/code)

## Deploying — GitHub Pages (free, already set up)
See **`DEPLOY.md`** for the full step-by-step guide. Short version:
1. Push this repo to GitHub
2. Settings → Pages → Source → **GitHub Actions**
3. Done — it builds and deploys automatically on every push to `main`

A GitHub Actions workflow (`.github/workflows/deploy.yml`) is already included and uses least-privilege permissions. The Vite `base` path auto-adjusts to your repo name at build time — no manual config needed.

### Alternative: Vercel
1. Push this folder to a GitHub repo
2. Import the repo at vercel.com -> it auto-detects Vite -> Deploy
