import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const docsDir = path.join(projectRoot, 'src', 'content', 'docs');
const sourcesDir = path.join(projectRoot, 'src', 'data', 'sources');
const distDir = path.join(projectRoot, 'dist');
const BASE_PATH = '/ancient-japan-archive';

const ARTICLE_TYPES = new Set([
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
]);

const REQUIRED_HEADINGS = [
  '## 概要',
  '## 史料に書かれていること',
  '## 出典・残存状況',
];

const REQUIRED_READING_HEADINGS = [
  '## 現代語訳',
  '## 原文（対照）',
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

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripHtmlToText(html) {
  return decodeEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function distHtmlToUrlPath(htmlFile) {
  const rel = path.relative(distDir, htmlFile).replaceAll(path.sep, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

function resolveLocalAsset(rawRef, pageUrlPath) {
  if (!rawRef) return null;
  if (
    rawRef.startsWith('http://') ||
    rawRef.startsWith('https://') ||
    rawRef.startsWith('mailto:') ||
    rawRef.startsWith('tel:') ||
    rawRef.startsWith('data:') ||
    rawRef.startsWith('#')
  ) {
    return null;
  }
  const clean = rawRef.split('#')[0].split('?')[0];
  if (!clean) return null;

  let relPath;
  if (clean.startsWith(BASE_PATH + '/')) {
    relPath = clean.slice(BASE_PATH.length);
  } else if (clean === BASE_PATH) {
    relPath = '/';
  } else if (clean.startsWith('/')) {
    // Missing base path!
    return { missing: true, reason: `baseパス(${BASE_PATH})欠落: ${rawRef}`, target: clean };
  } else {
    relPath = path.posix.resolve(pageUrlPath, clean);
  }

  const fsBase = path.join(distDir, relPath.replace(/^\/+/, ''));
  const candidates = relPath.endsWith('/')
    ? [path.join(fsBase, 'index.html')]
    : [fsBase, path.join(fsBase, 'index.html'), `${fsBase}.html`];

  const exists = candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile());
  if (!exists) {
    return { missing: true, reason: `リンク先/リソース不在: ${rawRef}`, target: relPath };
  }
  return { missing: false };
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

// 3. Validate source files & docs
for (const doc of docs) {
  const isDraft = doc.data.draft === true;
  const isArticle = ARTICLE_TYPES.has(doc.data.type);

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

  if (Array.isArray(doc.data.source_refs)) {
    for (const refSlug of doc.data.source_refs) {
      const normalized = String(refSlug).replace(/^\/+|\/+$/g, '');
      if (!publishedSlugs.has(normalized)) {
        errors.push(
          `${doc.relPath}: source_refs に存在しない、または非公開（draft）のスラッグ '${refSlug}' が指定されています`
        );
      }
    }
  }

  if (!isDraft && isArticle) {
    if (/^# /m.test(doc.body)) {
      errors.push(`${doc.relPath}: 本文内に H1（# ）が含まれています（Frontmatter title と重複します）`);
    }
    const isReadingLike =
      doc.data.type === 'reading' ||
      doc.data.type === 'kojiki' ||
      doc.data.type === 'nihon-shoki';
    const required = isReadingLike
      ? REQUIRED_READING_HEADINGS
      : doc.data.type === 'fiction'
        ? []
        : REQUIRED_HEADINGS;
    for (const heading of required) {
      const pattern = new RegExp(`^${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'm');
      if (!pattern.test(doc.body)) {
        errors.push(`${doc.relPath}: 公開記事に必須セクション '${heading}' がありません`);
      }
    }
    if (isReadingLike) {
      if (doc.body.includes('/images/fiction/')) {
        errors.push(
          `${doc.relPath}: 現代語訳・記紀記事（type: ${doc.data.type}）で小説層専用画像（/images/fiction/）は参照できません`
        );
      }
    }
    if (doc.data.type === 'kojiki' || doc.data.type === 'nihon-shoki') {
      if (typeof doc.data.locator !== 'string' || !doc.data.locator.trim()) {
        errors.push(`${doc.relPath}: 記紀記事（type: ${doc.data.type}）では locator が必須です`);
      }
      if (!Array.isArray(doc.data.variants)) {
        errors.push(`${doc.relPath}: 記紀記事（type: ${doc.data.type}）では variants 配列（該当なしは []）が必須です`);
      }
      if (typeof doc.data.edition_pages !== 'string') {
        errors.push(`${doc.relPath}: 記紀記事（type: ${doc.data.type}）では edition_pages 文字列（未確認時は ""）が必須です`);
      }
    }
    if (doc.data.type === 'fiction') {
      const hasValidReadingRef =
        typeof doc.data.reading_ref === 'string' &&
        publishedSlugs.has(doc.data.reading_ref.replace(/^\/+|\/+$/g, ''));
      const hasValidSourceRefs =
        Array.isArray(doc.data.source_refs) &&
        doc.data.source_refs.length > 0 &&
        doc.data.source_refs.every((s) => publishedSlugs.has(String(s).replace(/^\/+|\/+$/g, '')));
      if (!hasValidReadingRef && !hasValidSourceRefs) {
        errors.push(
          `${doc.relPath}: 小説層（type: fiction）は公開中の reading_ref または source_refs（1件以上）を指定する必要があります`
        );
      }
      if (!doc.body.includes('創作')) {
        errors.push(
          `${doc.relPath}: 小説層（type: fiction）には「創作」である旨の明示が必要です`
        );
      }
    }
  }

  if (isDraft && fs.existsSync(distDir)) {
    const htmlDir = path.join(distDir, doc.slug, 'index.html');
    const htmlFile = path.join(distDir, `${doc.slug}.html`);
    if (fs.existsSync(htmlDir) || fs.existsSync(htmlFile)) {
      errors.push(`${doc.relPath}: draft: true の記事が本番ビルド成果物 dist/ に出力されています`);
    }
  }
}

// 4. Generate published-page readability report & check internal links/images in dist/
const reportRows = [];
if (fs.existsSync(distDir)) {
  const htmlFiles = walkFiles(distDir, ['.html'])
    .filter((f) => path.basename(f) !== '404.html')
    .sort();

  for (const htmlFile of htmlFiles) {
    const html = fs.readFileSync(htmlFile, 'utf8');
    const urlPath = distHtmlToUrlPath(htmlFile);
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? decodeEntities(titleMatch[1]).replace(/\s*\|\s*北部九州 古代風土記案内$/, '').trim() : '(no title)';

    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    const mainHtml = mainMatch ? mainMatch[1] : html;
    const mainText = stripHtmlToText(mainHtml);
    const textLen = mainText.replace(/\s/g, '').length;
    if (/\*\*/.test(mainText)) {
      errors.push(`dist${urlPath}: 未解釈の '**' マークダウン強調記号がHTML本文に残っています`);
    }

    const imgMatches = [...mainHtml.matchAll(/<img\b[^>]*>/gi)];
    const imgCount = imgMatches.length;
    for (const im of imgMatches) {
      const altMatch = im[0].match(/\balt="([^"]*)"/i);
      if (!altMatch || !altMatch[1].trim()) {
        errors.push(`dist${urlPath}: alt属性が空または未指定の <img> が存在します`);
      }
    }

    // Check internal links & resources across full document
    const brokenRefs = [];
    for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
      const check = resolveLocalAsset(m[1], urlPath);
      if (check?.missing) {
        brokenRefs.push(check.reason);
      }
    }
    const uniqueBroken = [...new Set(brokenRefs)];
    for (const b of uniqueBroken) {
      errors.push(`dist${urlPath}: ${b}`);
    }

    reportRows.push({
      url: `${BASE_PATH}${urlPath}`,
      title,
      chars: textLen,
      images: imgCount,
      linkStatus: uniqueBroken.length === 0 ? 'OK' : `NG(${uniqueBroken.length})`,
    });
  }
}

if (reportRows.length > 0) {
  console.log('\n### 公開ページ読了性レポート（dist/）');
  console.log('| URL | タイトル | 本文文字数 | 画像数 | リンク/画像検証 |');
  console.log('| --- | --- | ---: | ---: | --- |');
  for (const row of reportRows) {
    console.log(`| \`${row.url}\` | ${row.title} | ${row.chars} | ${row.images} | ${row.linkStatus} |`);
  }
  console.log('');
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
const verifiedSourceCount = [...sourceMap.values()].filter(
  (s) => s?.verification?.status === 'verified'
).length;
console.log(
  `✅ コンテンツ検証OK: 公開ページ ${publishedCount} 件 / 下書き ${draftCount} 件 / 出典台帳 ${sourceMap.size} 件（確認済 ${verifiedSourceCount} 件）` +
    (fs.existsSync(distDir) ? '（dist/ の draft 非出力・全内部リンク・画像検証済み）' : '')
);
