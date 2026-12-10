import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

const challengeSchema = z.object({
  problem: fields.textarea(),
  solution: fields.textarea(),
})

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: "Projects",
      titleField: "title",
      sortBy: "order",
      sortOrder: "asc",
      body: false,
      schema: z.object({
        title: z.string().min(1),
        projectType: z.enum(["professional", "personal"]).meta({ title: "Project section" }),
        status: z.enum(["draft", "published"]).default("published"),
        order: z.number().int().min(0).default(0),
        description: fields.textarea(),
        technologies: z.array(z.string()).default([]),
        context: fields.textarea().optional(),
        problems: z.array(fields.textarea()).default([]),
        actions: z.array(fields.textarea()).default([]),
        challenges: z.array(challengeSchema).default([]),
        highlights: z.array(fields.textarea()).default([]),
        linkUrl: fields.url().optional(),
        linkLabel: fields.text().optional(),
      }),
    }),
  },
})
