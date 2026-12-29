import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import locationsData from './data/locations.json';

const locationKeys = Object.keys(locationsData);

// ---- Articles ----
const articles = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/articles'
  }),
  schema: () => z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['trip', 'thoughts', 'knowledge']),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
    locationIds: z.array(z.string()).default([]),
  }),
});

// ---- Photos ----
const photos = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/photos'
  }),
  schema: () => z.object({
    id: z.string(),
    title: z.string().optional(),
    caption: z.string(),
    date: z.coerce.date(),
    image: z.string(),
    location: z.string().refine(
      (key) => locationKeys.includes(key),
      { message: 'Unknown location key in locations.json' }
    ),
    tags: z.array(z.string()).default([]),
    article: z.string().optional(),
    display: z.boolean().default(true),
  }),
});

// ---- Locations ----
const locations = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/locations'
  }),
  schema: () => z.object({
    id: z.string(),
    name: z.string(),
    list: z.enum(['travel', 'favorite', 'sport', 'concert']),
    sport: z.string().optional(),
    note: z.string().optional(),
    date: z.coerce.date().optional(),
    image: z.string().default(""),
    location: z.string().refine(
      (key) => locationKeys.includes(key),
      { message: 'Unknown location key in locations.json' }
    ),
  }),
});

export const collections = {
  articles,
  photos,
  locations
};