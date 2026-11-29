# Kuntal Rathod — Portfolio

My personal portfolio: a paper-and-notebook themed site with my projects, work experience, resume and a small chatbot that answers questions about me.

**Live:** [kuntalrathod.me](https://kuntalrathod.me)

## What's in it

- **Projects:** a list of what I've built, with a case study page for each (problem, decisions, stack, links). Cards hang from a rope and sway slightly; a rubber-stamp cursor follows the mouse over screenshots.
- **Work experience, resume and profile pages.**
- **"Ask Kuntal" chatbot:** answers from a fixed fact sheet in `content/profile.md` using the Google Gemini API, so it only says what I've written there.
- **Visitor counter:** a view count stored in Upstash Redis.
- **GitHub activity calendar.**
- **SEO:** per-page metadata, Open Graph images, JSON-LD, sitemap and robots.
- **Accessibility and motion:** keyboard-friendly, and animations and the cursor effect turn off for visitors who prefer reduced motion or use touch.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) with React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/) with Radix UI primitives
- [Motion](https://motion.dev/) and Lenis for animation and smooth scrolling
- [Upstash Redis](https://upstash.com/) for the visitor count
- [Google Gemini](https://ai.google.dev/) for the chatbot

## Getting started

Requires Node.js 18+ and npm (or bun).

```bash
git clone https://github.com/KuntalRathod/portfolio
cd portfolio
npm install
cp env.example .env.local   # then fill in the values below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_URL` | Canonical URLs, sitemap and Open Graph images. Use `http://localhost:3000` locally and your real domain in production. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Visitor counter |
| `GOOGLE_API_KEY` | "Ask Kuntal" chatbot |

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/app/          routes (home, projects, work-experience, resume, profile, api)
src/components/   landing sections, project cards, shared "paper" UI
src/config/       projects, skills and other content as typed data
content/          profile.md, the chatbot's fact sheet
public/           images, project screenshots, resume
```

To add a project, add an entry to `src/config/Projects.tsx` and put its screenshot in `public/project-imgs/`. Add a `caseStudy` block and a `slug` to get a case study page.

## Contact

[LinkedIn](https://www.linkedin.com/in/kuntalrathod) · [GitHub](https://github.com/KuntalRathod)
