export const projectCategories = [
  {
    slug: "full-stack",
    name: "Full-stack Applications",
    description:
      "Full-stack applications built with a backend API, database, and frontend.",
    intro:
      "End-to-end applications covering the API, database, and user-facing frontend.",
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    description:
      "Command-line tools and utilities for building and testing software.",
    intro:
      "Tools that make everyday development work faster or more repeatable.",
  },
  {
    slug: "systems",
    name: "Systems & Low-level Programming",
    description:
      "Projects close to the metal — memory, networking, and systems programming.",
    intro:
      "Work focused on how software interacts with the operating system and hardware.",
  },
  {
    slug: "experiments",
    name: "Experiments & Prototypes",
    description: "Small builds and prototypes that test an idea.",
    intro: "Short experiments built to learn a technique or validate an idea.",
  },
  {
    slug: "data",
    name: "Data & Research",
    description: "Data processing, analysis, and research projects.",
    intro: "Projects that collect, process, or analyze data.",
  },
] as const;

export const statusLabels: Record<string, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  experimental: "Experimental",
};

export function categoryName(slug: string): string {
  return (
    projectCategories.find((category) => category.slug === slug)?.name ?? slug
  );
}
