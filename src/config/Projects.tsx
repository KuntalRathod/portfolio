import { Icon } from "@/components/common/Icon";


export interface Technology {
  name: string;
  icon: React.ReactNode;
}

/** one pain-point, stated as a short, sharp line — not a paragraph */
export interface ProblemPoint {
  label: string;
  detail: string;
}

/** one decision in the build log — what was done + the one-line why */
export interface ApproachStep {
  title: string;
  detail: string;
}

/** a headline number worth pulling out of the README */
export interface CaseStudyStat {
  value: string;
  label: string;
}

/** a group of related features, rendered as a collapsible drawer */
export interface FeatureGroup {
  title: string;
  items: string[];
}

/** a "why X, not Y" trade-off call-out */
export interface DesignDecision {
  question: string;
  answer: string;
}

/** a labelled slot for a screenshot that hasn't been dropped in yet */
export interface ImageSlot {
  caption: string;
  src?: string;
}

export interface CaseStudy {
  tagline: string;
  role: string;
  timeline: string;
  problem: ProblemPoint[];
  approach: ApproachStep[];
  stats: CaseStudyStat[];
  stack: { layer: string; tech: string }[];
  features: FeatureGroup[];
  decisions: DesignDecision[];
  images: ImageSlot[];
  demoUrl?: string;
  apiUrl?: string;
}

export interface Projects {
  name: string;
  slug?: string;
  description: string;
  image: string;
  placeholderText?: string;
  colorTheme?: "emerald" | "blue" | "purple" | "amber" | "rose" | "cyan";
  gitHub?: string;
  liveLink?: string;
  technologies: Technology[];
  isCompleted: boolean;
  /** short type label shown beside the name on the home list, e.g. "full-stack · AI" */
  kind?: string;
  caseStudy?: CaseStudy;
}

