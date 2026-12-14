import { z } from "zod";
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config";

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: "Profile",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        eyebrow: fields.text(),
        headline: fields.text(),
        bio: fields.textarea(),
        image: fields.image(),
        focus: z.array(z.string()).default([]),
      }),
    }),
    projects: defineCollection({
      label: "Projects",
      sortBy: "order",
      sortOrder: "asc",
      schema: defaultSchema.extend({
        order: z.number().default(0),
        image: fields.image(),
        imageAlt: z.string().min(1),
        live: fields.url().optional(),
        source: fields.url().optional(),
        stack: z.array(z.string()).default([]),
      }),
    }),
    blog: defineCollection({
      label: "Writing",
      schema: defaultSchema,
    }),
  },
});
