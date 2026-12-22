# ARCONS — Architects, Engineers & Valuers (Est. 1997)
### Minimal & Artistic Architectural Portfolio

A warm architectural minimalist portfolio website for **ARCONS**, celebrating nearly three decades of practice in Prayagraj under the leadership of Senior Architect & Valuer **Akhileshwar Singh** (B.Arch., M.E., C.O.A.) and the collaborative office team.

---

## Screenshots

### Hero Showcase (English & हिन्दी)
| English (`EN`) | Hindi (`हिन्दी`) |
| :---: | :---: |
| ![ARCONS Hero Section — English](docs/screenshots/01-hero.png) | ![ARCONS Hero Section — Hindi](docs/screenshots/08-hero-hindi.png) |

### Selected Works & Case Study Modal
| Filterable Projects Gallery | Project Detail Modal |
| :---: | :---: |
| ![Selected Works Gallery](docs/screenshots/02-projects.png) | ![MPVM Case Study Modal](docs/screenshots/03-project-modal.png) |

### Practice Philosophy & Disciplines
| Firm Ethos & Practice | Integrated Practice Disciplines |
| :---: | :---: |
| ![Firm Philosophy Section](docs/screenshots/04-philosophy.png) | ![Integrated Disciplines Section](docs/screenshots/05-disciplines.png) |

### 30-Year Heritage & Office Contact
| 1997 – Present Timeline | Office Coordinates & Inquiries |
| :---: | :---: |
| ![30 Years Heritage Timeline](docs/screenshots/06-heritage.png) | ![Office Contact Section](docs/screenshots/07-contact.png) |

---

## Key Features

- **Warm Architectural Minimalist Aesthetic**
  - Sandstone paper and warm earth tones (`#FAF9F6`, `#EAE4D9`, `#B45A38`, `#181715`).
  - Editorial typography pairing *Cormorant Garamond*, *Plus Jakarta Sans*, and *JetBrains Mono* (with *Noto Serif Devanagari* & *Noto Sans Devanagari* for Hindi).
  - Generous negative space, CAD crosshairs, and subtle grid textures.
- **Auto-Switching Scroll-Spy Navigation**
  - Header links (`01 Projects`, `02 Philosophy`, `03 Disciplines`, `04 Heritage`, `05 Contact`) automatically highlight as you scroll down the page.
- **Bilingual Switcher (`EN | हिन्दी`)**
  - Instant English/Hindi toggle in the header and mobile drawer, persisted in `localStorage` with curated architectural Hindi copy.
- **Hero Masterplan Showcase**
  - Interactive toggle between **Aerial Masterplan** and **Street Elevation** views of the *Maharishi Patanjali Vidya Mandir (MPVM)* academic campus.
- **Filterable Projects Gallery & Case Study Modal**
  - Filter across *All Projects*, *Institutional*, *Residential*, *Commercial*, and *Interiors*.
  - Clicking any project opens a detail modal with image thumbnails, scope of practice, design narrative, architectural highlights, and material palette.
- **Firm Philosophy ("A Collaborative Office")**
  - Reflects the collective office team (2–3 architects, structural draftsmen, and engineers) alongside Mr. Singh's leadership.
- **Integrated Disciplines**
  - Architectural Design, Structural Engineering, Interior Architecture, and Certified Property Valuation (institutional, commercial, residential, and civic commissions — excluding industrial plants).
- **30-Year Retrospective Timeline (1997 – Present)**
  - Key milestones from the firm's founding on Taskent Marg through landmark institutional campuses.
- **Direct Office Coordinates & Contact**
  - Clean two-column credentials and contact section with one-click call, email, and Google Maps links.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router) & React 18
- **Styling**: Tailwind CSS 3 (`npm run build` pre-compiles `public/assets/styles.css`)
- **Icons**: Lucide React
- **Animation**: Framer Motion
- **i18n**: Lightweight React Context (`src/context/LanguageContext.jsx` + `src/data/translations.js`)

---

## Project Structure

```text
├── docs/screenshots/          # README preview screenshots
├── public/assets/             # Logo, project renders & compiled stylesheet
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.jsx
    │   └── page.jsx
    ├── components/
    │   ├── Header.jsx         # Scroll-spy nav & EN/हिन्दी switcher
    │   ├── Hero.jsx           # Dual-view MPVM masterplan showcase
    │   ├── ProjectsGallery.jsx
    │   ├── ProjectModal.jsx
    │   ├── Philosophy.jsx
    │   ├── Disciplines.jsx
    │   ├── Heritage.jsx
    │   ├── ContactSection.jsx
    │   └── Footer.jsx
    ├── context/
    │   └── LanguageContext.jsx
    └── data/
        ├── firm.js
        ├── projects.js
        └── translations.js
```

---

## How to Add or Update Projects

All project data lives in [`src/data/projects.js`](src/data/projects.js):

1. Place your project images or drawings into `public/assets/`.
2. Add a new object to the `PROJECTS` array in `src/data/projects.js`:

```javascript
{
  id: "my-new-project",
  title: "Full Project Name",
  shortTitle: "Display Name",
  category: "Residential", // Institutional, Commercial, Residential, or Interiors
  categorySlug: "residential",
  year: "2024",
  location: "Prayagraj, Uttar Pradesh",
  client: "Client Name / Trust",
  scope: "Architecture & Structural Engineering",
  area: "6,000 sq.ft",
  featured: true,
  heroImage: "/assets/my-project.jpg",
  gallery: ["/assets/my-project.jpg"],
  tagline: "Short architectural summary sentence.",
  description: "Detailed narrative regarding daylight, circulation, materials, and form.",
  highlights: [
    "Key architectural feature 1",
    "Key structural feature 2"
  ],
  materials: [
    "Dholpur Stone",
    "Reinforced Concrete",
    "Teak Joinery"
  ]
}
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev
# Open http://localhost:3000

# Watch & rebuild Tailwind CSS (optional alongside dev)
npm run css

# Production build & start
npm run build
npm run start
```

### Deployment
- **Vercel**: Import this repository directly on [vercel.com](https://vercel.com) for automatic Next.js builds and HTTPS.
- **Static Export**: To host on GitHub Pages or Netlify static hosting, add `output: 'export'` to `next.config.js` and run `npm run build` to generate `out/`.

---

## Office Information

- **Firm**: ARCONS — Architects, Engineers, Interior Designers & Valuers (Est. 1997)
- **Address**: 49/G-7, Lotus Apartment, Taskent Marg, Prayagraj, UP, India
- **Phone**: +91 94152 14329
- **Email**: writetoarcons@gmail.com | arconsteam@gmail.com