export const projects: Projects[] = [
  {
    name: "PayNudge",
    slug: "paynudge",
    kind: "full-stack · AI",
    description:
      "AI-powered invoice follow-up automation for freelancers and small businesses. Create invoices, track payments, and let AI draft follow-up emails for overdue invoices — with a human approving every message before it sends.",
    image: "/project-imgs/payNudge/01-hero-img.png",
    placeholderText: "AI Invoice Follow-Up Automation",
    colorTheme: "emerald",
    isCompleted: true,
    gitHub: "https://github.com/KuntalRathod/PayNudge",
    liveLink: "https://pay-nudge-frontend.vercel.app",
    technologies: [
      { name: "Next.js", icon: <Icon icon="logos:nextjs-icon" className="size-5" /> },
      { name: "TypeScript", icon: <Icon icon="logos:typescript-icon" className="size-5" /> },
      { name: "Express.js", icon: <Icon icon="logos:express" className="size-5" /> },
      { name: "Supabase", icon: <Icon icon="logos:supabase-icon" className="size-5" /> },
      { name: "Gemini", icon: <Icon icon="logos:google-icon" className="size-5" /> },
      { name: "Tailwind CSS", icon: <Icon icon="logos:tailwindcss-icon" className="size-5" /> },
    ],
    caseStudy: {
      tagline: "AI drafts the awkward email. You still hit send.",
      role: "Solo build — product, backend, frontend, AI pipeline",
      timeline: "Proof-of-work project",
      problem: [
        {
          label: "chasing money is uncomfortable",
          detail:
            "freelancers avoid the follow-up email longer than they should, and invoices quietly go from due to forgotten.",
        },
        {
          label: "manual chasing doesn't scale",
          detail:
            "past a handful of clients, remembering who's overdue — and how firmly to word the next email — turns into a spreadsheet nobody maintains.",
        },
        {
          label: "full automation feels risky",
          detail:
            "nobody wants a bot emailing their clients unsupervised. the trust gap is real, and it's the reason most people give up on automating this.",
        },
      ],
      approach: [
        {
          title: "human approves, AI drafts",
          detail:
            "every follow-up is generated first, reviewed second. nothing reaches a client's inbox without an explicit click.",
        },
        {
          title: "a state machine, not a prompt",
          detail:
            "the draft pipeline runs on LangGraph — structured nodes for drafting, validating, and retrying — instead of one long prompt hoping for the best.",
        },
        {
          title: "tone escalates on a schedule",
          detail:
            "polite → firm → final notice, gated by a strict tier-increase guard so the same tone never fires twice in a row.",
        },
        {
          title: "business rules stay pure functions",
          detail:
            "escalation logic, invoice numbering, and validation are side-effect-free and tested with property-based tests (fast-check) — thousands of random inputs, not a handful of examples.",
        },
        {
          title: "RLS as the actual security boundary",
          detail:
            "every table enforces Row Level Security in Postgres. a bug in a route handler still can't leak another user's invoices.",
        },
        {
          title: "PDFs with no browser in the loop",
          detail:
            "invoices render in-memory with pdfkit — no headless Chrome, no filesystem writes, no cold-start tax.",
        },
      ],
      stats: [
        { value: "380+", label: "automated tests" },
        { value: "3", label: "AI tone tiers" },
        { value: "0", label: "emails sent without approval" },
        { value: "100%", label: "RLS-covered tables" },
      ],
      stack: [
        { layer: "frontend", tech: "Next.js 14, React 18, TypeScript, Tailwind, shadcn/ui" },
        { layer: "backend", tech: "Express.js (TypeScript, ESM)" },
        { layer: "database", tech: "Supabase — Postgres, Auth, Storage, RLS" },
        { layer: "ai", tech: "Google Gemini via LangGraph state machine" },
        { layer: "email", tech: "Resend (transactional delivery)" },
        { layer: "pdf", tech: "pdfkit — in-memory generation" },
        { layer: "testing", tech: "Vitest + fast-check (property-based), 380+ tests" },
      ],
      features: [
        {
          title: "invoices",
          items: [
            "auto-numbered invoices with a professional PDF attachment",
            "status filters — draft / sent / overdue / paid — plus search",
            "calendar view of due dates, colour-coded by status",
            "full per-invoice activity timeline",
          ],
        },
        {
          title: "AI follow-ups",
          items: [
            "daily cron detects overdue invoices automatically",
            "3-tier tone escalation with configurable cadence",
            "editable preview before every send, or regenerate with a different tone",
            "hard stop after 3 consecutive AI failures — no silent retries forever",
          ],
        },
        {
          title: "clients & data",
          items: [
            "per-client stats: outstanding, overdue, last activity",
            "bulk client import from CSV, with validation and dedup",
            "CSV export for invoices and clients",
          ],
        },
        {
          title: "dashboard & polish",
          items: [
            "outstanding total, overdue count, average days to pay",
            "\"needs attention\" panel surfaces what to act on first",
            "dark / light / system theme, skeleton loaders, confetti on paid",
          ],
        },
      ],
      decisions: [
        {
          question: "why LangGraph instead of one Gemini call?",
          answer:
            "a single generateContent() call works until it doesn't. the graph gives structured retries, failure counts, and a tier guard as named nodes — each debuggable on its own.",
        },
        {
          question: "why pure validators instead of Zod for business rules?",
          answer:
            "Zod is great at parsing shapes. \"escalation tier must strictly increase\" isn't a shape problem, it's a logic problem — a plain function is easier to test and reason about.",
        },
        {
          question: "why pdfkit instead of a headless browser?",
          answer:
            "pdfkit renders a clean invoice from pure data in ~50ms. no Chrome, no Docker, no cold starts — a fair trade for a single-page layout.",
        },
        {
          question: "why RLS instead of app-level auth checks?",
          answer:
            "defense in depth. even a buggy route handler can't leak another tenant's rows, because Postgres enforces the boundary, not application code.",
        },
      ],
      images: [
        {
          caption: "dashboard — overdue, outstanding, and what needs attention",
          src: "/project-imgs/payNudge/dashboard.png",
        },
        {
          caption: "invoice detail — timeline, status, and the PDF",
          src: "/project-imgs/payNudge/invoice_detail.png",
        },
        {
          caption: "follow-up preview — AI draft, edit, approve",
          src: "/project-imgs/payNudge/follow-ups.png",
        },
        {
          caption: "calendar view — due dates at a glance",
          src: "/project-imgs/payNudge/calender-view.png",
        },
      ],
      demoUrl: "https://pay-nudge-frontend.vercel.app",
      apiUrl: "https://paynudge-api.onrender.com",
    },
  },
  {
    name: "Paperkit",
    slug: "paperkit",
    kind: "frontend",
    description:
      "34 PDF tools that run entirely in your browser. No uploads, no watermarks, no sign-up — merge, compress, OCR, redact, encrypt, and even chat with a PDF, all processed client-side with WebAssembly.",
    image: "/project-imgs/paperkit/01-hero-img.png",
    placeholderText: "Client-Side PDF Toolkit",
    colorTheme: "blue",
    isCompleted: true,
    gitHub: "https://github.com/KuntalRathod/paperkit",
    liveLink: "https://paperkit-cyan.vercel.app",
    technologies: [
      { name: "Next.js", icon: <Icon icon="logos:nextjs-icon" className="size-5" /> },
      { name: "TypeScript", icon: <Icon icon="logos:typescript-icon" className="size-5" /> },
      { name: "Tailwind CSS", icon: <Icon icon="logos:tailwindcss-icon" className="size-5" /> },
      { name: "WebAssembly", icon: <Icon icon="logos:webassembly" className="size-5" /> },
      { name: "Gemini", icon: <Icon icon="logos:google-icon" className="size-5" /> },
    ],
    caseStudy: {
      tagline: "Your PDF never leaves the tab it's opened in.",
      role: "Solo build — product, architecture, 34 tools",
      timeline: "Proof-of-work project",
      problem: [
        {
          label: "\"free\" PDF tools aren't free",
          detail:
            "most sites trade the missing price tag for your document — it gets uploaded to a server you can't see, just to merge two pages.",
        },
        {
          label: "sensitive files, public servers",
          detail:
            "a contract, an ID, a bank statement — the moment it touches someone else's backend, you're trusting infrastructure you have no visibility into.",
        },
        {
          label: "watermarks and sign-up walls",
          detail:
            "the tools that don't upload your file often gate the output behind an account, a subscription, or a stamped-on logo.",
        },
      ],
      approach: [
        {
          title: "no server in the data path, by architecture",
          detail:
            "every tool — merge, compress, OCR, encrypt — runs client-side via WebAssembly and browser APIs. there's no upload step because there's no endpoint to upload to.",
        },
        {
          title: "one hook powers all 34 tools",
          detail:
            "usePdfTool() owns file state, the idle → processing → done → error lifecycle, and progress. a new tool is \"render the shell, wire one processing function\" — not a rewrite.",
        },
        {
          title: "processing logic knows nothing about React",
          detail:
            "lib/pdf, lib/convert, and lib/ai are pure File[] → Blob functions with zero UI dependency, so they're trivially testable and reusable outside the hook.",
        },
        {
          title: "a single tool registry drives everything",
          detail:
            "config/tools.ts lists slug, name, description, icon, and category once — the homepage grid, search, and sitemap all read from that one file.",
        },
        {
          title: "AI is the one deliberate exception",
          detail:
            "Chat, Summarize, and Compare send extracted text — never the source file — to Gemini through a serverless proxy that keeps the API key off the client.",
        },
        {
          title: "installable, works offline",
          detail:
            "ships as a PWA. install once, and every tool except the AI ones keeps working with no connection at all.",
        },
      ],
      stats: [
        { value: "34", label: "PDF tools" },
        { value: "6", label: "tool categories" },
        { value: "0", label: "files uploaded to a server" },
        { value: "1", label: "hook powering every tool" },
      ],
      stack: [
        { layer: "frontend", tech: "Next.js 15 (App Router), TypeScript, Tailwind CSS v4" },
        { layer: "animation", tech: "Framer Motion" },
        { layer: "pdf core", tech: "pdf-lib (create/modify) + pdfjs-dist (render/parse)" },
        { layer: "ocr", tech: "Tesseract.js — in-browser, WebAssembly" },
        { layer: "office formats", tech: "Mammoth, docx, SheetJS (xlsx)" },
        { layer: "generation", tech: "jsPDF + html2canvas" },
        { layer: "ai", tech: "Google Gemini via a serverless proxy route" },
        { layer: "deployment", tech: "Vercel — static-first, edge-served" },
      ],
      features: [
        {
          title: "organize",
          items: [
            "merge, split, and compress PDFs",
            "rotate pages, reorganize page order",
            "crop & resize",
          ],
        },
        {
          title: "convert",
          items: [
            "PDF ⇆ JPG, images → PDF",
            "Word ⇆ PDF, Excel → PDF",
            "HTML → PDF, Markdown → PDF",
            "PDF → EPUB, PDF → Audio",
          ],
        },
        {
          title: "edit & security",
          items: [
            "edit text, watermark, page numbers, headers & footers",
            "redact, extract text, OCR, repair, flatten",
            "encrypt with AES, remove password",
            "privacy scanner for hidden metadata, document fingerprinting",
          ],
        },
        {
          title: "ai & business",
          items: [
            "chat with a PDF, summarize, compare two PDFs",
            "GST invoice generator",
            "point-of-sale billing",
          ],
        },
      ],
      decisions: [
        {
          question: "why client-side over a backend that just deletes files after?",
          answer:
            "\"we delete it after\" is a policy, not a guarantee — it still requires trusting a server you can't inspect. running entirely in the browser removes the trust requirement instead of asking for it.",
        },
        {
          question: "why one usePdfTool hook instead of per-tool state?",
          answer:
            "34 tools sharing the same upload → process → download shape means the lifecycle only needs to be built, and debugged, once.",
        },
        {
          question: "why send extracted text to Gemini instead of the PDF itself?",
          answer:
            "the AI features are genuinely useful, but they don't need the source file — only its text. sending the minimum necessary data keeps the \"never leaves your device\" promise honest for the other 31 tools.",
        },
        {
          question: "why pdf-lib and pdfjs-dist instead of a single library?",
          answer:
            "pdf-lib is built for creating and modifying documents; pdfjs-dist is built for rendering and parsing them. using one for each job beats forcing one library to do both awkwardly.",
        },
      ],
      images: [
        {
          caption: "homepage — tool grid, search, and categories",
          src: "/project-imgs/paperkit/homepage.png",
        },
        {
          caption: "merge tool — dropzone, reorder, process",
          src: "/project-imgs/paperkit/merge_tool.png",
        },
        {
          caption: "OCR tool — running fully in-browser",
          src: "/project-imgs/paperkit/ocr.png",
        },
        {
          caption: "chat with pdf — ai proxy in action",
          src: "/project-imgs/paperkit/chat_with_pdf.png",
        },
      ],
      demoUrl: "https://paperkit-cyan.vercel.app",
    },
  },
  {
    name: "FreshKart",
    slug: "freshkart",
    kind: "full-stack",
    description:
      "A full-stack grocery delivery platform built with the MERN stack. AI-generated product listings, Stripe checkout, a dual guest/authenticated cart that merges on login, and a full admin dashboard with analytics.",
    image: "/project-imgs/freshkart/01-hero-img.png",
    placeholderText: "Online Grocery Store",
    colorTheme: "amber",
    isCompleted: true,
    gitHub: "https://github.com/KuntalRathod/FreshKart",
    liveLink: "https://freshkart-2b3q.onrender.com",
    technologies: [
      { name: "React.js", icon: <Icon icon="logos:react" className="size-5" /> },
      { name: "TypeScript", icon: <Icon icon="logos:typescript-icon" className="size-5" /> },
      { name: "Express.js", icon: <Icon icon="logos:express" className="size-5" /> },
      { name: "MongoDB", icon: <Icon icon="logos:mongodb-icon" className="size-5" /> },
      { name: "Stripe", icon: <Icon icon="logos:stripe" className="size-5" /> },
      { name: "Tailwind CSS", icon: <Icon icon="logos:tailwindcss-icon" className="size-5" /> },
    ],
    caseStudy: {
      tagline: "Groceries in the cart, whether you're logged in or not.",
      role: "Solo build — backend, frontend, payments, admin dashboard",
      timeline: "Proof-of-work project",
      problem: [
        {
          label: "carts shouldn't require an account",
          detail:
            "forcing sign-up before someone can even build a cart is a conversion killer — the friction has to come after the value, not before it.",
        },
        {
          label: "prices can't be trusted from the client",
          detail:
            "a checkout that recalculates totals from whatever the browser sends is one dev-tools edit away from a free order.",
        },
        {
          label: "stock and payment state drift apart",
          detail:
            "card payments and cash-on-delivery follow different timelines — stock has to come off the shelf at the right moment for each, not the same moment for both.",
        },
      ],
      approach: [
        {
          title: "guest cart that becomes a user cart",
          detail:
            "carts are cookie-based for guests and DB-based for logged-in users. on login or registration, the guest cart merges straight into the user's cart instead of getting dropped.",
        },
        {
          title: "optimistic UI, debounced sync, rollback on failure",
          detail:
            "every cart mutation updates Zustand state immediately, then syncs to the server after a 500ms debounce. a failed sync rolls back to the pre-mutation snapshot instead of leaving the UI wrong.",
        },
        {
          title: "totals are computed server-side, always",
          detail:
            "subtotal, 8% tax, and the delivery fee threshold are calculated from DB prices on every request — the client only ever displays numbers, never sets them.",
        },
        {
          title: "stock deduction keyed to payment method",
          detail:
            "cash-on-delivery deducts stock at order creation; card payments wait for a verified Stripe webhook before touching inventory, so a card that never completes never reserves stock.",
        },
        {
          title: "JWT in an httpOnly cookie",
          detail:
            "auth tokens aren't reachable from JS, closing off the usual XSS-token-theft path.",
        },
        {
          title: "AI drafts the product copy, not the data",
          detail:
            "Gemini rewrites plain product names into Instacart-style titles and generates descriptions from the admin panel — a content assist, not something that touches pricing or stock logic.",
        },
      ],
      stats: [
        { value: "2", label: "cart modes — guest & authenticated" },
        { value: "8%", label: "server-calculated tax rate" },
        { value: "7", label: "order status stages tracked" },
        { value: "9", label: "seeded product categories" },
      ],
      stack: [
        { layer: "frontend", tech: "React 19, Vite, TypeScript, Tailwind CSS 4, Radix UI, shadcn/ui" },
        { layer: "state", tech: "Zustand 5 (persisted cart) + TanStack React Query 5" },
        { layer: "backend", tech: "Node.js, Express 5, TypeScript" },
        { layer: "database", tech: "MongoDB + Mongoose 9" },
        { layer: "auth", tech: "Passport.js JWT, httpOnly cookies, bcryptjs" },
        { layer: "payments", tech: "Stripe Checkout Sessions + webhook verification" },
        { layer: "media", tech: "Cloudinary + Multer (memory storage, stream upload)" },
        { layer: "ai", tech: "Google Gemini via Vercel AI SDK" },
        { layer: "validation", tech: "Zod 4 on every request boundary" },
      ],
      features: [
        {
          title: "shopping",
          items: [
            "browse by category, keyword search, filter by price/discount/stock",
            "sort by price, date, or discount",
            "product detail with image carousel, related products, and reviews",
            "map-based address picker (Leaflet) at checkout",
          ],
        },
        {
          title: "checkout & orders",
          items: [
            "Stripe card checkout or cash on delivery",
            "full order lifecycle: placed → confirmed → assigned → packed → out for delivery → delivered",
            "status history with notes on every transition",
            "one review per purchased item, enforced by a unique index",
          ],
        },
        {
          title: "admin dashboard",
          items: [
            "analytics — total sales, orders, users, products, out-of-stock count",
            "product creation with multi-image upload to Cloudinary",
            "AI-generated product titles and descriptions",
            "paginated order management with status + note updates",
          ],
        },
        {
          title: "account",
          items: [
            "multiple saved addresses with a default flag",
            "order history and reviewable items",
            "dark/light theme toggle",
          ],
        },
      ],
      decisions: [
        {
          question: "why a dual guest/authenticated cart instead of requiring login upfront?",
          answer:
            "most shoppers want to see a full cart before deciding to create an account. cookie-based guest carts remove that wall, and merging into the user cart on login means nothing gets lost.",
        },
        {
          question: "why deduct stock at different points for card vs. COD?",
          answer:
            "COD is a firm commitment the moment the order is placed. card payments aren't final until Stripe confirms it, so stock only comes off the shelf once the webhook verifies the charge actually went through.",
        },
        {
          question: "why recompute prices server-side instead of trusting the cart payload?",
          answer:
            "a checkout that trusts client-sent totals is trivially editable in dev tools. every total is derived from the DB's current prices at order time, no exceptions.",
        },
        {
          question: "why Gemini for product copy instead of writing it by hand?",
          answer:
            "titles and descriptions follow a fairly mechanical format (brand, count, descriptors, size). generating a first draft and letting the admin edit is faster than writing dozens from scratch, without touching anything price- or stock-related.",
        },
      ],
      images: [
        { caption: "home — categories, deals, and featured products" },
        { caption: "product listing — filters, sort, and search" },
        { caption: "checkout — address picker and payment method" },
        { caption: "admin dashboard — analytics and product management" },
      ],
    },
  },
  {
    name: "Draftboard",
    slug: "draftboard",
    kind: "frontend",
    description:
      "A free vector design editor that runs in the browser. Place text, images, shapes, icons, lines and freehand strokes on an infinite dot-grid canvas, then export to SVG, PNG, WEBP or PDF. No account and nothing uploaded: projects are saved in your browser (IndexedDB) and reopen where you left off.",
    image: "/project-imgs/draftboard/draftboard.png",
    placeholderText: "In-browser Vector Design Editor",
    colorTheme: "cyan",
    isCompleted: true,
    gitHub: "https://github.com/KuntalRathod/draftboard",
    liveLink: "https://draftboard-delta.vercel.app",
    technologies: [
      { name: "React.js", icon: <Icon icon="logos:react" className="size-5" /> },
      { name: "TypeScript", icon: <Icon icon="logos:typescript-icon" className="size-5" /> },
      { name: "Vite", icon: <Icon icon="logos:vite" className="size-5" /> },
      { name: "Tailwind CSS", icon: <Icon icon="logos:tailwindcss-icon" className="size-5" /> },
      { name: "Vercel", icon: <Icon icon="logos:vercel-icon" className="size-5" /> },
    ],
    caseStudy: {
      tagline: "A design editor that opens in a tab and keeps your work in that browser.",
      role: "Solo build — editor, renderer, export pipeline, deployment",
      timeline: "Personal project",
      problem: [
        {
          label: "design tools want an account first",
          detail:
            "for a quick graphic, most editors ask you to sign up before you can place a single shape.",
        },
        {
          label: "your work lives on someone else's server",
          detail:
            "a design that only exists in a cloud workspace is out of reach when you lose access, and it has been uploaded just to be edited.",
        },
        {
          label: "export is where editors get stingy",
          detail:
            "getting a clean SVG or PDF out, with the fonts and images still intact, is often the part that sits behind a plan.",
        },
      ],
      approach: [
        {
          title: "no account, nothing uploaded",
          detail:
            "projects are saved in the browser's IndexedDB and reopen where you left off. there is no sign-up step because there is nothing server-side to sign up to.",
        },
        {
          title: "a custom SVG renderer with its own pointer layer",
          detail:
            "the canvas draws elements as SVG and handles select, move, resize (eight handles), rotate and snapping through pointer events, with Shift and Alt as constraints.",
        },
        {
          title: "state in Zustand, persistence in Dexie",
          detail:
            "the editor's state, layers and undo/redo history live in a Zustand store, and Dexie writes projects to IndexedDB.",
        },
        {
          title: "export that embeds what it needs",
          detail:
            "SVG is serialised natively, PNG and WEBP are drawn through a canvas, and PDF goes through jsPDF. fonts and images are embedded in the output, on a theme, transparent, white or black background.",
        },
        {
          title: "six tools on an infinite dot-grid canvas",
          detail:
            "text, image, line, shape, icon and pen (with highlighter and eraser variants), with pan and zoom, a Fit to view button and pinch to zoom on touch screens.",
        },
        {
          title: "analytics without third parties",
          detail:
            "a small first-party counter records pageviews, sessions, referrers and rough device and country info, with no third-party scripts, no cookies and no stored IP addresses.",
        },
      ],
      stats: [
        { value: "6", label: "tools" },
        { value: "6", label: "shape types" },
        { value: "4", label: "export formats" },
        { value: "0", label: "accounts or uploads" },
      ],
      stack: [
        { layer: "frontend", tech: "React 19, TypeScript, Vite" },
        { layer: "rendering", tech: "custom SVG renderer and pointer-event interaction layer" },
        { layer: "state", tech: "Zustand" },
        { layer: "storage", tech: "Dexie (IndexedDB)" },
        { layer: "ui", tech: "Tailwind CSS v4, shadcn/ui (Base UI)" },
        { layer: "export", tech: "native SVG serialisation, canvas for raster, jsPDF for PDF" },
        { layer: "deployment", tech: "Vercel, with serverless functions for stock photo search and analytics" },
      ],
      features: [
        {
          title: "canvas",
          items: [
            "infinite canvas with an adaptive dot grid",
            "pan with Space or the middle mouse button, zoom with Ctrl/⌘ + scroll, pinch on touch",
            "layers, undo/redo, snapping guides and grouping",
            "artboards and slides with a presenter mode",
          ],
        },
        {
          title: "create",
          items: [
            "rectangle, ellipse, triangle, diamond, star and hexagon with fills, gradients, shadows and corner radius",
            "images from a file, drag and drop, paste or stock photo search",
            "icons from Lucide and Google Material Symbols",
            "pen, highlighter and eraser",
          ],
        },
        {
          title: "export & more",
          items: [
            "SVG, PNG, WEBP, PDF, or copy a PNG to the clipboard",
            "light and dark themes",
            "responsive layout for small screens",
            "keyboard shortcuts for every tool, duplicate, undo and nudge",
          ],
        },
      ],
      decisions: [
        {
          question: "why keep projects in the browser?",
          answer:
            "saving to IndexedDB removes the account and the upload in one move. the trade-off is that a project lives in one browser until it is exported.",
        },
        {
          question: "why a custom SVG renderer?",
          answer:
            "when the canvas is already SVG, exporting to SVG is serialisation, not a second drawing path, and the output stays vector.",
        },
        {
          question: "why a first-party analytics counter?",
          answer:
            "it gives me pageview and referrer numbers while keeping the promise that nothing is sent to third parties and no cookies are set.",
        },
      ],
      images: [
        {
          caption: "landing page — drag the shapes to try the editor",
          src: "/project-imgs/draftboard/draftboard.png",
        },
      ],
      demoUrl: "https://draftboard-delta.vercel.app",
    },
  },
  {
    name: "LaunchKit",
    kind: "full-stack · AI",
    description:
      "A free, MIT-licensed Next.js SaaS starter with auth, billing and an AI chat already connected. Better Auth sign-in, Prisma and PostgreSQL, Polar payments, Arcjet security and a streaming Gemini chat. Edit one config file and deploy.",
    image: "/project-imgs/launchkit/launchkit.png",
    placeholderText: "Next.js SaaS Starter",
    colorTheme: "rose",
    isCompleted: true,
    gitHub: "https://github.com/KuntalRathod/launchkit",
    liveLink: "https://launchkit-topaz.vercel.app",
    technologies: [
      { name: "Next.js", icon: <Icon icon="logos:nextjs-icon" className="size-5" /> },
      { name: "TypeScript", icon: <Icon icon="logos:typescript-icon" className="size-5" /> },
      { name: "Prisma", icon: <Icon icon="logos:prisma" className="size-5" /> },
      { name: "PostgreSQL", icon: <Icon icon="logos:postgresql" className="size-5" /> },
      { name: "Tailwind CSS", icon: <Icon icon="logos:tailwindcss-icon" className="size-5" /> },
      { name: "Gemini", icon: <Icon icon="logos:google-icon" className="size-5" /> },
    ],
  },
];
