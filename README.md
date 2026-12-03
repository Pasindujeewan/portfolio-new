# Pasindu Jeewan Portfolio

Production-ready personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide icons, protected admin routes, and optional Supabase storage.

## Routes

```txt
/                         Main portfolio
/admin/login              Admin login
/admin                    Dashboard
/admin/projects           Manage projects
/admin/projects/new       Add project
/admin/projects/[id]      Edit project
/admin/blogs              Manage blogs
/admin/blogs/new          Add blog
/admin/blogs/[id]         Edit blog
/admin/education          Manage education/certifications
/admin/education/new      Add education/certification
/admin/education/[id]     Edit education/certification
/admin/messages           Contact messages
/admin/messages/[id]      View full message
```

## Environment Variables

Create `.env.local`:

```env
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password
AUTH_SECRET=replace-with-a-long-random-secret
# Set this to the deployed HTTPS origin before launch.
NEXT_PUBLIC_SITE_URL=

SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SECRET_KEY=your-secret-key
GEMINI_API_KEY=your-server-only-gemini-api-key
# Optional; defaults to a free-tier model.
GEMINI_MODEL=gemini-3.5-flash-lite
```

If Supabase variables are missing, the app falls back to local `data/db.json`.

## Supabase

Run this SQL in Supabase SQL Editor:

```txt
supabase/schema.sql
```

The portfolio availability message is stored in `site_settings`. Apply the migration in `supabase/migrations/20261203223000_create_site_settings.sql` to your Supabase project before using the dashboard status editor.

If you see permission errors, run:

```txt
supabase/fix-permissions.sql
```

## Neo Gemini Chat

The floating Neo widget uses the server-only `POST /api/chat` endpoint. Set `GEMINI_API_KEY` in `.env.local` and in your hosting provider's environment settings; the key is never sent to the browser. The default model is `gemini-3.5-flash-lite`, configurable with `GEMINI_MODEL`. The widget asks Gemini for a suggested question when first opened and sends chat requests to this endpoint.

The endpoint limits requests to 8 per minute per server-observed IP address and messages to 1,500 characters. It logs model, character counts, and request duration on the server, and logs request metadata in the browser console during development. Gemini calls use `store: false`, which disables interaction storage but does not change Google's free-tier data-use terms; Google may use submitted content to improve its products. Avoid sending sensitive information.

## Commands

```bash
npm install
npm run dev
npm run build
npm run start
```

## Production Notes

- Do not commit `.env.local`.
- Set `NEXT_PUBLIC_SITE_URL` to the deployed site's canonical HTTPS origin; it powers canonical metadata, the sitemap, robots sitemap reference, and social preview URLs.
- Rotate any Supabase server key that was shared outside your machine.
- Add production content from the admin dashboard.
- `data/db.json` is ignored because local messages/content can contain private data.
