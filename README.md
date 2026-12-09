# NanoERa Medicare website (Phase 1)

React + TypeScript + Vite + Tailwind. Public site only; backend (Supabase, forms, admin) is Phase 2.

## Run locally (Node 20.6 or newer)
    npm install
    cp .env.example .env     # add UNSPLASH_ACCESS_KEY and/or PEXELS_API_KEY
    npm run images           # downloads photos to public/images (+ CREDITS.json)
    npm run dev              # http://localhost:5173
    npm run build            # production build in dist/

## Where to edit
- `src/config/site.ts`: contact details, Google Scholar link, leadership (placeholders until verified)
- `src/data/content.ts`: divisions, projects, labs, services, academy, partners
- `scripts/image-manifest.json`: photo search terms. Delete a file in `public/images` and rerun `npm run images` to replace it.

## Deploy (Netlify)
Push to GitHub, then Netlify > Add new site > Import from Git. `netlify.toml` already sets build command, publish folder and SPA redirects.
