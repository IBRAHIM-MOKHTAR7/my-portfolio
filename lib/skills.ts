export type Skill = {
  name: string;
  icon?: string;

  iconInvert?: boolean;

  description?: string;
};

export const SKILL_CATEGORIES: { category: string; skills: Skill[] }[] = [
  {
    category: "Frontend",
    skills: [
      {
        name: "React",
        icon: "/icons/react-color.svg",
        description:
          "Building component-based UIs with hooks and reusable stateful logic.",
      },
      {
        name: "Next.js",
        icon: "/icons/nextdotjs-color.svg",
        iconInvert: true,
        description:
          "Full stack apps with the App Router, server components, and SEO-friendly pages.",
      },
      {
        name: "TypeScript",
        icon: "/icons/typescript-color.svg",
        description:
          "Type-safe code across the stack — fewer runtime bugs, better tooling.",
      },
      {
        name: "JavaScript",
        description: "The core language behind everything I build for the web.",
      },
      {
        name: "HTML & CSS",
        description:
          "Semantic markup and responsive layouts that work on every screen.",
      },
      {
        name: "Tailwind CSS",
        icon: "/icons/tailwindcss-color.svg",
        description:
          "Fast, consistent styling with design tokens and utility-first workflows.",
      },
    ],
  },
  {
    category: "Backend",
    skills: [
      {
        name: "Node.js",
        icon: "/icons/nodedotjs-color.svg",
        description:
          "Server-side logic, tooling, and building APIs outside the browser.",
      },
      {
        name: "NestJS",
        icon: "/icons/nestjs-color.svg",
        description:
          "Structured, modular backends with dependency injection and clean architecture.",
      },
      {
        name: "Express",
        icon: "/icons/express-color.svg",
        iconInvert: true,
        description:
          "Lightweight REST APIs for smaller services and prototyping.",
      },
      {
        name: "REST APIs",
        description:
          "Designing and integrating HTTP APIs with proper status codes and validation.",
      },
      {
        name: "GraphQL",
        icon: "/icons/graphql-color.svg",
        description:
          "Flexible querying when clients need exactly the data they ask for.",
      },
      {
        name: "Authentication",
        description:
          "Session and token-based auth flows, including OAuth and role checks.",
      },
    ],
  },
  {
    category: "Databases & ORM",
    skills: [
      {
        name: "PostgreSQL",
        icon: "/icons/postgresql-color.svg",
        description:
          "Relational schema design, indexes, and queries that scale.",
      },
      {
        name: "Prisma ORM",
        icon: "/icons/prisma-color.svg",
        iconInvert: true,
        description:
          "Type-safe database access with migrations and clean data modeling.",
      },
      {
        name: "MongoDB",
        icon: "/icons/mongodb-svgrepo-com.svg",
        description: "Document-based modeling for flexible, schema-light data.",
      },
    ],
  },
  {
    category: "Tools & Deployment",
    skills: [
      {
        name: "Git",
        icon: "/icons/git-color.svg",
        description: "Version control, branching, and collaboration workflows.",
      },
      {
        name: "GitHub",
        icon: "/icons/github-color.svg",
        iconInvert: true,
        description: "Repositories, pull requests, code review, and CI basics.",
      },
      {
        name: "Docker",
        icon: "/icons/docker-color.svg",
        description:
          "Containerized development environments that match production.",
      },
      {
        name: "AWS",
        icon: "/icons/aws-svgrepo-com.svg",
        description:
          "Cloud fundamentals: compute, storage, and deployment basics.",
      },
      {
        name: "Vercel",
        description:
          "Deploying and hosting Next.js apps with preview environments.",
      },
    ],
  },
];
