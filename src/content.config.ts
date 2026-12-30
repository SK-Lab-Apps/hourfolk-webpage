import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** A source a claim rests on: the research itself, or an institution that reports it faithfully. Never a blog. */
const source = z.object({
  publisher: z.string().min(2),
  title: z.string().min(2),
  url: z.string().regex(/^https:\/\/\S+$/, 'https URL'),
  /** The year it was published, where it has one. */
  year: z.number().int().min(1880).max(2100).optional(),
});
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'YYYY-MM-DD');
const slug = z.string().regex(/^[a-z0-9-]+$/);

/** " | Hourfolk" is added to every <title>, which may be 60 characters at the most. */
const SEO_TITLE_MAX = 60 - ' | Hourfolk'.length;

/** What a guide is about: its label on the page and its shelf on /learn. */
export const TOPICS = {
  sessions: 'Sessions',
  phone: 'The phone',
  starting: 'Starting',
  attention: 'Attention',
  habits: 'Habits',
  surroundings: 'Surroundings',
} as const;
const topic = z.enum(Object.keys(TOPICS) as [keyof typeof TOPICS, ...(keyof typeof TOPICS)[]]);

/** Long-form guides at /learn/<slug>. The file name is the slug. */
const guides = defineCollection({
  loader: glob({ pattern: '**/[^_]*.mdx', base: './src/content/guides' }),
  schema: z.object({
    /** The H1. */
    title: z.string().min(10),
    /** <title> text without the site's name (it is added). */
    seoTitle: z.string().min(10).max(SEO_TITLE_MAX),
    description: z.string().min(120).max(155),
    /** One line under the H1. */
    dek: z.string().min(20).max(200),
    /** The direct answer, 40 to 60 words, set apart at the top of the page. */
    answer: z.string().min(150),
    topic,
    /** What someone types to find this page (also the Open Graph image's alt). */
    query: z.string().min(5),
    keywords: z.array(z.string()).max(8).default([]),
    datePublished: isoDate,
    dateModified: isoDate,
    /** The session length whose timer page this guide sends people to. */
    timer: z.number().int().min(10).max(120),
    /** Other guides to read next: written ones, or ones in the plan (src/content/plan.ts). */
    related: z.array(slug).min(3).max(4),
    /** Numbered in this order; <Cite n="1" /> in the text points at the first. */
    sources: z.array(source).min(2),
  }),
});

/** A page for one session length at /timer/<minutes>. The file name is the number of minutes. */
const timers = defineCollection({
  loader: glob({ pattern: '[0-9]*.mdx', base: './src/content/timers' }),
  schema: z.object({
    minutes: z.number().int().min(10).max(120),
    /** The H1. */
    title: z.string().min(10),
    seoTitle: z.string().min(10).max(SEO_TITLE_MAX),
    description: z.string().min(120).max(155),
    /** One line under the H1: what this length is good for. */
    dek: z.string().min(20).max(200),
    datePublished: isoDate,
    dateModified: isoDate,
    /** Guides this page links to: written ones, or ones in the plan. */
    guides: z.array(slug).min(2).max(4),
    /** Only if the page says something about how minds work: then it is sourced like a guide. */
    sources: z.array(source).default([]),
  }),
});

export const collections = { guides, timers };
