# Portfolio

My personal portfolio site — built with [Next.js 16](https://nextjs.org), [React 19](https://react.dev), and [Tailwind CSS](https://tailwindcss.com), with UI primitives from [Base UI](https://base-ui.com) and [shadcn/ui](https://ui.shadcn.com), and animations powered by [Framer Motion](https://www.framer.com/motion/).

## Sections

- **Hero** — landing intro
- **About** — background and bio
- **Experience** — work history
- **Skills** — tech stack and tools
- **Projects** — featured work
- **Contact** — ways to get in touch

Content for these sections lives in [`src/data`](src/data).

## Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

- `npm run dev` — start the local dev server
- `npm run build` — build a static export to `out/`
- `npm run lint` — run ESLint

## Deployment

This site is configured for static export (`output: "export"`) and deploys automatically to GitHub Pages via the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.
