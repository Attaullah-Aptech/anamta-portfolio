# Anamta Sajid — Developer Portfolio

A Classic Noir personal portfolio with a built-in ATS-friendly resume generator.
Built with **React 19 + TypeScript + Vite**, hand-written CSS (no UI framework), and inline SVG icons.

- One-page portfolio: Hero, About, Skills, Projects (filters + detail modal), Journey timeline, Contact
- Dark / light theme (remembers the choice, respects the system setting, no flash on load)
- Sticky nav with active-section highlight, scroll progress bar, back-to-top, mobile menu
- Scroll-reveal and entrance animations that switch off for `prefers-reduced-motion`
- `/resume/`: a printable, ATS-friendly resume page
- **Download PDF**: generates a real text-based PDF (selectable and parseable) in the browser
- Contact form with validation, a spam honeypot and a real email service (Web3Forms)
- SEO metadata injected into the static HTML at build time

---

## 1. Run it locally

Requirements: **Node.js 20+** (tested on Node 24).

```bash
npm install        # install dependencies
npm run dev        # start the dev server → http://localhost:5173
```

Other scripts:

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run build`     | Type-check, then build to `dist/`             |
| `npm run preview`   | Serve the production build locally            |
| `npm run typecheck` | TypeScript check only                         |

## 2. Edit your content: one file

**Everything** (site and resume) comes from [`src/data/profile.ts`](src/data/profile.ts).

- Any text in `[square brackets]` is a **placeholder**. On the site it shows with a dashed "draft" style; on the resume it keeps its brackets. Replace it with real information.
- Empty lists hide their section (e.g. `experience: []` hides Professional Experience).
- Leave a URL as `''` to hide that link.
- Add a proficiency indicator to a skill only if you want one: `{ name: 'Laravel', level: 'Intermediate' }`.

### Images

- **Profile photo:** put it in `public/` (e.g. `public/profile.webp`, portrait, about 800×1000) and set `photo: '/profile.webp'`.
- **Project screenshots:** put them in `public/projects/` (16:10, about 1600×1000, `.webp` or `.jpg`) and set `image: '/projects/pc-center.webp'`.

## 3. Contact form setup (Web3Forms, free)

Until you add a key, the form **does not pretend to send**. It says it isn't connected and opens the visitor's email app with the message pre-filled.

1. Go to <https://web3forms.com>, enter the email address that should receive messages, and copy the access key they send you.
2. Copy `.env.example` to `.env` and paste the key:
   ```
   VITE_WEB3FORMS_KEY=your-access-key
   ```
3. Restart `npm run dev`. The button now reads **Send Message** and submissions go to your inbox.
4. When deploying, add the same `VITE_WEB3FORMS_KEY` variable in your hosting dashboard (see below).

> The Web3Forms access key is designed to be public (it only allows sending *to* your inbox), so it's safe in front-end code.

## 4. Deploy

### Vercel (recommended)
1. Push this folder to a GitHub repository.
2. On <https://vercel.com> → **Add New Project** → import the repo. Settings come from [`vercel.json`](vercel.json) (Vite, `npm run build`, output `dist`, `/resume` redirect, asset caching and security headers), so leave the dashboard defaults as they are.
3. **Settings → Environment Variables**: add `VITE_WEB3FORMS_KEY`.
4. Deploy. Then put the live URL in `website:` in `profile.ts` (it adds canonical/OG tags and a Portfolio link on the resume) and push again.

### Netlify
Build command `npm run build`, publish directory `dist`, and add `VITE_WEB3FORMS_KEY` under Site settings → Environment variables.

### GitHub Pages
For a project site (`username.github.io/repo-name/`), build with the base path:
```bash
BASE_PATH=/repo-name/ npm run build
```
Then publish the `dist/` folder (e.g. with the `actions/deploy-pages` workflow). For a user site (`username.github.io`) a plain `npm run build` is fine.

## 5. Project structure

```
index.html              Portfolio entry (SEO tags filled in at build time)
resume/index.html       Printable resume entry
vite.config.ts          Multi-page build + SEO injection
public/                 favicon.svg, robots.txt, your images
src/
  data/profile.ts       ← ALL your content
  data/types.ts         Content model
  components/           Navbar, Hero, About, Skills, Projects, Journey, Contact, Footer…
  resume/model.ts       Shared resume model (used by the HTML page AND the PDF)
  resume/ResumePage.tsx Printable resume page
  resume/ResumePdf.tsx  PDF document (lazy-loaded on click)
  hooks/                Theme, scroll and reveal hooks
  lib/                  Placeholder helpers, PDF download
  styles/               global.css (design system), resume.css (print)
```

## 6. Resume notes

- One column, standard fonts, plain-text headings, no tables, icons or skill bars, so applicant tracking systems parse it cleanly.
- **Download PDF** creates `Anamta_Sajid_Resume.pdf` with selectable text. The PDF library (~460 KB gzipped) loads only on the first click, so it doesn't slow down the page.
- **Print** on `/resume/` → "Save as PDF" produces the same content as a fallback.
