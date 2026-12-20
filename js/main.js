/* ==========================================================================
   Sumit Sinha — Editorial Portfolio Main Script
   Pure Vanilla JS | Zero Dependencies | Leaves js/bubble-cursor.js untouched
   ========================================================================== */

(() => {
  'use strict';

  const EMAIL_ADDRESS = 'connectsumitsinha@gmail.com';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ------------------------------------------------------------------------
     1. Project Catalog (Matches SPEC.md)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'agrosmart-ai',
      title: 'AgroSmart AI',
      category: 'Agentic AI',
      year: '2026',
      monogram: 'AS',
      image: 'assets/projects/agrosmart-ai.jpg',
      summary:
        'Software-first irrigation optimizer aligned with UN SDGs 2 & 6. Uses a LangGraph stateful agentic engine and live Open-Meteo weather data to compute soil evapotranspiration and dynamic watering schedules without farm hardware.',
      highlights: [
        'Stateful LangGraph agentic workflow combining weather forecasts, crop coefficients, and soil moisture memory.',
        'Real-time evapotranspiration modeling powered by the Open-Meteo API for zero-hardware deployment.',
        'Generates adaptive irrigation schedules aligned with UN SDG 2 (Zero Hunger) and SDG 6 (Clean Water).',
        'Interactive Streamlit dashboard designed for clear schedule visibility and scenario testing.',
      ],
      stack: ['Python', 'LangChain', 'LangGraph', 'Open-Meteo API', 'Streamlit'],
      liveUrl: '',
      githubUrl: '',
      galleryFolder: '',
    },
    {
      id: 'heimdall',
      title: 'HeimDall',
      category: 'AI/ML',
      year: '2026',
      monogram: 'HD',
      image: 'assets/projects/heimdall.jpg',
      summary:
        'Unified company management & AI contract intelligence platform with 4 server-enforced role-based dashboards (Employee, Manager, HR, Executive). Extracts contract obligations and deadlines via Gemini API and automates task creation.',
      highlights: [
        'Four strictly server-enforced role-based workspaces: Employee, Manager, HR, and Executive.',
        'Automated contract ingestion using Google Gemini API to extract clauses, obligations, and critical deadlines.',
        'Converts parsed contract intelligence directly into trackable workflow tasks and alerts.',
        'Built with Next.js 15, React 19, Prisma 6 on Neon PostgreSQL, Auth.js, and Tailwind CSS 4.',
        'Secured 6th Place out of 163 teams at Journey to Mastery (Dev Community KGEC) with Team Clan Raijin.',
      ],
      stack: [
        'Next.js 15',
        'React 19',
        'Neon PostgreSQL',
        'Prisma 6',
        'Auth.js',
        'Tailwind CSS 4',
        'Gemini API',
        'Vercel',
      ],
      liveUrl: 'https://heim-dall-10.vercel.app/',
      githubUrl: 'https://github.com/Paradoxankan/HeimDall',
      galleryFolder: '',
    },
    {
      id: 'drone-3d-mapping',
      title: 'Drone-Based 3D Mapping & Geospatial AR',
      category: 'IoT',
      year: '2026',
      monogram: '3D',
      image: 'assets/projects/drone-3d-mapping.jpg',
      summary:
        'Autonomous GPS drone photogrammetry pipeline recreating real-world locations (e.g., KGEC campus) as interactive 3D models anchored accurately in smartphone AR.',
      highlights: [
        'Autonomous mission planning and flight telemetry over Pixhawk, ArduPilot, and MAVLink.',
        'Photogrammetry reconstruction pipeline using WebODM and post-processing optimization in Blender.',
        'Geospatial backend built with FastAPI and PostgreSQL + PostGIS for spatial coordinate indexing.',
        'Mobile AR visualization powered by Unity and ARCore Geospatial API for real-world anchor alignment.',
      ],
      stack: [
        'Pixhawk',
        'ArduPilot',
        'MAVLink',
        'WebODM',
        'Blender',
        'FastAPI',
        'PostgreSQL + PostGIS',
        'Unity',
        'ARCore Geospatial API',
      ],
      liveUrl: '',
      githubUrl: '',
      galleryFolder: '',
    },
    {
      id: 'solar-robotic-car',
      title: 'Solar-Powered Autonomous Robotic Car',
      category: 'IoT',
      year: '2026',
      monogram: 'SR',
      image: 'assets/projects/solar-robotic-car.jpg',
      summary:
        'Solar-hybrid 4WD call-and-navigate rover on Arduino UNO Q (dual-brain Qualcomm Dragonwing + STM32). Uses dual 180° servo-mounted ultrasonic sensors for 360° obstacle avoidance and shortest-path navigation to a remote call button.',
      highlights: [
        'Dual-brain hardware architecture pairing Qualcomm Dragonwing and STM32 on Arduino UNO Q.',
        'Dual 180° servo-mounted ultrasonic arrays achieving continuous 360° obstacle detection and mapping.',
        'Shortest-path autonomous routing toward a remote wireless call button trigger.',
        'Solar-hybrid power delivery regulated by an integrated solar charge controller for extended runtime.',
      ],
      stack: ['Arduino UNO Q', 'C/C++', 'Ultrasonic Sensors', 'Servo Motors', 'Solar Charge Controller'],
      liveUrl: '',
      githubUrl: '',
      galleryFolder: '',
    },
    {
      id: 'campus-posters',
      title: 'Campus Event Branding & Posters',
      category: 'Graphics Design',
      year: '2026',
      monogram: 'CP',
      image: 'assets/projects/campus-posters.jpg',
      summary:
        'Collection of event posters, banners, and promotional graphics crafted for KGEC tech events, hackathons, and developer seminars.',
      highlights: [
        'Cohesive editorial typography, grid hierarchy, and dark/high-contrast visual identity systems.',
        'Delivered social banners, stage backdrops, print posters, and event announcement creatives.',
        'Rapid iteration workflow across Adobe Photoshop and Figma for fast campus release cycles.',
      ],
      stack: ['Adobe Photoshop', 'Figma'],
      liveUrl: '',
      githubUrl: '',
      galleryFolder: 'assets/design/posters/',
    },
    {
      id: 'tnp-brochure',
      title: 'KGEC Training & Placement Brochure 2026–27',
      category: 'Graphics Design',
      year: '2026–27',
      monogram: 'TP',
      image: 'assets/projects/tnp-brochure.jpg',
      summary:
        "Official editorial placement brochure designed for KGEC's Training & Placement Cell, built for clarity, institutional polish, and recruiter readability.",
      highlights: [
        'Structured multi-page editorial layout presenting academic highlights, statistics, and recruiter details.',
        'Print-ready typography, consistent spacing rhythm, and disciplined data visualization.',
        'Crafted collaboratively in Figma and finished with custom imagery treatments in Adobe Photoshop.',
      ],
      stack: ['Figma', 'Adobe Photoshop'],
      liveUrl: '',
      githubUrl: '',
      galleryFolder: 'assets/design/tnp-brochure/',
    },
    {
      id: 'hackathon-brochures',
      title: 'Binary 2027 & Zyro 2027 Sponsorship Brochures',
      category: 'Graphics Design',
      year: '2026–27',
      monogram: 'BZ',
      image: 'assets/projects/hackathon-brochures.jpg',
      summary:
        "Led design teams to craft sponsorship decks and brochures for Binary (KGEC's flagship software hackathon) and Zyro (West Bengal's first hardware-focused hackathon).",
      highlights: [
        'Art-directed distinct visual identities separating software-focused Binary and hardware-focused Zyro.',
        'Designed clear sponsorship tier matrices, audience reach metrics, and partner value propositions.',
        'Coordinated student design contributors to deliver cohesive print and digital PDF decks on deadline.',
      ],
      stack: ['Figma', 'Adobe Photoshop'],
      liveUrl: '',
      githubUrl: '',
      galleryFolder: 'assets/design/hackathons/',
    },
  ];

  const PROJECT_MAP = new Map();
  PROJECTS.forEach((project) => PROJECT_MAP.set(project.id, project));

  // Optional friendly ID aliases
  const PROJECT_ALIASES = {
    'agrosmart': 'agrosmart-ai',
    'heim-dall': 'heimdall',
    'drone-mapping': 'drone-3d-mapping',
    'drone-based-3d-mapping': 'drone-3d-mapping',
    'solar-car': 'solar-robotic-car',
    'solar-powered-autonomous-robotic-car': 'solar-robotic-car',
    'posters': 'campus-posters',
    'campus-event-branding': 'campus-posters',
    'tnp': 'tnp-brochure',
    'kgec-tnp-brochure': 'tnp-brochure',
    'hackathons': 'hackathon-brochures',
    'binary-zyro': 'hackathon-brochures',
  };

  function getProjectById(id) {
    if (!id) return null;
    const normalized = String(id).trim().toLowerCase();
    return PROJECT_MAP.get(normalized) || PROJECT_MAP.get(PROJECT_ALIASES[normalized]) || null;
  }

  /* ------------------------------------------------------------------------
     2. Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createFallbackNode(label, monogram = 'SS') {
    const fallback = document.createElement('div');
    fallback.className = 'media-fallback';
    fallback.setAttribute('aria-hidden', 'true');
    fallback.innerHTML = `
      <span class="media-fallback-monogram">${escapeHtml(monogram)}</span>
      <span class="media-fallback-label">${escapeHtml(label || 'Preview coming soon')}</span>
    `;
    return fallback;
  }

  function applyImageFallback(img) {
    if (!img || img.dataset.fallbackApplied === 'true') return;

    // Try alternate CDN src first (e.g., SimpleIcons -> Devicon fallback)
    const altSrc = img.dataset.fallbackSrc;
    if (altSrc && img.dataset.altSrcTried !== 'true') {
      img.dataset.altSrcTried = 'true';
      img.src = altSrc;
      return;
    }

    img.dataset.fallbackApplied = 'true';

    // Special compact fallback for skill logo tiles
    if (img.closest('.skill-logo-tile')) {
      const tile = img.closest('.skill-logo-tile');
      const labelText =
        tile.querySelector('.skill-logo-label')?.textContent?.trim() || img.alt || 'TS';
      const badge = document.createElement('span');
      badge.className = 'skill-logo-fallback';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = labelText
        .replace(/[^A-Za-z0-9+# ]/g, '')
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0] || '')
        .join('')
        .toUpperCase()
        .slice(0, 2) || '•';
      img.replaceWith(badge);
      return;
    }

    // Standard editorial fallback inside a positioned frame
    const container = img.closest(
      '.hero-portrait, .about-photo-wrap, .project-media, .modal-hero-media, .event-preview, [data-media-frame]'
    );
    if (container && !container.querySelector('.media-fallback')) {
      img.style.opacity = '0';
      img.style.pointerEvents = 'none';
      const fallbackLabel = img.dataset.fallbackLabel || img.alt || 'Visual preview';
      const monogram =
        img.dataset.fallbackMonogram ||
        fallbackLabel
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0])
          .join('')
          .toUpperCase()
          .slice(0, 2) ||
        'SS';
      container.appendChild(createFallbackNode(fallbackLabel, monogram));
    } else {
      img.style.display = 'none';
    }
  }

  function initImageFallbacks(root = document) {
    const imgs = root.querySelectorAll(
      'img[data-fallback], img[data-fallback-src], .hero-portrait img, .about-photo-wrap img, .project-media img, .skill-logo-tile img'
    );
    imgs.forEach((img) => {
      img.addEventListener('error', () => applyImageFallback(img));
      if (img.complete && img.naturalWidth === 0) {
        applyImageFallback(img);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Subtle Animated Starfield Layer
     ------------------------------------------------------------------------ */
  function initStarfield() {
    if (prefersReducedMotion) return;
    if (document.querySelector('.starfield-layer')) return;

    const layer = document.createElement('div');
    layer.className = 'starfield-layer';
    layer.setAttribute('aria-hidden', 'true');

    const starCount = window.innerWidth < 768 ? 18 : 34;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('span');
      const size = (Math.random() * 1.6 + 0.9).toFixed(2);
      const isPurple = Math.random() < 0.34;
      star.className = isPurple ? 'star-dot is-purple' : 'star-dot';
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
      star.style.setProperty('--star-opacity', (Math.random() * 0.32 + 0.16).toFixed(2));
      star.style.setProperty('--star-duration', `${(Math.random() * 5 + 4).toFixed(2)}s`);
      star.style.setProperty('--star-delay', `${(Math.random() * -8).toFixed(2)}s`);
      fragment.appendChild(star);
    }

    layer.appendChild(fragment);
    document.body.prepend(layer);
  }

  /* ------------------------------------------------------------------------
     4. Toast Notification
     ------------------------------------------------------------------------ */
  let toastEl = null;
  let toastTimer = null;

  function ensureToast() {
    if (toastEl && document.body.contains(toastEl)) return toastEl;
    toastEl = document.querySelector('.toast');
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.innerHTML = '<span class="toast-dot" aria-hidden="true"></span><span class="toast-text"></span>';
      document.body.appendChild(toastEl);
    }
    return toastEl;
  }

  function showToast(message, duration = 2600) {
    const el = ensureToast();
    const textEl = el.querySelector('.toast-text') || el;
    textEl.textContent = message;
    el.classList.add('is-visible');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, duration);
  }

  /* ------------------------------------------------------------------------
     5. Stepped Page Transitions
     ------------------------------------------------------------------------ */
  function ensureTransitionOverlay() {
    let overlay = document.querySelector('.page-transition');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'page-transition';
      overlay.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 5; i++) {
        const strip = document.createElement('div');
        strip.className = 'page-transition-strip';
        overlay.appendChild(strip);
      }
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  function initPageTransitions() {
    if (prefersReducedMotion) return;

    const overlay = ensureTransitionOverlay();

    // Smooth stepped uncover on arrival (only when arriving via our transition or fresh load)
    const shouldReveal = sessionStorage.getItem('portfolio_transitioning') === '1';
    if (shouldReveal) {
      sessionStorage.removeItem('portfolio_transitioning');
      overlay.classList.add('is-active', 'is-entering');
      overlay.classList.remove('is-leaving');

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.classList.remove('is-entering');
          overlay.classList.add('is-leaving');
          setTimeout(() => {
            overlay.classList.remove('is-active', 'is-leaving');
          }, 760);
        });
      });
    }

    // Ensure bfcache restores don't leave overlay stuck
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        sessionStorage.removeItem('portfolio_transitioning');
        overlay.classList.remove('is-active', 'is-entering', 'is-leaving');
      }
    });

    // Intercept internal HTML page links
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('data-no-transition')) return;
      if (link.target && link.target !== '_self') return;
      if (link.hasAttribute('download')) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

      const rawHref = link.getAttribute('href');
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      let destUrl;
      try {
        destUrl = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (destUrl.origin !== window.location.origin) return;

      // Skip same-page hash navigation
      if (
        destUrl.pathname === window.location.pathname &&
        destUrl.search === window.location.search &&
        destUrl.hash
      ) {
        return;
      }

      // Transition only for HTML page navigations (not PDFs/images)
      const isHtmlPage =
        destUrl.pathname.endsWith('.html') ||
        destUrl.pathname.endsWith('/') ||
        !/\.[a-z0-9]+$/i.test(destUrl.pathname);
      if (!isHtmlPage) return;

      e.preventDefault();
      closeMobileDrawer();

      sessionStorage.setItem('portfolio_transitioning', '1');
      overlay.classList.remove('is-leaving');
      overlay.classList.add('is-active');

      // Force reflow before stepping in
      void overlay.offsetWidth;
      overlay.classList.add('is-entering');

      setTimeout(() => {
        window.location.href = destUrl.href;
      }, 540);
    });
  }

  /* ------------------------------------------------------------------------
     6. Sticky Navbar & Mobile Drawer Menu
     ------------------------------------------------------------------------ */
  let mobileDrawerEl = null;
  let navToggleEl = null;

  function setBodyScrollLock(locked) {
    document.body.classList.toggle('no-scroll', locked);
  }

  function syncScrollLock() {
    const drawerOpen = mobileDrawerEl?.classList.contains('is-open');
    const modalOpen = modalEl?.classList.contains('is-open');
    const lightboxOpen = lightboxEl?.classList.contains('is-open');
    setBodyScrollLock(Boolean(drawerOpen || modalOpen || lightboxOpen));
  }

  function closeMobileDrawer() {
    if (!mobileDrawerEl || !mobileDrawerEl.classList.contains('is-open')) return;
    mobileDrawerEl.classList.remove('is-open');
    mobileDrawerEl.setAttribute('aria-hidden', 'true');
    if (navToggleEl) {
      navToggleEl.classList.remove('is-open');
      navToggleEl.setAttribute('aria-expanded', 'false');
    }
    syncScrollLock();
  }

  function openMobileDrawer() {
    if (!mobileDrawerEl) return;
    mobileDrawerEl.classList.add('is-open');
    mobileDrawerEl.setAttribute('aria-hidden', 'false');
    if (navToggleEl) {
      navToggleEl.classList.add('is-open');
      navToggleEl.setAttribute('aria-expanded', 'true');
    }
    syncScrollLock();
  }

  function ensureMobileDrawer() {
    let drawer = document.querySelector('.mobile-drawer');
    if (drawer) return drawer;

    drawer = document.createElement('div');
    drawer.className = 'mobile-drawer';
    drawer.id = 'mobile-drawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('aria-label', 'Mobile navigation');

    const links = [
      { label: 'Home', href: 'index.html' },
      { label: 'Skills', href: 'index.html#skills' },
      { label: 'Works', href: 'work.html' },
      { label: 'Achievements', href: 'index.html#achievements' },
      { label: 'Event Operations', href: 'index.html#events' },
      { label: 'About', href: 'about.html' },
    ];

    drawer.innerHTML = `
      <nav class="mobile-drawer-links" aria-label="Drawer links">
        ${links
          .map(
            (item, idx) => `
          <a class="mobile-drawer-link" href="${item.href}">
            <span>${item.label}</span>
            <span class="mobile-drawer-index">0${idx + 1}</span>
          </a>`
          )
          .join('')}
      </nav>
      <div class="mobile-drawer-footer">
        <a class="btn-pill" href="contact.html">Get in touch</a>
        <p class="mobile-drawer-meta">${EMAIL_ADDRESS}</p>
      </div>
    `;
    document.body.appendChild(drawer);
    return drawer;
  }

  function highlightActiveNavLinks() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const currentHash = window.location.hash;

    document.querySelectorAll('.nav-link, .mobile-drawer-link').forEach((link) => {
      const href = link.getAttribute('href') || '';
      const [filePart, hashPart] = href.split('#');
      const normalizedFile = filePart || 'index.html';

      let isActive = false;
      if (hashPart) {
        isActive = normalizedFile === currentPath && `#${hashPart}` === currentHash;
      } else if (normalizedFile !== 'index.html') {
        isActive = normalizedFile === currentPath;
      } else if (link.classList.contains('mobile-drawer-link') && currentPath === 'index.html' && !currentHash) {
        isActive = true;
      }

      link.classList.toggle('is-active', isActive);
    });
  }

  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      const updateScroll = () => {
        navbar.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      updateScroll();
      window.addEventListener('scroll', updateScroll, { passive: true });
    }

    navToggleEl = document.querySelector('.nav-toggle');
    mobileDrawerEl = ensureMobileDrawer();

    if (navToggleEl) {
      navToggleEl.setAttribute('aria-controls', mobileDrawerEl.id || 'mobile-drawer');
      navToggleEl.setAttribute('aria-expanded', 'false');
      navToggleEl.addEventListener('click', () => {
        if (mobileDrawerEl.classList.contains('is-open')) {
          closeMobileDrawer();
        } else {
          openMobileDrawer();
        }
      });
    }

    // Close drawer on clicking any anchor inside
    mobileDrawerEl.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href]');
      if (anchor) {
        closeMobileDrawer();
      }
    });

    // Auto-close on desktop resize
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900) {
        closeMobileDrawer();
      }
    });

    highlightActiveNavLinks();
    window.addEventListener('hashchange', highlightActiveNavLinks);
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = el.dataset.revealDelay;
          if (delay) {
            el.style.setProperty('--reveal-delay', `${delay}ms`);
          }
          el.classList.add('is-visible');
          obs.unobserve(el);
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08,
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. Click-to-Copy Email & Toast
     ------------------------------------------------------------------------ */
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to execCommand fallback
      }
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  function initCopyEmail() {
    document.addEventListener('click', async (e) => {
      const trigger = e.target.closest('[data-copy-email], .footer-email');
      if (!trigger) return;

      // Keep explicit mailto secondary buttons working naturally
      if (trigger.classList.contains('footer-mailto')) return;

      e.preventDefault();
      const email =
        trigger.dataset.copyEmail ||
        trigger.textContent.trim() ||
        EMAIL_ADDRESS;

      const ok = await copyToClipboard(email);
      if (ok) {
        showToast(`Copied ${email} to clipboard`);
      } else {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Interactive Event Operations Hover Preview
     ------------------------------------------------------------------------ */
  function initEventPreview() {
    const rows = document.querySelectorAll('.event-row');
    if (!rows.length) return;
    if (!finePointerQuery.matches) return;

    let preview = document.querySelector('.event-preview');
    if (!preview) {
      preview = document.createElement('div');
      preview.className = 'event-preview';
      preview.setAttribute('aria-hidden', 'true');
      preview.innerHTML = `
        <img alt="" />
        <div class="event-preview-caption"></div>
      `;
      document.body.appendChild(preview);
    }

    const previewImg = preview.querySelector('img');
    const previewCaption = preview.querySelector('.event-preview-caption');

    let currentX = -999;
    let currentY = -999;
    let targetX = -999;
    let targetY = -999;
    let rafId = null;
    let isHovering = false;

    const animate = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      preview.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) scale(${isHovering ? 1 : 0.92}) rotate(${isHovering ? '-1deg' : '-2.5deg'})`;

      if (isHovering || Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const setPreviewMedia = (src, title) => {
      // Remove any prior fallback
      const oldFallback = preview.querySelector('.media-fallback');
      if (oldFallback) oldFallback.remove();
      previewImg.style.opacity = '1';
      previewImg.dataset.fallbackApplied = 'false';

      const initials = (title || 'EV')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase();

      previewImg.alt = title || 'Event preview';
      previewImg.dataset.fallbackLabel = title || 'Event photo';
      previewImg.dataset.fallbackMonogram = initials || 'EV';
      previewCaption.textContent = title || '';

      if (src) {
        previewImg.onerror = () => applyImageFallback(previewImg);
        previewImg.src = src;
        if (previewImg.complete && previewImg.naturalWidth === 0) {
          applyImageFallback(previewImg);
        }
      } else {
        previewImg.removeAttribute('src');
        previewImg.style.opacity = '0';
        preview.appendChild(createFallbackNode(title || 'Event photo', initials || 'EV'));
      }
    };

    rows.forEach((row) => {
      row.addEventListener('mouseenter', (e) => {
        if (window.innerWidth < 900) return;
        const src = row.dataset.eventImage || row.dataset.image || '';
        const title =
          row.dataset.eventTitle ||
          row.querySelector('.event-title')?.textContent?.trim() ||
          'Event';

        setPreviewMedia(src, title);

        const offsetX = 28;
        const offsetY = -120;
        const clampedX = Math.min(window.innerWidth - 324, Math.max(16, e.clientX + offsetX));
        const clampedY = Math.min(window.innerHeight - 245, Math.max(16, e.clientY + offsetY));

        if (!isHovering) {
          currentX = clampedX;
          currentY = clampedY;
        }
        targetX = clampedX;
        targetY = clampedY;
        isHovering = true;
        preview.classList.add('is-visible');

        if (!rafId) rafId = requestAnimationFrame(animate);
      });

      row.addEventListener('mousemove', (e) => {
        if (!isHovering) return;
        const offsetX = 28;
        const offsetY = -120;
        targetX = Math.min(window.innerWidth - 324, Math.max(16, e.clientX + offsetX));
        targetY = Math.min(window.innerHeight - 245, Math.max(16, e.clientY + offsetY));
        if (!rafId) rafId = requestAnimationFrame(animate);
      });

      row.addEventListener('mouseleave', () => {
        isHovering = false;
        preview.classList.remove('is-visible');
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Work Page Category Filtering
     ------------------------------------------------------------------------ */
  function initWorkFilters() {
    const pills = document.querySelectorAll('.filter-pill[data-filter]');
    const cards = document.querySelectorAll('.project-card[data-category]');
    if (!pills.length || !cards.length) return;

    const applyFilter = (filterValue) => {
      const target = String(filterValue || 'All').trim().toLowerCase();

      pills.forEach((pill) => {
        const isActive = pill.dataset.filter.trim().toLowerCase() === target;
        pill.classList.toggle('is-active', isActive);
        pill.setAttribute('aria-pressed', String(isActive));
      });

      let visibleIndex = 0;
      cards.forEach((card) => {
        const cardCat = (card.dataset.category || '').trim().toLowerCase();
        const categories = cardCat.split(',').map((c) => c.trim());
        const matches = target === 'all' || categories.includes(target);

        if (matches) {
          card.classList.remove('is-filtered-out', 'is-filtering-in');
          card.classList.add('is-visible');
          void card.offsetWidth;
          card.style.animationDelay = `${Math.min(visibleIndex * 45, 240)}ms`;
          card.classList.add('is-filtering-in');
          visibleIndex++;
        } else {
          card.classList.add('is-filtered-out');
          card.classList.remove('is-filtering-in');
        }
      });
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        applyFilter(pill.dataset.filter);
      });
    });

    // Support URL query parameter e.g. work.html?category=IoT
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get('category');
    if (initialCategory) {
      applyFilter(initialCategory);
    }
  }

  /* ------------------------------------------------------------------------
     11. Full-Screen Image Lightbox
     ------------------------------------------------------------------------ */
  let lightboxEl = null;
  let lightboxImages = [];
  let lightboxIndex = 0;
  let lightboxLastFocus = null;

  function ensureLightbox() {
    if (lightboxEl && document.body.contains(lightboxEl)) return lightboxEl;
    lightboxEl = document.querySelector('.lightbox');
    if (!lightboxEl) {
      lightboxEl = document.createElement('div');
      lightboxEl.className = 'lightbox';
      lightboxEl.setAttribute('role', 'dialog');
      lightboxEl.setAttribute('aria-modal', 'true');
      lightboxEl.setAttribute('aria-hidden', 'true');
      lightboxEl.setAttribute('aria-label', 'Image viewer');
      lightboxEl.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="Close image viewer">&times;</button>
        <button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous image">&#8592;</button>
        <figure class="lightbox-figure">
          <img class="lightbox-img" src="" alt="" />
          <figcaption class="lightbox-footer">
            <span class="lightbox-counter"></span>
            <span class="lightbox-caption"></span>
          </figcaption>
        </figure>
        <button type="button" class="lightbox-nav lightbox-next" aria-label="Next image">&#8594;</button>
      `;
      document.body.appendChild(lightboxEl);
    }

    const closeBtn = lightboxEl.querySelector('.lightbox-close');
    const prevBtn = lightboxEl.querySelector('.lightbox-prev');
    const nextBtn = lightboxEl.querySelector('.lightbox-next');

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => stepLightbox(-1));
    nextBtn.addEventListener('click', () => stepLightbox(1));

    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });

    return lightboxEl;
  }

  function renderLightboxItem() {
    if (!lightboxEl || !lightboxImages.length) return;
    const item = lightboxImages[lightboxIndex];
    const img = lightboxEl.querySelector('.lightbox-img');
    const counter = lightboxEl.querySelector('.lightbox-counter');
    const caption = lightboxEl.querySelector('.lightbox-caption');
    const prevBtn = lightboxEl.querySelector('.lightbox-prev');
    const nextBtn = lightboxEl.querySelector('.lightbox-next');

    img.src = item.src;
    img.alt = item.caption || 'Zoomed image';
    caption.textContent = item.caption || '';

    const multiple = lightboxImages.length > 1;
    counter.textContent = multiple ? `${lightboxIndex + 1} / ${lightboxImages.length}` : '';
    prevBtn.classList.toggle('is-hidden', !multiple);
    nextBtn.classList.toggle('is-hidden', !multiple);
  }

  function openLightbox(images, startIndex = 0) {
    const normalized = (Array.isArray(images) ? images : [images])
      .map((item) => (typeof item === 'string' ? { src: item, caption: '' } : item))
      .filter((item) => item && item.src);

    if (!normalized.length) return;

    ensureLightbox();
    lightboxLastFocus = document.activeElement;
    lightboxImages = normalized;
    lightboxIndex = Math.max(0, Math.min(startIndex, normalized.length - 1));
    renderLightboxItem();

    lightboxEl.classList.add('is-open');
    lightboxEl.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    lightboxEl.querySelector('.lightbox-close')?.focus();
  }

  function stepLightbox(delta) {
    if (lightboxImages.length < 2) return;
    lightboxIndex = (lightboxIndex + delta + lightboxImages.length) % lightboxImages.length;
    renderLightboxItem();
  }

  function closeLightbox() {
    if (!lightboxEl || !lightboxEl.classList.contains('is-open')) return;
    lightboxEl.classList.remove('is-open');
    lightboxEl.setAttribute('aria-hidden', 'true');
    syncScrollLock();
    if (lightboxLastFocus && typeof lightboxLastFocus.focus === 'function') {
      lightboxLastFocus.focus();
    }
  }

  /* ------------------------------------------------------------------------
     12. Slide-Over Project Detail Modal
     ------------------------------------------------------------------------ */
  let modalEl = null;
  let modalLastFocus = null;

  function ensureProjectModal() {
    if (modalEl && document.body.contains(modalEl)) return modalEl;
    modalEl = document.querySelector('.project-modal');
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.className = 'project-modal';
      modalEl.setAttribute('role', 'dialog');
      modalEl.setAttribute('aria-modal', 'true');
      modalEl.setAttribute('aria-hidden', 'true');
      modalEl.setAttribute('aria-label', 'Project details');
      modalEl.innerHTML = `
        <div class="project-modal-backdrop" data-modal-close></div>
        <aside class="project-modal-panel" tabindex="-1">
          <div class="project-modal-topbar">
            <span class="eyebrow"><span class="eyebrow-dot"></span>Project Detail</span>
            <button type="button" class="modal-close-btn" data-modal-close aria-label="Close project detail">Close &times;</button>
          </div>
          <div class="project-modal-body"></div>
        </aside>
      `;
      document.body.appendChild(modalEl);
    }

    modalEl.addEventListener('click', (e) => {
      if (e.target.closest('[data-modal-close]')) {
        closeProjectModal();
      }
    });

    return modalEl;
  }

  function normalizeGalleryPath(folder, filename) {
    if (/^(https?:)?\/\//i.test(filename) || filename.startsWith('/') || filename.startsWith('assets/')) {
      return filename;
    }
    const cleanFolder = folder.endsWith('/') ? folder : `${folder}/`;
    return `${cleanFolder}${filename.replace(/^\.?\//, '')}`;
  }

  async function discoverGalleryImages(project, cardEl) {
    // 1. Inline data-gallery JSON on card
    if (cardEl && cardEl.dataset.gallery) {
      try {
        const parsed = JSON.parse(cardEl.dataset.gallery);
        if (Array.isArray(parsed) && parsed.length) {
          return parsed.map((item) =>
            typeof item === 'string'
              ? { src: normalizeGalleryPath(project.galleryFolder, item), caption: project.title }
              : {
                  src: normalizeGalleryPath(project.galleryFolder, item.src),
                  caption: item.caption || project.title,
                }
          );
        }
      } catch {
        // Ignore malformed JSON attribute
      }
    }

    // 2. Global manifest hook (window.PORTFOLIO_GALLERIES)
    const globalGalleries = window.PORTFOLIO_GALLERIES;
    if (globalGalleries && Array.isArray(globalGalleries[project.id]) && globalGalleries[project.id].length) {
      return globalGalleries[project.id].map((item) =>
        typeof item === 'string'
          ? { src: normalizeGalleryPath(project.galleryFolder, item), caption: project.title }
          : {
              src: normalizeGalleryPath(project.galleryFolder, item.src),
              caption: item.caption || project.title,
            }
      );
    }

    if (!project.galleryFolder || window.location.protocol === 'file:') {
      return [];
    }

    const folder = project.galleryFolder.endsWith('/')
      ? project.galleryFolder
      : `${project.galleryFolder}/`;

    // 3. Optional manifest.json inside assets/design/<folder>/
    try {
      const manifestRes = await fetch(`${folder}manifest.json`, { cache: 'no-cache' });
      if (manifestRes.ok) {
        const data = await manifestRes.json();
        const list = Array.isArray(data) ? data : data.images;
        if (Array.isArray(list) && list.length) {
          return list.map((item) =>
            typeof item === 'string'
              ? { src: normalizeGalleryPath(folder, item), caption: project.title }
              : {
                  src: normalizeGalleryPath(folder, item.src),
                  caption: item.caption || project.title,
                }
          );
        }
      }
    } catch {
      // No manifest.json — continue
    }

    // 4. Local dev server HTML directory listing fallback
    try {
      const dirRes = await fetch(folder, { cache: 'no-cache' });
      if (dirRes.ok && (dirRes.headers.get('content-type') || '').includes('text/html')) {
        const html = await dirRes.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const imgExt = /\.(png|jpe?g|webp|avif|gif)$/i;
        const found = [];
        doc.querySelectorAll('a[href]').forEach((a) => {
          const href = a.getAttribute('href') || '';
          if (imgExt.test(href) && !href.startsWith('..')) {
            found.push({
              src: normalizeGalleryPath(folder, decodeURIComponent(href)),
              caption: decodeURIComponent(href).replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
            });
          }
        });
        if (found.length) return found;
      }
    } catch {
      // Directory listing unavailable
    }

    return [];
  }

  function buildProjectFromCard(cardEl) {
    if (!cardEl) return null;
    const id = cardEl.dataset.projectId || cardEl.dataset.project || '';
    const base = getProjectById(id);

    if (base) {
      return {
        ...base,
        image: cardEl.dataset.image || base.image,
        galleryFolder: cardEl.dataset.galleryFolder || base.galleryFolder,
      };
    }

    // Fallback: synthesize from DOM attributes/content
    const title = cardEl.querySelector('.project-title')?.textContent?.trim();
    if (!title) return null;
    const summary = cardEl.querySelector('.project-summary')?.textContent?.trim() || '';
    const category = cardEl.dataset.category || 'Project';
    const year = cardEl.querySelector('.project-year')?.textContent?.trim() || '2026';
    const imgSrc = cardEl.querySelector('.project-media img')?.getAttribute('src') || '';
    const stack = Array.from(cardEl.querySelectorAll('.tag-pill')).map((t) => t.textContent.trim());

    return {
      id: id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title,
      category,
      year,
      monogram: title.slice(0, 2).toUpperCase(),
      image: imgSrc,
      summary,
      highlights: [],
      stack,
      liveUrl: cardEl.dataset.liveUrl || '',
      githubUrl: cardEl.dataset.githubUrl || '',
      galleryFolder: cardEl.dataset.galleryFolder || '',
    };
  }

  async function openProjectModal(projectOrId, sourceCard = null) {
    const project =
      typeof projectOrId === 'string'
        ? getProjectById(projectOrId)
        : projectOrId;

    if (!project) return;

    ensureProjectModal();
    modalLastFocus = document.activeElement;

    const body = modalEl.querySelector('.project-modal-body');
    const panel = modalEl.querySelector('.project-modal-panel');
    const hasLinks = Boolean(project.liveUrl || project.githubUrl);

    body.innerHTML = `
      <header class="modal-header">
        <div class="modal-meta-row">
          <span class="modal-category-badge">${escapeHtml(project.category)}</span>
          ${project.year ? `<span class="modal-year">${escapeHtml(project.year)}</span>` : ''}
        </div>
        <h2 class="modal-title">${escapeHtml(project.title)}</h2>
      </header>

      <div class="modal-hero-media" data-media-frame>
        ${
          project.image
            ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" data-fallback data-fallback-label="${escapeHtml(project.title)}" data-fallback-monogram="${escapeHtml(project.monogram || 'SS')}" />`
            : ''
        }
      </div>

      <p class="modal-summary">${escapeHtml(project.summary)}</p>

      ${
        hasLinks
          ? `<div class="modal-links">
              ${
                project.liveUrl
                  ? `<a class="btn-pill" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo <span class="btn-arrow">&#8599;</span></a>`
                  : ''
              }
              ${
                project.githubUrl
                  ? `<a class="btn-outline" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub Repo <span class="btn-arrow">&#8599;</span></a>`
                  : ''
              }
            </div>`
          : ''
      }

      ${
        project.highlights && project.highlights.length
          ? `<section class="modal-section">
              <h3 class="modal-section-title">Architecture &amp; Highlights</h3>
              <ul class="modal-highlights">
                ${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </section>`
          : ''
      }

      ${
        project.stack && project.stack.length
          ? `<section class="modal-section">
              <h3 class="modal-section-title">${project.category === 'Graphics Design' ? 'Tools' : 'Tech Stack'}</h3>
              <div class="modal-stack">
                ${project.stack.map((tech) => `<span class="modal-stack-pill">${escapeHtml(tech)}</span>`).join('')}
              </div>
            </section>`
          : ''
      }

      ${
        project.galleryFolder
          ? `<section class="modal-section" data-gallery-section>
              <h3 class="modal-section-title">Design Gallery</h3>
              <div class="modal-gallery-slot">
                <p class="modal-gallery-empty">Loading gallery from <code>${escapeHtml(project.galleryFolder)}</code>…</p>
              </div>
            </section>`
          : ''
      }
    `;

    // Handle hero fallback & click-to-zoom lightbox
    const heroFrame = body.querySelector('.modal-hero-media');
    const heroImg = heroFrame?.querySelector('img');
    if (heroImg) {
      initImageFallbacks(heroFrame);
      heroFrame.addEventListener('click', () => {
        if (heroImg.dataset.fallbackApplied === 'true' || !heroImg.currentSrc) return;
        openLightbox([{ src: heroImg.currentSrc, caption: project.title }], 0);
      });
    } else if (heroFrame) {
      heroFrame.appendChild(createFallbackNode(project.title, project.monogram || 'SS'));
    }

    // Open drawer immediately
    panel.scrollTop = 0;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    panel.focus({ preventScroll: true });

    // Load Graphics Design masonry gallery asynchronously
    if (project.galleryFolder) {
      const slot = body.querySelector('.modal-gallery-slot');
      const images = await discoverGalleryImages(project, sourceCard);
      if (!slot || !modalEl.classList.contains('is-open')) return;

      if (images.length) {
        slot.innerHTML = `
          <div class="modal-masonry">
            ${images
              .map(
                (item, idx) => `
              <button type="button" class="modal-masonry-item" data-lightbox-index="${idx}" aria-label="Zoom ${escapeHtml(item.caption || project.title)}">
                <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption || project.title)}" loading="lazy" />
              </button>`
              )
              .join('')}
          </div>
        `;

        slot.querySelectorAll('.modal-masonry-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.lightboxIndex) || 0;
            openLightbox(images, idx);
          });
        });

        slot.querySelectorAll('img').forEach((img) => {
          img.addEventListener('error', () => {
            img.closest('.modal-masonry-item')?.remove();
          });
        });
      } else {
        slot.innerHTML = `
          <div class="modal-gallery-empty">
            No gallery images found yet in <code>${escapeHtml(project.galleryFolder)}</code>.
            Drop your exported PNG/JPG/WebP files there (and optionally list them in
            <code>${escapeHtml(project.galleryFolder)}manifest.json</code>) to display the
            click-to-zoom masonry gallery.
          </div>
        `;
      }
    }
  }

  function closeProjectModal() {
    if (!modalEl || !modalEl.classList.contains('is-open')) return;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    syncScrollLock();
    if (modalLastFocus && typeof modalLastFocus.focus === 'function') {
      modalLastFocus.focus();
    }
  }

  function initProjectModal() {
    document.addEventListener('click', (e) => {
      // Allow direct links inside cards (if any) to work normally
      if (e.target.closest('.project-card a[href]')) return;

      const card = e.target.closest('.project-card, [data-open-project]');
      if (!card) return;

      e.preventDefault();
      const project = card.dataset.openProject
        ? getProjectById(card.dataset.openProject)
        : buildProjectFromCard(card);
      if (project) {
        openProjectModal(project, card);
      }
    });

    // Keyboard accessibility for card elements
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = document.activeElement?.closest?.('.project-card');
        if (card && document.activeElement === card) {
          e.preventDefault();
          const project = buildProjectFromCard(card);
          if (project) openProjectModal(project, card);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. Global Keyboard Shortcuts (Escape + Lightbox Arrows)
     ------------------------------------------------------------------------ */
  function initGlobalKeys() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (lightboxEl?.classList.contains('is-open')) {
          closeLightbox();
        } else if (modalEl?.classList.contains('is-open')) {
          closeProjectModal();
        } else if (mobileDrawerEl?.classList.contains('is-open')) {
          closeMobileDrawer();
        }
        return;
      }

      if (lightboxEl?.classList.contains('is-open')) {
        if (e.key === 'ArrowRight') {
          stepLightbox(1);
        } else if (e.key === 'ArrowLeft') {
          stepLightbox(-1);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     14. Web3Forms Contact Form Handler
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.querySelector('#contact-form, .contact-form');
    if (!form) return;

    const statusEl = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send message';

    const setStatus = (message, type = '') => {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.classList.remove('is-success', 'is-error');
      if (type) statusEl.classList.add(type);
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Spam honeypot check
      const botcheck = form.querySelector('input[name="botcheck"]');
      if (botcheck && botcheck.checked) {
        return;
      }

      const formData = new FormData(form);
      const accessKey = String(formData.get('access_key') || '').trim();

      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        setStatus(
          `Form is wired to Web3Forms—replace YOUR_WEB3FORMS_ACCESS_KEY in contact.html or email ${EMAIL_ADDRESS} directly.`,
          'is-error'
        );
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }
      setStatus('Sending your message…');

      try {
        const response = await fetch(form.getAttribute('action') || 'https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          body: formData,
        });

        const result = await response.json();
        if (response.ok && result.success) {
          form.reset();
          setStatus('Message sent successfully. I will get back to you soon.', 'is-success');
          showToast('Message sent successfully');
        } else {
          setStatus(result.message || 'Something went wrong. Please try again.', 'is-error');
        }
      } catch {
        setStatus(
          `Network error while sending. You can reach me directly at ${EMAIL_ADDRESS}.`,
          'is-error'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     15. Public API (for optional inline hooks)
     ------------------------------------------------------------------------ */
  window.PortfolioData = {
    email: EMAIL_ADDRESS,
    projects: PROJECTS,
    getProjectById,
  };

  window.PortfolioUI = {
    showToast,
    openProjectModal,
    closeProjectModal,
    openLightbox,
    closeLightbox,
  };

  /* ------------------------------------------------------------------------
     16. Boot
     ------------------------------------------------------------------------ */
  const boot = () => {
    initStarfield();
    initPageTransitions();
    initNavbar();
    initImageFallbacks();
    initScrollReveals();
    initCopyEmail();
    initEventPreview();
    initWorkFilters();
    initProjectModal();
    initGlobalKeys();
    initContactForm();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
