# Portfolio Specification — Sumit Sinha

## 1. Visual System & Reference Aesthetic
- **Tech Stack:** Pure static HTML5, CSS3, and Vanilla JavaScript (zero frameworks, zero build step).
- **Theme:** Editorial dark mode with deep purple-black ambient radial gradients (`#09080d` base, `#130d1f` / `#1d1135` soft ambient glows), subtle animated starfield/noise grain overlay, `#f4f3f8` primary text, `#9a96ab` secondary text, `#a855f7` / `#c084fc` purple accent, and crisp `1px solid rgba(255,255,255,0.08)` hairline borders.
- **Typography (Google Fonts):**
  - Display / Headlines: `Instrument Serif` or `Cormorant Garamond` (large, tight line-height, italicized accent words with a subtle purple underline).
  - UI / Body: `Plus Jakarta Sans` or `Inter`.
  - Metadata / Labels: Uppercase, tracked-out small caps (`0.72rem`, `letter-spacing: 0.1em`).
- **Interactions:**
  - Include `js/bubble-cursor.js` on every page (desktop bubble trail, respects `prefers-reduced-motion`). Do not modify `js/bubble-cursor.js`.
  - Smooth stepped page-transition overlay when navigating between HTML pages.
  - Scroll reveal fade-up animations using `IntersectionObserver`.

## 2. Shared Navigation & Footer (All 4 Pages)
- **Navbar (Sticky, subtle glass blur on scroll):**
  - **Top-Left:** `Sumit Sinha` (links to `index.html`, bold) + `Skills` (`index.html#skills`), `Works` (`work.html`), `Achievements` (`index.html#achievements`), `Event Operations` (`index.html#events`). Keep all labels `white-space: nowrap` with clean spacing; collapse into a sleek full-screen drawer menu on mobile (`< 900px`).
  - **Top-Right:** `About` (`about.html`) + white pill button `Get in touch` (`contact.html`).
- **Giant Footer (All pages):**
  - Massive serif clickable email: `connectsumitsinha@gmail.com` (with one-click copy-to-clipboard toast + `mailto:` option).
  - Bottom bar: Copyright `© 2026 Sumit Sinha` + links for `LinkedIn`, `X (Twitter)`, `GitHub`, and `Resume`.

## 3. Page 1: Home (`index.html`)
- **Hero Section:**
  - Large serif headline: `Engineer & Builder based in` *`India.`* `Crafting full-stack software, agentic AI workflows, IoT hardware, and visual design.`
  - 2x2 Metadata Grid (bottom-left):
    - **BASED:** Kalyani, West Bengal, India
    - **FOCUS:** Agentic AI, Machine Learning, IoT & Design
    - **CORE STACK:** Python, C, Adobe Photoshop, Figma
    - **OPEN FOR:** 🟢 Internships, Collaborations & Ambassadorships
  - Hero Portrait (bottom-right): `assets/portrait.jpg` with subtle hover scale and purple-black frame vignette (graceful fallback placeholder if missing).
- **Selected Works Preview:**
  - Staggered 2-column showcase of top 4 projects (HeimDall, AgroSmart AI, Drone-Based 3D Mapping & Geospatial AR, Solar-Powered Autonomous Robotic Car) + `View all works →` button linking to `work.html`. Clicking any card opens the shared Project Detail Modal.
- **Skills / Toolsets Section (`#skills`):**
  - Numbered 4-column editorial grid (`01` to `04`):
    - **01 / Languages:** Python, C, C++, Java, HTML, CSS, JavaScript
    - **02 / AI, ML & Frameworks:** LangChain, LangGraph, OpenCV (YuNet, SFace), Flask, Streamlit, Google Gemini API, ReportLab, Next.js, FastAPI
    - **03 / Tools, Cloud & Hardware:** Git, GitHub, Google Cloud Platform, Vercel, Cursor IDE, VS Code, n8n, Replit, Arduino IDE, Pixhawk/ArduPilot
    - **04 / Design & Core:** Adobe Photoshop, Adobe Premiere Pro, Figma, Canva, Data Structures & Algorithms, Agentic AI Workflows, Computer Vision, REST APIs, Open-Source Development
  - **Skills Logo Grid (Directly below the 4 numbered columns):**
    - Clean responsive grid row of dark glassmorphic square/pill tiles (`rgba(255,255,255,0.03)` background, `1px solid rgba(255,255,255,0.08)` border, subtle purple glow + lift on hover).
    - Use crisp white/monochrome SVG icons via `https://cdn.simpleicons.org/<slug>/e4e4f0` (with Devicon CDN fallback where needed) and a tiny label below each icon.
    - Arrange in logical order (Languages -> AI/ML & Frameworks -> Cloud, Dev & Hardware -> Design):
      - **Languages:** Python, C, C++, Java, HTML5, CSS3, JavaScript
      - **AI/ML & Frameworks:** LangChain, OpenCV, Flask, Streamlit, Google Gemini, Next.js, FastAPI
      - **Tools, Cloud & Hardware:** Git, GitHub, Google Cloud, Vercel, VS Code, n8n, Replit, Arduino
      - **Design:** Adobe Photoshop, Adobe Premiere Pro, Figma, Canva
