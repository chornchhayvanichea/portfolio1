import { defineContentConfig, defineCollection, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: "page",
      source: "projects/*.md",
      schema: z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        stack: z.array(z.string()).default([]),
        languages: z.array(z.string()).default([]),
        role: z.string().optional(),
        category: z.enum([
          "full-stack",
          "developer-tools",
          "systems",
          "experiments",
          "data",
        ]),
        featured: z.boolean().default(false),
        draft: z.boolean().default(false),
        repo: z.string().optional(),
        demo: z.string().optional(),
        status: z
          .enum(["completed", "in-progress", "experimental"])
          .default("completed"),
        screenshots: z
          .array(
            z.object({
              src: z.string(),
              alt: z.string(),
              width: z.number(),
              height: z.number(),
            }),
          )
          .default([]),
      }),
    }),
  },
});
