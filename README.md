# Tier Ranker

Tier Ranker is a tier-list application for creating ranked lists, dragging and editing text items, and sharing read-only public views.

## Tech stack

- React 19
- Vite
- Tailwind CSS
- Supabase
- dnd-kit
- React Router

## Local setup

```bash
npm install
```

Copy `.env.example` to `.env`, then fill in the Supabase environment variables:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Start the development server:

```bash
npm run dev
```

## Database

Apply the SQL files in `/supabase/migrations` in numeric order. Enable the Google provider in Supabase Auth.

## Deployment

Import the repository into Vercel. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for Production and Preview environments.

In Supabase Authentication → URL Configuration, set the Site URL to the production URL and add the production URL and `http://localhost:5173` with `/**` as redirect URLs. For preview deployments, optionally add `https://*-{vercel-team-slug}.vercel.app/**`. Publish the Google OAuth consent screen in Google Cloud Console.

## Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` creates the production build.
- `npm run preview` previews the production build locally.