- **Achievements Section (`#achievements`):**
  - Editorial list/cards with rank badge, title, issuer, and year:
    1. **6th Place (out of 163 Teams)** — *Journey to Mastery*, Dev Community KGEC (Team Clan Raijin with HeimDall) · 2026
    2. **1st Prize** — *Intra-School Debate Competition*, Eastern Coalfields Limited (Vigilance Awareness Week) · Nov 2022
    3. **3rd Position** — *Inter-School Word Game Competition*, Sahodaya School Complex (WB Chapter) · Oct 2021
    4. **19th State Rank (56th East Zone, 93.07%)** — *International Olympiad of Science*, Silverzone Olympiads · Jan 2021
    5. **2nd District & 1st School Rank** — *Vidyarthi Vigyan Manthan (VVM)*, VIBHA, NCERT & Vigyan Prasar · Nov 2020
    6. **30th State Rank** — *NASTA*, CSIR-KAMP · Jan 2020
    7. **Winner** — *4th BRICSMATH International Mathematics Competition*, FICCI & AIM (NITI Aayog) · Jan 2020
- **Event Operations Section (`#events`):**
  - Interactive editorial rows (hovering on desktop smoothly reveals the matching event poster/photo from `assets/events/`):
    1. **MLH Hacktoberfest @ KGEC** (Oct 2026) — Organizer, Sponsorship & Community Management. 415+ registrations, 75/85 selected attendees checked in; executed end-to-end in 2 weeks.
    2. **Binary & Zyro Hackathons** (2026–2027) — Organizer & Sponsorship Coordinator for Binary (KGEC's flagship software hackathon) and Zyro (West Bengal's first hardware-focused hackathon).
    3. **Road to Open Source: Just Fork It** (Nov 2026) — Organizer (GDGoC KGEC x KeyGEnCoders). 80+ participants; featured Ankit Kurmi (SRE @ RedHat).
    4. **The Science of Trustless Systems** (Nov 2026) — Organizer (Dev Community KGEC x Dept. of CSE). 50+ participants; featured Nibir Pal (Principal Engineer, Fairblock Inc).

