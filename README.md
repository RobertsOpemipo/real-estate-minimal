# Aethelgard — Minimalist Architectural Real Estate

A high-performance, single-page luxury real estate web experience built with **Next.js 15 (App Router)**, **Tailwind CSS v4**, **Motion**, and **Lenis**. Designed around a warm Scandinavian aesthetic (travertine, warm greige, and smoked carbon) with fluid layout animations and server-side lead generation.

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
  - Integrated viewing request form handled by a **Next.js Server Action**.
  - Runtime payload validation via **Zod**.
  - Built-in anti-spam honeypot field.
  - Dual automated email routing (client receipt + internal sales desk alert) powered by **Resend**.
- **Edge SEO & Social Sharing:**
  - Dynamic OpenGraph preview generation (`opengraph-image.tsx`) rendered at the edge.
  - Programmatic `sitemap.xml` and `robots.txt` generation.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router, Turbopack) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Animations** | [Motion](https://motion.dev/) (`motion/react`) |
| **Smooth Scroll** | [Lenis](https://lenis.darkroom.engineering/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Validation** | [Zod](https://zod.dev/) |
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
│   │   ├── opengraph-image.tsx      # Edge OpenGraph social card generator
│   │   ├── page.tsx                 # Composed single-page layout
│   │   ├── robots.ts                # Programmatic robots.txt
│   │   └── sitemap.ts               # Programmatic sitemap.xml
│   ├── components/
│   │   ├── animations/
│   │   │   ├── CustomCursor.tsx     # Contextual magnetic spring cursor
│   │   │   └── SmoothScroll.tsx     # Lenis provider with anchor link listener
│   │   ├── layout/
│   │   │   ├── Footer.tsx           # Pinned parallax reveal footer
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
│       └── fonts.ts                 # Cinzel & Plus Jakarta Sans loaders
                      
├── next.config.ts                   # Next.js config (remote image patterns)
└── package.json