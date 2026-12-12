export type Project = {
  slug: string;
  title: string;
  image?: string;
  shortDescription: string;

  summary: string;
  problem: string;
  role: string;
  technologies: string[];

  highlights: string[];

  features: { title: string; body: string }[];

  outcome: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "portfolio-website",
    title: "Developer Portfolio",
    image: "/projects/portfolio-website.png",
    shortDescription:
      "A personal portfolio built with Next.js, featuring a 3D hero and scroll animations.",
    summary:
      "A personal developer portfolio built to present my work, skills, and background in one fast, mobile-friendly place — with a 3D hero scene, scroll animations, and a project detail system.",
    problem:
      "Presenting projects and skills in one polished, fast, mobile-friendly place instead of scattered links.",
    role: "Designed and built the full stack: UI, 3D scene, authentication, and the content architecture.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Three.js",
    ],
    highlights: [
      "3D hero scene rendered with Three.js and React Three Fiber, with reduced-motion support.",
      "Scroll-triggered animations that respect the user's motion preferences.",
      "Fully responsive layout from 360px mobile up to wide desktop screens.",
      "Static content architecture — projects and skills live in typed data files, not in the markup.",
    ],
    features: [
      {
        title: "3D Hero Scene",
        body: "The landing section uses a React Three Fiber canvas with a custom scene and camera controls. The whole canvas is lazy-loaded and disabled automatically for users who prefer reduced motion, so the page stays fast and accessible.",
      },
      {
        title: "Scroll Animations",
        body: "A reusable FadeIn wrapper built on Motion animates sections as they enter the viewport. It fires once per element rather than on every scroll, which keeps the main thread free and avoids distracting motion.",
      },
      {
        title: "Data-Driven Pages",
        body: "Projects, skills, and certificates are defined in typed TypeScript files. Adding a new project is a data change, not a markup change, and the gallery filters are derived automatically.",
      },
      {
        title: "SEO & Performance",
        body: "Every page exports its own metadata, images are served through the Next.js image optimizer, and the app ships almost no client-side JavaScript on content pages.",
      },
    ],
    outcome:
      "A portfolio that loads fast, ranks well, and gives every project a dedicated detail page — all maintainable from a single data file.",

    githubUrl: undefined,
    liveUrl: undefined,
    featured: true,
  },
  {
    slug: "full-stack-store",
    title: "Full Stack Store",
    image: "/projects/full-stack-store.png",
    shortDescription:
      "An e-commerce store with product catalog, cart, and order management backed by a REST API.",
    summary:
      "An e-commerce store with a full product catalog, persistent shopping cart, and order management — backed by a REST API, a relational database, and a Prisma ORM layer.",
    problem:
      "Managing products, stock, and orders reliably without a heavy third-party platform.",
    role: "Built the API, database schema, and the storefront interface.",
    technologies: ["Next.js", "Node.js", "NestJS", "PostgreSQL", "Prisma"],
    highlights: [
      "Typed REST API with DTO validation on every request body and query.",
      "Relational schema designed around products, variants, and order history.",
      "Cart state persisted across reloads with a clear stock check on checkout.",
      "Server-rendered storefront pages for fast first paint and better SEO.",
    ],
    features: [
      {
        title: "Product Catalog",
        body: "Products are modeled with variants, pricing, and stock levels. The catalog is paginated and filterable, and every listing page is server-rendered so it can be indexed and shared.",
      },
      {
        title: "Cart & Checkout Flow",
        body: "The cart keeps line items and totals in sync with live stock availability. The checkout flow validates the cart on the server before creating an order, so a client can never submit an invalid order.",
      },
      {
        title: "Order Management",
        body: "Orders are stored with their line items and status history. Admin-side endpoints let orders move through states while keeping a full audit trail in the database.",
      },
      {
        title: "Database Layer",
        body: "Prisma models the data and generates type-safe queries, so schema changes surface at compile time instead of as runtime failures.",
      },
    ],
    outcome:
      "A store that handles the full product-to-order flow on a schema the code can trust, without depending on a hosted platform.",
    githubUrl: undefined,
    liveUrl: undefined,
    featured: true,
  },
  {
    slug: "travel-app",
    title: "Interactive Travel Application",
    image: "/projects/travel-app.png",
    shortDescription:
      "An interactive app for exploring destinations, filtering trips, and saving favorites.",
    summary:
      "An interactive travel application for browsing destinations, filtering trips by region and price, and saving favorites — built as a responsive React interface on top of a REST API.",
    problem:
      "Travelers need a quick, visual way to browse and compare destinations on any device.",
    role: "Implemented the interactive UI, search/filtering, and API integration.",
    technologies: ["React", "TypeScript", "REST API", "Tailwind CSS"],
    highlights: [
      "Instant client-side search across destinations with no page reloads.",
      "Multi-facet filtering by region, budget, and travel type.",
      "Favorites list persisted locally so saved trips survive a refresh.",
      "Image-driven cards that stay readable on small screens.",
    ],
    features: [
      {
        title: "Explore & Filter",
        body: "Destinations are browsed as a visual grid with live search and stacked filters. Filtering runs on the client against a normalized dataset, so results update instantly without extra requests.",
      },
      {
        title: "Destination Details",
        body: "Each destination has a detail view with a description, key facts, and related trips. The route is driven by a slug, and unknown slugs render a proper 404 instead of a blank page.",
      },
      {
        title: "Favorites",
        body: "Saved destinations are stored locally and synced into a dedicated view. The implementation keeps the saved list reactive so adding or removing an item updates every screen that shows it.",
      },
      {
        title: "API Integration",
        body: "Data comes from a REST API behind a typed service layer, which keeps components focused on presentation and makes the source of truth easy to swap.",
      },
    ],
    outcome:
      "A browsing experience where users can compare and shortlist trips in a few clicks, on any screen size.",
    githubUrl: undefined,
    liveUrl: undefined,
    featured: true,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export const ALL_TECHNOLOGIES: string[] = Array.from(
  new Set(PROJECTS.flatMap((project) => project.technologies)),
).sort();

export const ALL_PROJECT_SLUGS: string[] = PROJECTS.map(
  (project) => project.slug,
);

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getOtherProjects(currentSlug: string): Project[] {
  return PROJECTS.filter((project) => project.slug !== currentSlug);
}
