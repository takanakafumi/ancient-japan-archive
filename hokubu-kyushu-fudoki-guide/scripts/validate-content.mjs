import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const docsDir = path.join(projectRoot, 'src', 'content', 'docs');
const sourcesDir = path.join(projectRoot, 'src', 'data', 'sources');
const distDir = path.join(projectRoot, 'dist');

const ARTICLE_TYPES = new Set([
  'fudoki',
  'historical',
  'worship',
  'geography',
  'site',
  'essay',
]);

const REQUIRED_HEADINGS = [
  '## 概要',
  '## 史料に書かれていること',
  '## 出典・残存状況',
];

function walkFiles(dir, extensions) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: content };
  return {
    data: YAML.parse(match[1]) ?? {},
    body: match[2],
  };
}

function docFileToSlug(filePath) {
  const rel = path.relative(docsDir, filePath).replaceAll(path.sep, '/');
  const withoutExt = rel.replace(/\.(md|mdx)$/, '');
  if (withoutExt === 'index') return '';
  return withoutExt.replace(/\/index$/, '');
}

const errors = [];

// 1. Load sources catalog
const sourceMap = new Map();
for (const file of walkFiles(sourcesDir, ['.yaml', '.yml'])) {
  const id = path.relative(sourcesDir, file).replaceAll(path.sep, '/').replace(/\.(yaml|yml)$/, '');
  const data = YAML.parse(fs.readFileSync(file, 'utf8')) ?? {};
  sourceMap.set(id, data);
}

// 2. Load all docs
const docFiles = walkFiles(docsDir, ['.md', '.mdx']);
const docs = docFiles.map((file) => {
  const raw = fs.readFileSync(file, 'utf8');
  const { data, body } = parseFrontmatter(raw);
  const slug = docFileToSlug(file);
  const relPath = path.relative(projectRoot, file);
  return { file, relPath, slug, data, body };
});

const publishedSlugs = new Set(
  docs.filter((d) => d.data.draft !== true).map((d) => d.slug)
);

// 3. Validate docs
for (const doc of docs) {
  const isDraft = doc.data.draft === true;
  const isArticle = ARTICLE_TYPES.has(doc.data.type);

  // Check referenced sources exist
  if (Array.isArray(doc.data.sources)) {
    for (const srcId of doc.data.sources) {
      if (!sourceMap.has(srcId)) {
        errors.push(`${doc.relPath}: sources に未登録の出典ID '${srcId}' が指定されています`);
      } else if (!isDraft && isArticle) {
        const src = sourceMap.get(srcId);
        if (src?.verification?.status !== 'verified') {
          errors.push(
            `${doc.relPath}: 公開記事が未確認出典 '${srcId}'（verification.status: unverified）を参照しています`
          );
        }
      }
    }
  }

  // Check related links exist (and are published for published docs)
  if (Array.isArray(doc.data.related)) {
    for (const relSlug of doc.data.related) {
      const normalized = String(relSlug).replace(/^\/+|\/+$/g, '');
      if (!publishedSlugs.has(normalized)) {
        errors.push(
          `${doc.relPath}: related に存在しない、または非公開（draft）のスラッグ '${relSlug}' が指定されています`
        );
      }
    }
  }

  // Published article checks
  if (!isDraft && isArticle) {
    // No duplicate H1 in body (Starlight renders frontmatter title as H1)
    if (/^# /m.test(doc.body)) {
      errors.push(`${doc.relPath}: 本文内に H1（# ）が含まれています（Frontmatter title と重複します）`);
    }
    for (const heading of REQUIRED_HEADINGS) {
      const pattern = new RegExp(`^${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'm');
      if (!pattern.test(doc.body)) {
        errors.push(`${doc.relPath}: 公開記事に必須セクション '${heading}' がありません`);
      }
    }
  }

  // 4. Verify draft pages are excluded from production build output (dist/)
  if (isDraft && fs.existsSync(distDir)) {
    const htmlDir = path.join(distDir, doc.slug, 'index.html');
    const htmlFile = path.join(distDir, `${doc.slug}.html`);
    if (fs.existsSync(htmlDir) || fs.existsSync(htmlFile)) {
      errors.push(`${doc.relPath}: draft: true の記事が本番ビルド成果物 dist/ に出力されています`);
    }
  }
}

if (errors.length > 0) {
  console.error('❌ コンテンツ検証エラー:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

const draftCount = docs.filter((d) => d.data.draft === true).length;
const publishedCount = docs.length - draftCount;
console.log(
  `✅ コンテンツ検証OK: 公開ページ ${publishedCount} 件 / 下書き ${draftCount} 件 / 出典台帳 ${sourceMap.size} 件` +
    (fs.existsSync(distDir) ? '（dist/ の draft 非出力も確認済み）' : '')
);
