import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';

const articleTypes = [
  'fudoki',
  'historical',
  'worship',
  'geography',
  'site',
  'essay',
  'reading',
  'fiction',
] as const;

const projectFields = z.object({
  type: z.enum([...articleTypes, 'guide', 'index']).optional(),
  layer: z.enum(['source', 'reading', 'fiction']).optional(),
  county: z.string().optional(),
  source_ref: z.string().optional(),
  reading_ref: z.string().optional(),
  fiction_ref: z.string().optional(),
  region: z
    .enum([
      'chikuzen',
      'chikugo',
      'buzen',
      'bungo',
      'hizen',
      'cross-regional',
    ])
    .optional(),
  source_status: z
    .enum([
      'surviving_text',
      'fragmentary_quotation',
      'later_record',
      'multiple_sources',
    ])
    .optional(),
  period: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  sources: z.array(reference('sources')).optional(),
  related: z.array(z.string()).optional(),
});

const docs = defineCollection({
  loader: docsLoader(),
  schema: (context) =>
    docsSchema({
      extend: projectFields,
    })(context).superRefine((data, ctx) => {
      const isArticle =
        data.type !== undefined &&
        data.type !== 'guide' &&
        data.type !== 'index';

      if (isArticle) {
        if (!data.region) {
          ctx.addIssue({
            code: 'custom',
            path: ['region'],
            message: '記事ページでは region が必須です',
          });
        }
        if (!data.source_status) {
          ctx.addIssue({
            code: 'custom',
            path: ['source_status'],
            message: '記事ページでは source_status が必須です',
          });
        }
      }

      if (data.type === 'fiction' && !data.reading_ref) {
        ctx.addIssue({
          code: 'custom',
          path: ['reading_ref'],
          message: '小説層（type: fiction）では素材の条への reading_ref が必須です',
        });
      }
    }),
});

const sources = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/data/sources' }),
  schema: z.object({
    title: z.string(),
    source_type: z.enum(['primary', 'later_record', 'research', 'official']),
    preservation: z
      .enum(['surviving_text', 'fragmentary_quotation', 'not_applicable'])
      .optional(),
    work_period: z.string().optional(),
    edition: z.object({
      title: z.string().default(''),
      editor_or_translator: z.string().default(''),
      publisher: z.string().default(''),
      publication_year: z.string().default(''),
      volume: z.string().default(''),
      isbn_or_identifier: z.string().default(''),
    }),
    collation_editions: z
      .array(
        z.object({
          title: z.string(),
          editor_or_translator: z.string().default(''),
          publisher: z.string().default(''),
          publication_year: z.string().default(''),
          volume: z.string().default(''),
          isbn_or_identifier: z.string().default(''),
          url: z.url().optional(),
          notes: z.string().default(''),
        })
      )
      .default([]),
    digital_references: z
      .array(
        z.object({
          label: z.string(),
          url: z.url(),
          accessed_date: z.string().optional(),
        })
      )
      .default([]),
    usage: z.object({
      text_reproduction: z.enum(['allowed', 'not_allowed', 'not_checked']),
      translation_reproduction: z.enum(['allowed', 'not_allowed', 'not_checked']),
      notes: z.string().default(''),
    }),
    verification: z.object({
      status: z.enum(['unverified', 'verified']),
      checked_by: z.string().default(''),
      checked_date: z.string().default(''),
    }),
  }),
});

export const collections = { docs, sources };
