# Aethelgard — Minimalist Architectural Real Estate

A high-performance, single-page luxury real estate web experience built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Motion**, and **Lenis**. Designed around a warm Scandinavian aesthetic (travertine, warm greige, and smoked carbon) with fluid layout animations and server-side lead generation.

---

## Features

- **Inertial Smooth Scrolling:** Powered by **Lenis** with native in-page anchor link interception (`#residences`, `#inquiries`).
- **Coordinated Layout Animations:**
  - **Dynamic Sheer Floating Navbar:** Smoothly morphs from transparent to a frosted, ultra-translucent glass pill on scroll.
  - **Off-Canvas Mobile Drawer:** Staggered navigation links entering via an animated `clipPath` curtain reveal.
  - **Parallax Curtain Footer:** Main content canvas peels away to unveil a docked, dark-charcoal contact and legal footer underneath.
- **Interactive Architectural Components:**
  - **Curated Residences Gallery:** Category filter tabs powered by spring-physics indicator pills (`layoutId`).
  - **2D Floor Plan / Blueprint Modal:** Vector architectural layout with interactive spatial hotspots (room dimensions, solar orientation, and material specs).
  - **Contextual Magnetic Cursor:** Custom cursor that tracks mouse movement and morphs into informational pills (`"PLAN"`, `"SELECT"`) over interactive nodes (disabled automatically on touch devices).
  - **Spatial Amenities Switcher:** Interactive tabbed viewer highlighting private vaults, saunas, and estate infrastructure.
- **Production Lead Capture Pipeline:**
  - Integrated viewing request form handled by a **Next.js Server Action** (in preview mode by default; see below).
  - Runtime payload validation via **Zod**.
  - Built-in anti-spam honeypot field and per-IP rate limiting via **Upstash Redis**.
  - User input is HTML-escaped before it is placed in emails.
  - Dual automated email routing (client receipt + internal sales desk alert) powered by **Resend**.
- **Accessibility:** keyboard-operable cards, dialogs with focus trapping and Escape to close, labelled form fields, and `prefers-reduced-motion` support (smooth scrolling, custom cursor and animations switch off).
- **SEO & Social Sharing:**
  - Dynamic OpenGraph preview generation (`opengraph-image.tsx`).
  - Programmatic `sitemap.xml` and `robots.txt` generation.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Animations** | [Motion](https://motion.dev/) (`motion/react`) |
| **Smooth Scroll** | [Lenis](https://lenis.darkroom.engineering/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Validation** | [Zod 4](https://zod.dev/) |
| **Rate Limiting** | [Upstash Ratelimit](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview) |
| **Email Infrastructure** | [Resend](https://resend.com/) |

---

## Project Structure

```text
├── src/
│   ├── app/
│   │   ├── actions/
│   │   │   └── inquire.ts           # Server Action with Zod & Resend integration
│   │   ├── globals.css              # Tailwind v4 theme configurations
│   │   ├── icon.svg                 # Vector architectural favicon
│   │   ├── layout.tsx               # Root layout with fonts & providers
│   │   ├── opengraph-image.tsx      # OpenGraph social card generator
│   │   ├── page.tsx                 # Composed single-page layout
│   │   ├── privacy/page.tsx         # Privacy policy
│   │   ├── terms/page.tsx           # Terms of use
│   │   ├── robots.ts                # Programmatic robots.txt
│   │   └── sitemap.ts               # Programmatic sitemap.xml
│   ├── components/
│   │   ├── animations/
│   │   │   ├── CustomCursor.tsx     # Contextual magnetic spring cursor
│   │   │   └── SmoothScroll.tsx     # Lenis provider, anchor links & scroll lock hook
│   │   ├── layout/
│   │   │   ├── Footer.tsx           # Pinned parallax reveal footer
│   │   │   ├── LegalPage.tsx        # Shared layout for legal pages
│   │   │   └── Navbar.tsx           # Glassmorphism morph navbar & mobile menu
│   │   ├── modals/
│   │   │   └── FloorPlanModal.tsx   # Interactive 2D CAD blueprint viewer
│   │   └── sections/
│   │       ├── Amenities.tsx        # Spatial amenities switcher
│   │       ├── Architecture.tsx     # Editorial design accordion & specs
│   │       ├── FeaturedListings.tsx # Filterable gallery with blueprint triggers
│   │       ├── Hero.tsx             # Monolithic typography & viewport hero
│   │       └── Inquiries.tsx        # Lead booking form
│   └── lib/
│       ├── fonts.ts                 # Cinzel & Plus Jakarta Sans loaders
│       ├── listings.ts              # Residences and per-residence floor plans
│       └── site.ts                  # Site URL, contact details & navigation
├── next.config.ts                   # Next.js config (remote image patterns)
└── package.json
```

---

## Getting Started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

### Inquiry form

By default the inquiry form is in **preview mode**: it validates input and shows a confirmation, but nothing is emailed or stored. To send inquiries by email, set `INQUIRY_DELIVERY_ENABLED=true` along with the Resend variables below.

### Environment variables

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `INQUIRY_DELIVERY_ENABLED` | No | Set to `true` to email inquiries; anything else keeps the form in preview mode |
| `RESEND_API_KEY` | When delivery is on | Sends inquiry emails |
| `RESEND_FROM_EMAIL` | When delivery is on | Sender address on a domain verified in Resend |
| `INQUIRY_RECIPIENT_EMAIL` | When delivery is on | Inbox that receives viewing requests |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Recommended when delivery is on | Rate limits the form (3 requests per 10 minutes per IP) |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata and the sitemap |

With delivery on but the Resend variables missing, the form shows a "temporarily unavailable" message instead of failing silently.

--- | :--- | :--- |
| `RESEND_API_KEY` | Yes | Sends inquiry emails |
| `RESEND_FROM_EMAIL` | Yes | Sender address on a domain verified in Resend |
| `INQUIRY_RECIPIENT_EMAIL` | Yes | Inbox that receives viewing requests |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Recommended | Rate limits the form (3 requests per 10 minutes per IP) |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata and the sitemap |

Without the Resend variables the form shows a "temporarily unavailable" message instead of failing silently.

---

> **Note:** Aethelgard is a fictional brand built as a concept project. Listings, prices and contact details are illustrative.
