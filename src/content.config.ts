import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      summary: z.string(),
      description: z.string(),
      category: z.enum(["DeveloperApplication", "GameApplication", "UtilitiesApplication"]),
      version: z.string(),
      updated: z.string(),
      repository: z.url(),
      image: image(),
      imageAlt: z.string(),
      imageFit: z.enum(["cover", "contain"]),
      playable: z.boolean().default(false),
    }),
});

export const collections = { projects };
