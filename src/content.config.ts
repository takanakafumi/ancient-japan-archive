import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';
import { REGION_CODES } from './utils/archive';

const articleTypes = [
  'fudoki',
  'historical',
  'worship',
  'geography',
  'site',
  'essay',
  'reading',
  'fiction',
  'kojiki',
  'nihon-shoki',
] as const;

const regionEnum = z.enum(REGION_CODES);

const projectFields = z.object({
  type: z.enum([...articleTypes, 'guide', 'index']).optional(),
  layer: z.enum(['source', 'reading', 'fiction']).optional(),
  county: z.string().optional(),
  source_ref: z.string().optional(),
  reading_ref: z.string().optional(),
  fiction_ref: z.string().optional(),
  source_refs: z.array(z.string()).optional(),
  locator: z.string().optional(),
  variants: z.array(z.string()).optional(),
  edition_pages: z.string().optional(),
  region: z.union([regionEnum, z.array(regionEnum)]).optional(),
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
        const hasValidRegion = Array.isArray(data.region)
          ? data.region.length > 0
          : Boolean(data.region);
        if (!hasValidRegion) {
          ctx.addIssue({
            code: 'custom',
            path: ['region'],
            message: '記事ページでは region が必須です（配列の場合は1件以上）',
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

      if (data.type === 'kojiki' || data.type === 'nihon-shoki') {
        if (!data.locator || !data.locator.trim()) {
          ctx.addIssue({
            code: 'custom',
            path: ['locator'],
            message: '記紀記事（kojiki / nihon-shoki）では巻・段・年月条の所在（locator）が必須です',
          });
        }
        if (data.variants === undefined) {
          ctx.addIssue({
            code: 'custom',
            path: ['variants'],
            message: '記紀記事（kojiki / nihon-shoki）では異伝一覧（variants、該当なしは []）が必須です',
          });
        }
        if (data.edition_pages === undefined) {
          ctx.addIssue({
            code: 'custom',
            path: ['edition_pages'],
            message: '記紀記事（kojiki / nihon-shoki）では edition_pages キー（未確認時は ""）が必須です',
          });
        }
      }

      if (data.type === 'fiction') {
        const hasReadingRef = Boolean(data.reading_ref);
        const hasSourceRefs = Boolean(data.source_refs && data.source_refs.length > 0);
        if (!hasReadingRef && !hasSourceRefs) {
          ctx.addIssue({
            code: 'custom',
            path: ['reading_ref'],
            message: '小説層（type: fiction）では reading_ref または source_refs（1件以上）が必須です',
          });
        }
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
