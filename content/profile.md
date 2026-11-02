# Kuntal Rathod: profile

This file is the hand-written part of the `/profile` page. The page also adds
experience, projects, skills, education and contact details automatically from
the site's own data, so don't repeat those here. Write the things only you
know. Everything in this file is public.

Edit the lines below, and delete the HTML comments (`<!-- ... -->`) once a
section is filled in. Sections you leave out simply won't appear.

## About

I'm a full-stack developer working mainly with React, Next.js, Node.js,
TypeScript and SQL. At work I build enterprise financial and operational
software. On my own time I build and ship complete products: PayNudge, PaperKit
and FreshKart, each one built solo, from the requirements to a deployed app.

I like taking an idea from a rough requirement to something working and live:
the data model, the API, the interface, and the parts in between like payments,
email, PDFs or an AI pipeline. I'm currently exploring AI-assisted development
and modern application architecture more deeply.

<!-- Optional: add 1 or 2 sentences in your own voice about how you got into
programming and what kind of problems you enjoy most. -->

## Looking for

SDE-1 roles in product or full-stack engineering. I'm comfortable on either
side of the stack, so a frontend-heavy or a backend-heavy team both work for me.

Based in Rajkot, Gujarat, and open to relocating anywhere in India, including
onsite roles. The site shows "available for work".

<!-- Optional: add remote/hybrid preference, company stage you like, and your
notice period if you want to share it. -->

## How I work

- I plan the structure before I write code: the schema, the API shape and the
  data flow. Then I use tools like Claude or Cursor to move through it quickly.
- When something breaks, I read the logs first, add console output if the logs
  aren't enough, and use a debugger if it's still unclear. I ask an AI tool once
  I've narrowed down where the problem actually is.
- I use AI tools to go faster, not to skip understanding. I want to be able to
  explain every line that ships.
- I keep business rules as small, pure functions so they're easy to test. In
  PayNudge, the escalation and validation logic is covered by 380+ automated
  tests, including property-based tests with fast-check.
- For anything risky, I put a person in the loop. In PayNudge the AI drafts each
  follow-up email, and nothing is sent until the user approves it.

## Strengths

- **Owning a product end to end.** PayNudge, PaperKit and FreshKart were each
  built solo, covering product decisions, backend, frontend and deployment.
- **Testing business logic.** PayNudge has 380+ automated tests, with
  property-based tests that run thousands of random inputs against the rules.
- **Financial and workflow backends.** At ThinkerSky I build multi-currency
  workflows (forward contracts, MTM calculations, daily accruals, settlements)
  with transactional integrity and audit logging.
- **Learning unfamiliar tools quickly.** I picked up a LangGraph-based AI
  pipeline for PayNudge and client-side WebAssembly PDF processing for PaperKit
  and got productive in both without stalling.
- **Thinking about the user's problem first.** Each case study on this site
  starts with the problem and explains why I chose one approach over another.

## What I'm learning now

AI-assisted development and modern application architecture, and how to use
them to build and ship faster while still understanding what I ship.

## FAQ

### What have you shipped?
Three products, all built solo. PayNudge (live) drafts invoice follow-up emails
with AI and waits for the user to approve each one. PaperKit (live) is 34 PDF
tools that run entirely in the browser, with no uploads. FreshKart (live) is a
MERN grocery platform with Stripe checkout, a guest cart that merges on login,
and an admin dashboard. Each has a case study on this site.

### Which project should I look at first?
PayNudge. It shows the most: a backend with row-level security, an AI pipeline
with retries, business rules covered by 380+ tests, and a full interface.

### Are you open to relocating?
Yes, anywhere in India, onsite roles included. I'm based in Rajkot, Gujarat.

### Are you more frontend or backend?
Full-stack. At work I build both the React interfaces and the Node.js and SQL
backends. My side projects cover both too, so I'm comfortable in either a
frontend-heavy or a backend-heavy role.

### How do you use AI tools when you code?
To move faster, after the structure is planned. I plan the schema, API and data
flow first. When debugging I check logs and use a debugger first, and bring in an
AI tool once I know where the problem is. I make sure I understand the code I
ship.

### How do you test your work?
For business rules I write small pure functions and test them heavily. PayNudge
uses Vitest and fast-check for property-based tests, which run thousands of
random inputs instead of a handful of examples.

<!-- Add more questions you actually get asked, such as: How soon can you start?
What kind of team do you work best in? Keep each answer to 1 to 3 sentences and
only write what you're happy to stand behind. -->

<!-- ## Outside work
Optional: interests and hobbies, anything that makes you a person. -->
