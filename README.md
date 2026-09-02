# VutaLead Portfolio

The portfolio and services site for **VutaLead** — websites and digital systems for cargo,
logistics and service businesses across Tanzania, Dubai and beyond.

Built with React 18, React Router, Vite 6, Tailwind CSS v4, Motion and shadcn/ui components.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 18 + React Router 7 (client-side routing) |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 (`@import 'tailwindcss'`) + CSS design tokens |
| UI primitives | shadcn/ui on Radix UI |
| Animation | Motion (`motion/react`) |
| Language | TypeScript |

## Getting started

```bash
npm install      # or: pnpm install
npm run dev      # dev server at http://localhost:5173
```

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Type-check the project without emitting files |

## Project structure

```
.
├── index.html                # App shell + SEO meta
├── vite.config.ts            # Vite config, "@" alias -> src/app
├── tsconfig.json             # TypeScript config
├── docs/                     # Design brief + design guidelines
└── src
    ├── main.tsx              # React entry point
    ├── app
    │   ├── App.tsx           # RouterProvider
    │   ├── routes.tsx        # All pages and route definitions
    │   └── components        # Page sections + shadcn/ui primitives (ui/)
    ├── imports/              # Images used by the site
    └── styles/               # Tailwind entry, theme tokens, global styles
```

> Note: some files under `src/app/components/` and `src/app/components/ui/` ship with the
> original Figma template and are not referenced by `routes.tsx`. They are kept as building
> blocks; delete what you never use.

## Deployment

The site is a static SPA — build it and serve `dist/`. Because routing happens in the browser,
every path must fall back to `index.html`. Config files for that are included:

- **Vercel** — `vercel.json` (import the repo, no extra setup needed)
- **Netlify** — `netlify.toml`
- **Other hosts** — publish `dist/` and add an SPA fallback rewrite to `/index.html`

## Docs

- [`docs/design-brief.md`](./docs/design-brief.md) — the VutaLead brand & content brief behind the design
- [`docs/guidelines.md`](./docs/guidelines.md) — component and styling guidelines from the original Figma file

## Credits

Design originated from the *Developer Portfolio Website Design (Community)* Figma file and was
extended for VutaLead. See [ATTRIBUTIONS.md](./ATTRIBUTIONS.md) for third-party credits.

## License

[MIT](./LICENSE) © Abdulrazaq Juma (VutaLead)
