# Niyati Balkrishna Nair — Developer Portfolio

A premium, animated developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS** — styling & responsive design
- **Framer Motion** — animations & scroll effects
- **Lucide React** — icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/     # UI sections (Hero, About, Skills, etc.)
├── context/        # Theme (dark/light mode) provider
├── data/           # Portfolio content from resume
└── hooks/          # Scroll spy & navigation utilities
public/
├── profile.png     # Profile image
└── resume.pdf      # Downloadable resume
```

## Features

- Animated loading screen
- Dark / light mode toggle
- Typewriter hero effect
- Scroll-triggered animations
- Interactive skills grid
- Experience timeline
- Project cards with hover reveals
- Contact form with validation
- Fully responsive design
- SEO meta tags

## Customization

Edit `src/data/portfolioData.js` to update content, projects, skills, and contact info.

Replace `public/profile.png` and `public/resume.pdf` with updated assets.

Update project `demoUrl` and `githubUrl` in `portfolioData.js` when links are available.
