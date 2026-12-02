import { defineCollection, z } from 'astro:content';

const people = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string(),
    focusAreas: z.array(z.string()),
    education: z.array(z.string()).optional(),
    barYear: z.number().optional(),
    languages: z.array(z.string()).optional(),
    order: z.number(),
  }),
});

const insights = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum(['Property', 'Corporate', 'Family', 'Disputes', 'General']),
    excerpt: z.string(),
    publishDate: z.coerce.date(),
    author: z.string(),
    ogImage: z.string().optional(),
  }),
});

export const collections = {
  people,
  insights,
};
