<div align="center">

# 📓 Kuntal Rathod — Portfolio

**A paper-and-notebook themed portfolio with case studies, a chatbot that answers questions about me, and a few small details worth poking at.**

[![Live site](https://img.shields.io/badge/🌐_Live-kuntalrathod.me-1c1917?style=for-the-badge)](https://kuntalrathod.me)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-kuntalrathod-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kuntalrathod)
[![GitHub](https://img.shields.io/badge/GitHub-KuntalRathod-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/KuntalRathod)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## ✨ What's inside

| | Feature | Details |
| --- | --- | --- |
| 🧷 | **Projects** | Cards hang from a rope with clothespins and sway gently. A rubber-stamp cursor follows the mouse over screenshots. Each project has its own case study page. |
| 💼 | **Work, resume and profile** | Work experience timeline, a resume page and a profile page. |
| 🤖 | **"Ask Kuntal" chatbot** | Answers from a fixed fact sheet in `content/profile.md` using Google Gemini, so it only says what I've written there. |
| 👀 | **Visitor counter** | View count stored in Upstash Redis. |
| 📅 | **GitHub activity** | Contribution calendar on the homepage. |
| 🔎 | **SEO** | Per-page metadata, Open Graph images, JSON-LD, sitemap and robots. |
| ♿ | **Accessibility and motion** | Keyboard-friendly. Animations and the cursor effect turn off for visitors who prefer reduced motion or use touch. |

## 🛠️ Tech stack

<p>
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,vercel,redis,git&theme=light" alt="Next.js, React, TypeScript, Tailwind, Vercel, Redis, Git" />
</p>

| Area | Tools |
| --- | --- |
| 🧱 Framework | [Next.js 16](https://nextjs.org/) (App Router), React 19, TypeScript |
| 🎨 Styling | [Tailwind CSS 4](https://tailwindcss.com/), Radix UI primitives |
| 🎬 Motion | [Motion](https://motion.dev/), Lenis smooth scrolling |
| 🗄️ Data | [Upstash Redis](https://upstash.com/) for the visitor count |
| 🧠 AI | [Google Gemini](https://ai.google.dev/) for the chatbot |

## 🚀 Getting started

Requires Node.js 18+ and npm (or bun).

```bash
git clone https://github.com/KuntalRathod/portfolio
cd portfolio
npm install
cp env.example .env.local   # then fill in the values below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 🔐 Environment variables

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_URL` | Canonical URLs, sitemap and Open Graph images. Use `http://localhost:3000` locally and your real domain in production. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Visitor counter |
| `GOOGLE_API_KEY` | "Ask Kuntal" chatbot |

### 📜 Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## 🗂️ Project structure

```
src/app/          routes (home, projects, work-experience, resume, profile, api)
src/components/   landing sections, project cards, shared "paper" UI
src/config/       projects, skills and other content as typed data
content/          profile.md, the chatbot's fact sheet
public/           images, project screenshots, resume
```

➕ **Add a project:** add an entry to `src/config/Projects.tsx` and put its screenshot in `public/project-imgs/`. Add a `slug` and a `caseStudy` block to get a case study page.

## 📬 Contact

- 💼 [LinkedIn](https://www.linkedin.com/in/kuntalrathod)
- 🐙 [GitHub](https://github.com/KuntalRathod)
- 🌐 [kuntalrathod.me](https://kuntalrathod.me)
