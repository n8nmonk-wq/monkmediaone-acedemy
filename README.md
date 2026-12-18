# Monk Media One Academy

Website and admin panel for Monk Media One Academy: studio-taught courses in AI video editing, ad reels, Blender + AI, design and content creation.

One Next.js app:

| Area | Path | What it is |
| --- | --- | --- |
| Public site | `/`, `/courses`, `/courses/[slug]`, `/paths`, `/about`, `/for-schools`, `/enquire` | Light cream theme in the Monk Media One gold / blue / red |
| Admin | `/admin` (sign in at `/admin-login`) | Dashboard, enquiries inbox, course editor. Built on AdminCN (MIT, shadcn/studio) |

Enquiries sent from the website appear in the admin straight away. Courses edited in the admin update the website on save.

## Run it

```bash
pnpm install
cp .env.example .env.local   # then set ADMIN_PASSWORD and ADMIN_SESSION_SECRET
pnpm dev                     # http://localhost:3000
```

In development, if `.env.local` is missing, the admin password is `academy-admin`. In production the app refuses to start the admin without `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.

## Data

Content is stored as JSON in `data/`:

- `data/courses.json` – the course catalogue (committed; edit through the admin).
- `data/enquiries.json` – form submissions. It holds personal details, so it is git-ignored.

This needs a server with a writable disk (a VPS, Docker, Render, Railway...). Serverless hosts such as Vercel do not keep written files, so move `src/lib/store.ts` to a database before deploying there. `ACADEMY_DATA_DIR` points the store at another folder, such as a mounted volume.

## Editorial rules

- The Academy is for learners of any age. Levels are by skill (Starter / Builder / Pro), not age; avoid "kids/children" framing.
- The GGIS internship story is told without naming the student, and parent enquiries are not mentioned.
- No prices on the site: fees are shared on enquiry.
- Mentors are described by role, not invented names.

## Images

`public/img/` holds photos and client logos from monkmediaone.com, and the four Founders' Flea posters in `public/img/event/`. The reflection poster shows a handwritten phone number; blur it before launch if it should not be public.
