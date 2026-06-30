import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(), // Opcional; se usa si lo defines en el frontmatter.
    description: z.string(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    readingTime: z.string().optional(),
    author: z.string(),
    folder: z.string(), // Campo requerido para filtrar por carpeta.
  }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(), // "AI & Machine Learning", "Data Science", "Software"
    tags: z.array(z.string()),
    pubDate: z.coerce.date(),
    image: z.string().optional(), // Cover image path
    liveUrl: z.string().optional(),
    githubUrl: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

export const collections = { blog, portfolio };

