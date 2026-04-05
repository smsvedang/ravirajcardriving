# Raviraj Driving School Website

Next.js lead-generation site for Raviraj Driving School with a custom Supabase-backed admin panel.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Auth + Database
- Vercel or Netlify hosting

## What changed

The project no longer uses Decap CMS, Netlify CMS, or GitHub OAuth for content editing.

- Public site content now loads from Supabase when environment variables are present.
- Local JSON files in `public/content/` are kept as safe fallback defaults.
- `/admin` is now a custom admin panel that uses Supabase email/password login.

## Environment variables

Create `.env.local` for local development and add the same values in Vercel or Netlify:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

You can copy from `.env.example`.

## Supabase setup

### 1. Create a Supabase project

Create a new project in Supabase and open the SQL editor.

### 2. Run the schema

Run the SQL from `supabase/schema.sql`.

This creates:
- `site_settings` table
- `testimonials` table
- seed data
- row level security policies

### 3. Create an admin user

In Supabase dashboard:
- Go to `Authentication`
- Create a user with email and password
- Use that same email/password at `/admin`

### 4. Add env vars to hosting

For Vercel or Netlify, add:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Then redeploy.

## Admin panel

After deploy, open:

```text
https://your-domain.com/admin
```

The admin lets you edit:
- hero content
- pricing content
- features
- video section
- location section
- CTA content
- testimonials
- footer credit name

## Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Open:
- site: `http://localhost:3000`
- admin: `http://localhost:3000/admin`

## Content fallback

If Supabase env vars are missing or tables are empty, the public site falls back to:
- `public/content/site.json`
- `public/content/testimonials.json`

That makes the project safe to run locally before the database is connected.

## Important notes

- The anon key is expected to be public in browser apps.
- Editing is protected by Supabase Auth and RLS policies.
- Public visitors can only read content, not write it.

## Deploy checklist

1. Create Supabase project
2. Run `supabase/schema.sql`
3. Create one Supabase Auth admin user
4. Add env vars in hosting
5. Deploy or redeploy
6. Open `/admin` and sign in
