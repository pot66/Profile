# PORTFOLIO — Personal Portfolio Website

Personal Portfolio & Project Showcase website built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Devicon**, **Lucide React**, and **React Router DOM**. All portfolio content lives inside `src/data/*.json` so updating text, projects, skills, certificates, and contact channels requires zero component code edits.

---

## Tech Stack

- **Frontend:** React 19, Vite 6, React Router DOM
- **Styling:** Tailwind CSS v4 (Light & Dark Mode with `localStorage` persistence)
- **Icons:** Devicon (`devicon`) + Lucide React (`lucide-react`) via unified `TechIcon`
- **Animation:** Framer Motion
- **Deployment:** Vercel (`vercel.json` included)

---

## Project Structure

```text
├── public/
│   └── images/
│       ├── certificates/       # Certificate images
│       └── profile/            # Profile portrait (profile.jpg)
├── src/
│   ├── components/             # Reusable UI components (Navbar, Cards, Modals, TechIcon, SectionHeader)
│   ├── data/                   # JSON content + index.js barrel export
│   │   ├── profile.json
│   │   ├── projects.json
│   │   ├── skills.json
│   │   ├── education.json
│   │   ├── experience.json
│   │   ├── certificates.json
│   │   └── social-links.json
│   ├── hooks/                  # Custom hooks (useTheme, useScrollPosition, useActiveSection, useModalEffects)
│   ├── sections/               # Page sections (Hero, Projects, Skills, Experience, Certificates, Contact)
│   ├── styles/                 # Tailwind v4 setup & ambient background styling
│   ├── utils/                  # Constants (NAV_ITEMS, PROJECT_CATEGORIES), iconMap, and dataHelpers
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Local Development

> On Windows PowerShell where `npm.ps1` script execution is restricted, use `npm.cmd` and `npx.cmd`.

```bash
npm.cmd install
npm.cmd run dev
```

Build for production:

```bash
npm.cmd run build
npm.cmd run preview
```

---

## Quick Editing Guide (แก้ไขข้อมูลได้จากไฟล์เดียว)

1. **Profile & Home Intro (`src/data/profile.json`)**
   - Edit `brand`, `greeting`, `shortBio`, `education` (`degree`, `university`), `interests`, and `avatar`.
2. **Contact & Social Links (`src/data/social-links.json`)**
   - Set `"value"` for `email` / `phone` or `"url"` for `github` / external links. Empty channels stay hidden from clickable links.
3. **Projects (`src/data/projects.json`)**
   - Append a new object with `id`, `slug`, `title`, `category`, `categories`, `description`, `technologies`, `status`, `github`, `demo`, `overview`, `problemStatement`, `objectives`, `features`, `developmentProcess`, `challenges`, and `solutions`.
   - Category tabs are configured in `src/utils/constants.js` (`PROJECT_CATEGORIES`).
4. **Skills & Brand Icons (`src/data/skills.json`)**
   - Supports both **Devicon CSS classes** (e.g. `"devicon-react-original colored"`) and **Lucide icon names** (e.g. `"scan-eye"`) automatically via `src/components/TechIcon.jsx`.
5. **Education, Experience & Certificates (`src/data/education.json`, `src/data/experience.json`, `src/data/certificates.json`)**
   - Add timeline records or certificate objects and place corresponding images inside `public/images/certificates/`.

---

## Deploy on Vercel

1. Push this repository to GitHub (or GitLab / Bitbucket).
2. Import the repository on [Vercel](https://vercel.com) with the **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
3. Deploy — `vercel.json` handles SPA routing (`/projects/:slug`) and static asset caching automatically.
