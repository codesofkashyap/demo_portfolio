# KashyapOS Portfolio

A retro-futuristic personal portfolio (just messing around and havin fun), built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- Next.js with the App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Static export-friendly configuration

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the site locally.

## Production Build

```bash
npm run build
npm start
```

The app is configured with `output: 'export'`, so it can be deployed to Vercel, Netlify, or other static hosts. `npm start` serves the generated `out` folder locally after a build. Add the resume PDF at:

```text
public/resume.pdf
```

## Deploying to Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Use the default Next.js settings.
4. Deploy.

No environment variables, backend, API keys, or paid assets are required. Byte, the desktop assistant, is entirely frontend and rule-based.
