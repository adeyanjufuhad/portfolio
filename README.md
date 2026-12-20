# 🎨 Adeyanju Fuhad — Developer Portfolio

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Simple Icons](https://img.shields.io/badge/Simple_Icons-Icons_Grid-111111?style=for-the-badge&logo=simple-icons&logoColor=white)](https://simple-icons.github.io/simple-icons/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **"Turning ambitious ideas into resilient code."**  
> A personal portfolio and digital craft space built by **Adeyanju Fuhad**, a Full Stack Developer based in Lagos, Nigeria. Designed with a distinctive creative-artsy aesthetic featuring tactile paper-grain textures, stickers, scrapbook polaroids, and interactive micro-interactions.

---

## 🌟 Highlights & Key Features

- **🛠️ Interactive Tech Stack & Languages Grid (`/`)**
  - Displays 20+ technologies and programming languages actively used in Fuhad's production and open-source projects.
  - Built with official SVG brand paths and hex colors from [simple-icons](https://github.com/simple-icons/simple-icons).
  - Category filter tabs: `All [20]`, `Languages [7]`, `Frameworks [4]`, `Backend [3]`, `Databases & DevOps [6]`.
  - Hover tooltips displaying project associations (`Sova`, `Edify`, `RepoSpec`, `Blaze`, `Kuza Store`, `AgroFinis`, etc.) and direct links to GitHub repositories.

- **📁 Searchable Project Collection (`/case-studies`)**
  - 32 case studies with the challenge, approach and results for each, searchable by name or technology and filterable by category.
  - Highlights include **Ṣòwò** (first place at OPEN//BUILD 2026: an AI sales assistant for WhatsApp vendors), **Canary** (AI agents that test business rules on every PR), **Astrolabe** (design-token drift checker in Go), **Sova** (second place at Devcenter Hacktober 2026: ajo and esusu savings circles on a tamper-evident ledger), **Kobo** (third place at GDG OAU Builders Jam 2026: an offline campus wallet that pays in airplane mode), **Edify** (SS1–SS3 exam prep), **CheckAm** (scam checker in English and Pidgin), **FastTrack** (loan pre-qualification) and **RepoSpec** (grounded repo context for AI coding assistants).

- **📖 Story & Journey (`/about`)**
  - Personal narrative chronicling the evolution from self-taught beginnings to full-stack engineering at Oasis Infobyte.
  - Real-world polaroids from tech events, including speaking and participating at the **2026 OAU GDG Build with AI** conference.
  - Interactive career timeline, philosophy, and tech toolbelt.

- **📬 Direct Gmail Contact System (`/contact`)**
  - Multi-step interactive message dispatch card.
  - Automated direct email delivery straight to **`adeyanjufuhad@gmail.com`** via FormSubmit AJAX API.
  - One-click **Gmail Web Compose (`Gmail ↗`)** shortcut pre-filling subject and recipient.
  - Express.js backend persistence and spam-protected honeypot fields.

- **🧪 Interactive Playground (`/playground`)**
  - Creative UI experiments, interactive canvas toys, and micro-interactions.

- **📄 Embedded Resume Viewer (`/resume`)**
  - Live in-browser resume viewer with instant PDF download option.

---

## 💻 Tech Stack & Tooling

### Frontend
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom design tokens (`--ca-ink`, `--ca-yellow`, `--ca-blue`, `--ca-magenta`, etc.)
- **Typography**: `DM Mono`, `Handjet`, `Inter`, `Just Me Again Down Here`
- **Icons**: [Lucide React](https://lucide.dev/) & [Simple Icons](https://simple-icons.github.io/simple-icons/)
- **Animations**: CSS Keyframes, SVG hand-drawn scribbles, Staggered text animations

### Backend & Services
- **Server**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- **Email Dispatch**: [FormSubmit](https://formsubmit.co/) AJAX integration routing directly to `adeyanjufuhad@gmail.com`
- **Data Persistence**: Local JSON message archival (`server/messages.json`)

---

## 📂 Project Structure

```text
portfolio/
├── public/                      # Static assets, resume PDF, and images
│   ├── images/                  # Event photos, project screenshots, polaroids
│   ├── Adeyanju_Fuhad_Resume.pdf # Official downloadable resume
│   └── icon.svg                 # Site favicon
├── server/                      # Lightweight Node/Express backend
│   ├── server.js                # Express API endpoints (/api/contact, /api/health)
│   └── messages.json            # Inquiry storage backup
├── src/
│   ├── components/              # Modular UI components
│   │   ├── Header.jsx           # Top sticky navigation bar & status pill
│   │   ├── Footer.jsx           # Clean footer with social links & copyright
│   │   ├── TechStackGrid.jsx    # Interactive Simple Icons technology grid
│   │   ├── ProjectCard.jsx      # Project preview card with tags & links
│   │   ├── Polaroid.jsx         # Scrapbook polaroid photo component
│   │   └── ...                  # Custom stickers, badges, animations
│   ├── data/
│   │   ├── portfolioData.js     # Centralized bio, experience, and project data
│   │   └── techStackIcons.js    # Simple-icons SVG definitions and metadata
│   ├── pages/                   # Application routes
│   │   ├── Home.jsx             # Hero section, tech grid, featured projects
│   │   ├── About.jsx            # Developer story, polaroids, journey timeline
│   │   ├── CaseStudy.jsx        # Deep dive into engineering solutions
│   │   ├── Playground.jsx       # Interactive sandbox & experiment showcase
│   │   ├── Resume.jsx           # In-browser resume viewer & download
│   │   └── Contact.jsx          # Multi-step contact form with Gmail dispatch
│   ├── App.jsx                  # Main router setup & layout
│   ├── index.css                # Creative-artsy design tokens & utilities
│   └── main.jsx                 # React DOM mount point
├── .gitignore                   # Ignored files (node_modules, dist, secrets)
├── package.json                 # Project dependencies & scripts
├── tailwind.config.js           # Tailwind typography, colors, and shadows
└── vite.config.js               # Vite configuration and API proxy
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/adeyanjufuhad/portfolio.git
cd portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Locally in Development Mode
You can run both the Vite frontend and the Express backend simultaneously:

```bash
# Terminal 1: Run Vite client (http://localhost:3000)
npm run dev

# Terminal 2: Run Express server (http://localhost:3001)
npm run server
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

### 4. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory, ready to deploy to [Vercel](https://vercel.com/), [Netlify](https://netlify.com/), or [GitHub Pages](https://pages.github.com/).

---

## 🏆 Featured Projects

| Project | Description | Stack | Links |
| :--- | :--- | :--- | :--- |
| **Ṣòwò** | AI sales assistant for WhatsApp vendors that haggles to a hidden floor price. **1st place, OSCA Ile-Ife OPEN//BUILD 2026.** | Next.js, FastAPI, PostgreSQL, Qwen3 | [GitHub](https://github.com/adeyanjufuhad/sowo) |
| **Canary** | AI agents that try to break your team's business rules on every pull request. Built for Flip the Switch 2026. | Next.js, Node.js, Claude Code, Switch | [GitHub](https://github.com/adeyanjufuhad/canary) |
| **Astrolabe** | Go CLI and GitHub Action that flags UI values drifting from your design tokens. | Go, Chrome DevTools Protocol | [GitHub](https://github.com/adeyanjufuhad/astrolabe) |
| **Sova** | Record keeper for ajo, esusu and adashe savings circles with a commit-reveal draw and SHA-256 ledger. 2nd place at Devcenter Hacktober 2026. | Flutter, Node.js, PostgreSQL | [GitHub](https://github.com/adeyanjufuhad/Sova) |
| **Edify** | Weekly lessons, self-marking practice and CBT tests for SS1–SS3 students. | Next.js, TypeScript, Neon | [GitHub](https://github.com/adeyanjufuhad/Edify) |
| **CheckAm** | Free scam checker for Nigerian messages, links and screenshots, in English and Pidgin. | JavaScript, PWA, Tesseract.js | [GitHub](https://github.com/adeyanjufuhad/CheckAm) |
| **FastTrack** | Five-minute onboarding and loan pre-qualification for Nigerian lenders. | Flutter, Neon, Node.js, Gemini | [GitHub](https://github.com/adeyanjufuhad/FastTrack) |
| **RepoSpec** | Turns a GitHub repo into reviewable context for AI coding assistants. | Next.js, TypeScript | [GitHub](https://github.com/adeyanjufuhad/RepoSpec) |
| **Blaze** | Pizza ordering platform with a custom pizza builder and real-time order tracking. | React, Node.js, MongoDB, Socket.io | [GitHub](https://github.com/adeyanjufuhad/Blaze) |
| **Kuza Store** | Accessible monochrome streetwear storefront with a persistent cart. | Next.js, TypeScript, Tailwind CSS | [GitHub](https://github.com/adeyanjufuhad/kuza-store) |


---

## 📬 Contact & Connect

Feel free to reach out for full-time opportunities, consulting, or engineering collaborations:

- **Portfolio**: [fuhad-adeyanju.vercel.app](https://fuhad-adeyanju.vercel.app)
- **GitHub**: [@adeyanjufuhad](https://github.com/adeyanjufuhad)
- **LinkedIn**: [linkedin.com/in/adeyanju-fuhad-206802320](https://www.linkedin.com/in/adeyanju-fuhad-206802320/)
- **X / Twitter**: [@AdeyanjuFuhad](https://x.com/AdeyanjuFuhad)
- **Email**: [adeyanjufuhad@gmail.com](mailto:adeyanjufuhad@gmail.com)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
