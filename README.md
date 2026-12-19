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
cp .env.example .env.local   # then set ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_SESSION_SECRET
pnpm dev                     # http://localhost:3000
```

The admin signs in with email + password from `ADMIN_EMAIL` and `ADMIN_PASSWORD` (the email is not case-sensitive). Changing `ADMIN_EMAIL` signs out existing sessions. In local development with no env file, the account is `admin@monkmediaone.com` / `academy-admin`. In production the admin refuses to run without `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.

## Design

- White canvas, hairline borders, layered soft shadows, generous section spacing (128–160px).
- Brand fonts from monkmediaone.com: Plus Jakarta Sans (headings and body), Kanit (small labels), Playfair Display italic for accent words in headings.
- Colours: ink `#1b1a18`, brand blue `#526fff`, gold `#fdbd4b`, coral `#ff5c5c`, each with a light tint for chips.
- Motion: one ease-out curve, sections fade up as they scroll in, hero words rise in, gold underlines draw themselves, numbers count up, springy button presses. All of it switches off for people who ask their device for reduced motion.
- Tokens and motion CSS live at the end of `src/app/globals.css`; motion helpers in `src/components/site/motion.tsx`.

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