## 4. Page 2: Works (`work.html`)
- **Filter Pills:** `All`, `Agentic AI`, `AI/ML`, `IoT`, `Graphics Design` (smooth JS filtering without page reload).
- **Staggered 2-Column Project Grid** + **Slide-Over Detail Modal** (opens on card click with summary, architecture/highlights, tech stack pills, live/GitHub links, and for Graphics Design collections: a masonry image gallery scanning all images in its `assets/design/` subfolder with full-screen click-to-zoom lightbox).
- **Projects Data:**
  1. **AgroSmart AI** `[Agentic AI]` — Software-first irrigation optimizer aligned with UN SDGs 2 & 6. Uses a LangGraph stateful agentic engine + Open-Meteo API to compute soil evapotranspiration and dynamic watering schedules without farm hardware. Stack: Python, LangChain, LangGraph, Open-Meteo API, Streamlit.
  2. **HeimDall** `[AI/ML]` — Unified company management & AI contract intelligence platform with 4 server-enforced role-based dashboards (Employee, Manager, HR, Executive). Extracts contract obligations/deadlines via Gemini API and automates task creation. Stack: Next.js 15, React 19, Neon PostgreSQL, Prisma 6, Auth.js, Tailwind CSS 4, Gemini API, Vercel. Live: `https://heim-dall-10.vercel.app/` | GitHub: `https://github.com/Paradoxankan/HeimDall`
  3. **Drone-Based 3D Mapping & Geospatial AR** `[IoT]` — Autonomous GPS drone photogrammetry pipeline recreating real-world locations (e.g., KGEC campus) as interactive 3D models anchored in smartphone AR. Stack: Pixhawk, ArduPilot, MAVLink, WebODM, Blender, FastAPI, PostgreSQL + PostGIS, Unity, ARCore Geospatial API.
  4. **Solar-Powered Autonomous Robotic Car** `[IoT]` — Solar-hybrid 4WD call-and-navigate rover on Arduino UNO Q (dual-brain Qualcomm Dragonwing + STM32). Uses dual 180° servo-mounted ultrasonic sensors for 360° obstacle avoidance and shortest-path navigation to a remote call button. Stack: Arduino UNO Q, C/C++, Ultrasonic Sensors, Servo Motors, Solar Charge Controller.
  5. **Campus Event Branding & Posters** `[Graphics Design]` — Collection of event posters, banners, and promotional graphics for KGEC tech events and seminars. Tools: Adobe Photoshop, Figma. Folder: `assets/design/posters/` (Gallery modal + lightbox).
  6. **KGEC Training & Placement Brochure 2026–27** `[Graphics Design]` — Official editorial placement brochure designed for KGEC's Training & Placement Cell. Tools: Figma, Adobe Photoshop. Folder: `assets/design/tnp-brochure/` (Gallery modal + lightbox).
  7. **Binary 2027 & Zyro 2027 Sponsorship Brochures** `[Graphics Design]` — Led design teams to craft sponsorship decks and brochures for KGEC's flagship software and hardware hackathons. Tools: Figma, Adobe Photoshop. Folder: `assets/design/hackathons/` (Gallery modal + lightbox).

## 5. Page 3: About (`about.html`)
- **Headline:** Building at the intersection of *code, hardware,* and *visual craft.*
- **Bio:** I’m Sumit Sinha, a Computer Science & Engineering sophomore at Kalyani Government Engineering College (KGEC), West Bengal. I build across the full stack—from autonomous AI agents and ML pipelines to Arduino-powered IoT systems and editorial graphic design. Outside of shipping projects, I help organize campus hackathons, robotics events, and developer workshops.
- **Wide Photo:** `assets/about-wide.jpg` (graceful fallback placeholder if missing).
- **Experience & Communities (Editorial hairline-divided list, above "Beyond Screens"):**
  1. **Intern — DEV Community, KGEC** | *Jun 2026 – Present* · On-site (Kalyani)
     - Focus: C, Python & community development
  2. **Intern — KGEC Robotics Society** | *Jun 2026 – Present* · On-site (Kalyani)
     - Focus: Artificial Intelligence (AI) & Machine Learning
  3. **Intern — I'mposter, KGEC** | *Apr 2026 – Present* · On-site (Kalyani)
     - Focus: Figma, Adobe Premiere Pro & visual design
- **Beyond Screens (3-column editorial section):**
  - **Training & Discipline:** Four evenings a week at the gym—stepping away from terminals and circuits to focus on consistency, strength, and resetting my head after long build sessions.
  - **Photography & Visual Exploration:** Experimenting with framing, lighting, and everyday street/campus shots, while drawing inspiration from Cubism, collage art, and print magazines to sharpen my design eye.
  - **Gaming & Exploring with Friends:** Unwinding with fast-paced games like *Asphalt 8* and *Shadow Fight 2*, or taking quick train trips and late-evening chai breaks around Kalyani with friends.

## 6. Page 4: Get in Touch (`contact.html`)
- **Split 2-Column Layout:**
  - **Left Column:** Editorial headline (`Let's build something` *`meaningful.`*) + direct links:
    - Email: `connectsumitsinha@gmail.com`
    - LinkedIn: `https://www.linkedin.com/in/sinha-sumit`
    - X (Twitter): `https://x.com/sinha_sumit` *(verify exact handle)*
    - GitHub: `https://github.com/Sumit10Sinha`
  - **Right Column:** Minimal bottom-bordered contact form (`Name`, `Email`, `Subject`, `Message`, hidden `botcheck` honeypot checkbox for spam protection, and white pill `Send message` button) wired to **Web3Forms** (`https://api.web3forms.com/submit`) via `fetch()` with inline success/error feedback and a placeholder `YOUR_WEB3FORMS_ACCESS_KEY`.