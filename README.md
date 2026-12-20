<<<<<<< HEAD
# Junel Azares — Personal Portfolio

A modern, premium personal portfolio for **Junel Azares** (Business Analyst Intern at Tidewrk, LLC. · 4th Year BS Computer Science, Sorsogon State University).

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide icons**. Dark/light themes, Bento-grid sections, project detail modals, and fully responsive layouts.

## Run locally

Requires [Node.js](https://nodejs.org) 18+.

```bash
npm install
npm run dev      # development server (http://localhost:5173)
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build
```

## Updating content

All personal content lives in one file: **`src/data/content.ts`**

- Name, title, intro, status, and hero copy
- Email and GitHub/LinkedIn URLs — **replace the placeholders** (`hello@junelazares.dev`, `https://github.com/`, `https://www.linkedin.com/`) with real details
- Skills, five projects (including detail-modal text), experience, education, and services

Project-detail fields contain clearly marked amber “editable placeholder” items. Replace those with real features, outcomes, and your role as projects evolve — no outcomes were invented.

## Connecting the contact form

The form validates inputs and then opens the visitor's email client with a pre-filled message to the address in `content.ts` (`mailto:` flow — no fake “sent” state).

To receive submissions directly (recommended when going live):

1. Create a free endpoint at [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) and copy your endpoint/key.
2. In `src/components/Contact.tsx`, replace the `mailto:` block inside `handleSubmit` with a `fetch()` POST to your endpoint (include the validated `values`), then show the success message only after a confirmed response.
3. Optionally remove the helper note under the submit button.

## Project structure

```
src/
  data/content.ts        ← all editable personal content
  components/
    Navbar.tsx           ← nav, scroll progress, theme toggle, mobile menu
    Hero.tsx             ← hero + profile card + skills marquee
    About.tsx            ← Bento grid (intro, education, experience, interests)
    Skills.tsx           ← filterable skill categories
    Projects.tsx         ← project Bento grid
    ProjectVisual.tsx    ← hand-built mini UI previews per project
    ProjectModal.tsx     ← full project detail dialog
    Experience.tsx       ← experience + education timeline cards
    Services.tsx         ← services & capabilities
    Contact.tsx          ← validated contact form + copy-email
    Footer.tsx           ← footer + back-to-top
  App.tsx                ← theme state + page composition
```
