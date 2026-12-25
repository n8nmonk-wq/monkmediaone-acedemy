# Monk Media One Academy

Website and admin panel for Monk Media One Academy: studio-taught courses in AI video editing, ad reels, Blender + AI, design and digital marketing.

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

## Student accounts and blog

- Learners register at `/register` and log in at `/login`, then see their applications in `/account`. Passwords are hashed with scrypt; sessions are signed with `ADMIN_SESSION_SECRET`.
- "Apply for this course" on a course page creates an application. Visitors who are not signed in register first, and the application completes automatically.
- In the admin: **Applications** (set requested / confirmed / completed / cancelled; students see it in their account), **Students**, and **Blog** (write and publish posts).

## Free-tier friendly

- Every public page (home, courses, each course, blog, each post, about, enquire, login, register) is static HTML built at deploy. Saving in the admin rebuilds only what changed. Visitors browsing the site do not run functions or wake the database.
- Only `/account`, form submissions and the admin touch Neon.
- The header knows a learner is signed in from a small cookie, without a request.
- Image optimisation is off: the images in `/public` are already small WebP/JPG files, so they are served straight from the CDN.

## Design

- White canvas, hairline borders, layered soft shadows, generous section spacing (128–160px).
- Brand fonts, as on monkmediaone.com: Plus Jakarta Sans (light headings with a heavy accent word, and body) and Kanit (nav, buttons, labels, numbers). No other fonts.
- Colours: ink `#1b1a18`, brand blue `#526fff`, gold `#fdbd4b`, coral `#ff5c5c`, each with a light tint for chips.
- Motion: one ease-out curve, sections fade up as they scroll in, hero words rise in, gold underlines draw themselves, numbers count up, springy button presses. All of it switches off for people who ask their device for reduced motion.
- Tokens and motion CSS live at the end of `src/app/globals.css`; motion helpers in `src/components/site/motion.tsx`.

## Data

With `DATABASE_URL` set (Neon or any Postgres), courses and enquiries are stored in the tables `academy_courses` and `academy_enquiries`. They are created automatically on first use, and the courses are filled in from `data/courses.json` while the table is empty. After that, edit courses in the admin.

Without `DATABASE_URL`, the app falls back to JSON files in `data/`. That only works on a server with a writable disk, not on Vercel. `data/enquiries.json` holds personal details and is git-ignored.

## Editorial rules

- The Academy is for learners of any age. Levels are by skill (Starter / Builder / Pro), not age; avoid "kids/children" framing.
- The GGIS internship story is told without naming the student, and parent enquiries are not mentioned.
- No prices on the site: fees are shared on enquiry.
- Mentors are described by role, not invented names.

## Images

`public/img/` holds photos and client logos from monkmediaone.com, and the four Founders' Flea posters in `public/img/event/`. The reflection poster shows a handwritten phone number; blur it before launch if it should not be public.
