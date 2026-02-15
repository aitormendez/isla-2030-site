import { defineCollection, z } from "astro:content";

const reference = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string().optional()
  })
});

const deliveries = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    order: z.number(),
    stage: z.string().optional(),
    summary: z.string().optional()
  })
});

export const collections = { reference, deliveries };
