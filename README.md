# Student Engineering Portfolio

A focused personal portfolio for a Lithuanian student applying to Computer Science, Software Engineering, and Engineering programmes. The site is built with Next.js, TypeScript, Tailwind CSS, and a small set of reusable components.

The design is deliberately restrained: dark surfaces, one cyan accent, clear typography, and light interaction states. It does not depend on a component library or any external image assets.

## Run locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Useful checks before publishing:

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
app/
  globals.css          Global colours, type, background, and accessibility styles
  icon.svg             Browser icon
  layout.tsx           Page metadata and root layout
  page.tsx             Page composition
components/
  sections/            One component for each portfolio section
  ui/                  Small reusable layout and link components
  site-footer.tsx
  site-header.tsx
content/
  portfolio.ts         Personal details, projects, notes, skills, and timeline
lib/
  utils.ts             Shared class-name helper
```

## Customize the content

Most edits only require one file: [`content/portfolio.ts`](content/portfolio.ts).

1. Replace `Your Name`, `YN`, the example email, and social profile URLs in `siteConfig`.
2. Add real demo, repository, and case-study URLs to each project. Until then, project links intentionally appear as unavailable instead of pointing to fake pages.
3. Rewrite the project details to match what you actually built. Explain the problem, your technical decisions, and what is unfinished.
4. Turn the draft technical notes into real articles when you have something concrete to share.
5. Keep the skills list accurate. A shorter list you can discuss confidently is stronger than a large list of technologies you have only tried once.

Also update the title, description, and production URL in [`app/layout.tsx`](app/layout.tsx). The `metadataBase` value should be the final Vercel domain or your custom domain.

## Adding a real project link

Change a `null` link in `content/portfolio.ts` to the public URL:

```ts
links: [
  { label: "Live Demo", href: "https://your-project.vercel.app" },
  { label: "GitHub", href: "https://github.com/your-username/project" },
]
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the detected framework preset as **Next.js**.
4. Deploy. No environment variables are required for the portfolio itself.

If a featured project later needs environment variables, configure those in the project that owns the feature rather than exposing them in this portfolio.

## Good next improvements

- Replace every placeholder identity and contact link.
- Add screenshots only when they show a real, working interface.
- Write one complete project case study covering the problem, constraints, implementation, and what you would change.
- Add a downloadable CV once it is accurate and current.
- Connect a custom domain and add a simple social preview image.
- Test the contact links and all project URLs before sending an application.

## Accessibility and performance

The site uses semantic sections, keyboard-visible focus states, a skip link, accessible mobile navigation, strong colour contrast, and reduced-motion support. It uses no remote fonts or large media files, which keeps the first load small and avoids layout shifts.
