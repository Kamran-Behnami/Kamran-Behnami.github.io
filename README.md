# Kamran Behnami — Portfolio

A fast, accessible personal portfolio built with **Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion**, statically exported and deployed to **GitHub Pages**.

> Design-minded front-end developer & web designer based in Shiraz, Iran.

## ✨ Features

- ⚡ Static export (`output: "export"`) — pure HTML/CSS/JS, hosts anywhere
- 🎨 Dark-navy / blue-cyan theme matching the GitHub profile aesthetic
- 🧩 Section components: Hero, About, Tech & Tools, Selected Work, Contact
- 🪄 Scroll-reveal animations, typing hero, scroll-progress bar (Framer Motion)
- ♿ Accessible: focus rings, reduced-motion support, semantic landmarks
- 📱 Fully responsive with a mobile menu
- 📝 All content lives in one file: [`src/data/site.ts`](src/data/site.ts)

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:3000
npm run build    # static export to ./out
npm run serve    # preview the exported ./out locally
```

## ✏️ Editing your content

Everything you'll want to change is in **[`src/data/site.ts`](src/data/site.ts)**:

| What | Where |
|------|-------|
| Name, roles, location, email, intro | `site` |
| Highlight bullets | `site.highlights` |
| Typing lines under the hero | `site.typing` |
| "What I Bring" cards | `strengths` |
| Tech stack | `skillGroups` |
| Projects | `projects` *(currently placeholders — replace these)* |
| Social links | `socials` *(`enabled: false` hides a link)* |

**Add a project screenshot:** drop an image in `public/projects/`, then set
`image: "/projects/your-file.png"` on that project.

## 🌐 Deploying to GitHub Pages

A workflow is included at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
It builds the static export and publishes it automatically. The base path is
auto-detected, so it works for **both** site types:

### Option A — User site (recommended): `https://kamran-behnami.github.io`

1. Create a repo named exactly **`Kamran-Behnami.github.io`**.
2. Push this project to its `main` branch.
3. In **Settings → Pages → Build and deployment**, set **Source: GitHub Actions**.
4. Push to `main` — the site deploys to `https://kamran-behnami.github.io`.

### Option B — Project site: `https://kamran-behnami.github.io/<repo>`

Same steps, but with any repo name (e.g. `portfolio`). The workflow detects the
repo isn't a `*.github.io` site and sets the base path to `/<repo>` automatically.

> **Local note:** `npm run dev` and `npm run build` use no base path by default.
> To preview a project-site build locally, run
> `NEXT_PUBLIC_BASE_PATH=/your-repo npm run build` (Bash) or
> `$env:NEXT_PUBLIC_BASE_PATH="/your-repo"; npm run build` (PowerShell).

## 🧱 Tech stack

| | |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | react-icons |
| Hosting | GitHub Pages (static export) |

## 📂 Structure

```
src/
├── app/
│   ├── layout.tsx      # fonts, metadata, <html>/<body>
│   ├── page.tsx        # assembles all sections
│   └── globals.css     # Tailwind + base styles
├── components/         # Navbar, Hero, About, Skills, Projects, Contact, Footer …
└── data/site.ts        # ← all editable content
```

## 📄 License

MIT — feel free to use this as a starting point.
