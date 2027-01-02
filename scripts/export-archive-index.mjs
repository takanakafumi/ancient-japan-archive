import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const docsDir = path.join(projectRoot, 'src', 'content', 'docs');
const sourcesDir = path.join(projectRoot, 'src', 'data', 'sources');
const outFile = path.join(projectRoot, 'public', 'data', 'fudoki-index.json');
const SITE_ORIGIN = 'https://takanakafumi.github.io/ancient-japan-archive';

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

function extractPlacesFromMdx(body, meta) {
  const places = [];
  const blockRegex = /<OsmLocationMap\b[\s\S]*?places=\{\[([\s\S]*?)\]\}/g;
  let blockMatch;
  while ((blockMatch = blockRegex.exec(body)) !== null) {
    const arrayBody = blockMatch[1];
    const objRegex = /\{([\s\S]*?)\}/g;
    let objMatch;
    while ((objMatch = objRegex.exec(arrayBody)) !== null) {
      const chunk = objMatch[1];
      const getStr = (key) => {
        const m = chunk.match(new RegExp(`${key}\\s*:\\s*['"\`]([\\s\\S]*?)['"\`]`, 'm'));
        return m ? m[1].trim() : '';
      };
      const getNum = (key) => {
        const m = chunk.match(new RegExp(`${key}\\s*:\\s*(-?\\d+(?:\\.\\d+)?)`, 'm'));
        return m ? Number(m[1]) : null;
      };
      const name = getStr('name');
      const lat = getNum('lat');
      const lng = getNum('lng');
      if (name && lat !== null && lng !== null) {
        places.push({
          name,
          modern: getStr('modern'),
          lat,
          lng,
          radiusMeters: getNum('radiusMeters') ?? 1000,
          certainty: getStr('certainty') || '候補',
          note: getStr('note'),
          region: meta.region ?? null,
          county: meta.county ?? null,
          articleSlug: meta.slug,
          articleTitle: meta.title,
          articleUrl: `${SITE_ORIGIN}/${meta.slug}/`,
        });
      }
    }
  }
  return places;
}

// 1. Load sources
const sources = walkFiles(sourcesDir, ['.yaml', '.yml'])
  .sort()
  .map((file) => {
    const id = path.relative(sourcesDir, file).replaceAll(path.sep, '/').replace(/\.(yaml|yml)$/, '');
    const data = YAML.parse(fs.readFileSync(file, 'utf8')) ?? {};
    return {
      id,
      title: data.title ?? id,
      source_type: data.source_type ?? null,
      preservation: data.preservation ?? null,
      work_period: data.work_period ?? null,
      verification_status: data.verification?.status ?? 'unverified',
      digital_references: Array.isArray(data.digital_references) ? data.digital_references : [],
    };
  });

// 2. Load published articles and places
const articles = [];
const places = [];

for (const file of walkFiles(docsDir, ['.md', '.mdx']).sort()) {
  const raw = fs.readFileSync(file, 'utf8');
  const { data, body } = parseFrontmatter(raw);
  if (data.draft === true) continue;
  if (!ARTICLE_TYPES.has(data.type)) continue;

  const slug = docFileToSlug(file);
  const article = {
    slug,
    url: `${SITE_ORIGIN}/${slug}/`,
    title: data.title ?? '',
    description: data.description ?? '',
    type: data.type,
    layer:
      data.layer ??
      (data.type === 'fiction'
        ? 'fiction'
        : data.type === 'reading' || data.type === 'kojiki' || data.type === 'nihon-shoki'
          ? 'reading'
          : 'source'),
    region: data.region ?? null,
    county: data.county ?? null,
    source_status: data.source_status ?? null,
    locator: data.locator ?? null,
    variants: Array.isArray(data.variants) ? data.variants : [],
    edition_pages: typeof data.edition_pages === 'string' ? data.edition_pages : null,
    tags: Array.isArray(data.tags) ? data.tags : [],
    sources: Array.isArray(data.sources) ? data.sources : [],
    source_ref: data.source_ref ?? null,
    reading_ref: data.reading_ref ?? null,
    fiction_ref: data.fiction_ref ?? null,
    source_refs: Array.isArray(data.source_refs) ? data.source_refs : [],
  };
  articles.push(article);
  if (article.type !== 'fiction') {
    places.push(...extractPlacesFromMdx(body, article));
  }
}

const fudokiReadingCount = articles.filter((a) => a.type === 'reading').length;
const kojikiCount = articles.filter((a) => a.type === 'kojiki').length;
const nihonShokiCount = articles.filter((a) => a.type === 'nihon-shoki').length;

const payload = {
  schemaVersion: '1.1.0',
  archiveTitle: '北部九州 古代風土記案内',
  siteUrl: SITE_ORIGIN,
  licenseNote: 'メタデータ・地名比定一覧は外部アーカイブ連携（ResoWorld等）やGIS参照用に出力しています。史料解釈の四区分および比定確度（確定・有力説・候補・不明）を保持して利用してください。',
  summary: {
    articleCount: articles.length,
    fudokiReadingCount,
    kojikiCount,
    nihonShokiCount,
    readingCount: fudokiReadingCount + kojikiCount + nihonShokiCount,
    fictionCount: articles.filter((a) => a.type === 'fiction').length,
    themeAndSourceCount: articles.filter(
      (a) =>
        a.type !== 'reading' &&
        a.type !== 'fiction' &&
        a.type !== 'kojiki' &&
        a.type !== 'nihon-shoki'
    ).length,
    placeCount: places.length,
    sourceCount: sources.length,
    verifiedSourceCount: sources.filter((s) => s.verification_status === 'verified').length,
  },
  articles,
  places,
  sources,
};

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(payload, null, 2) + '\n', 'utf8');
console.log(
  `✅ 構造化JSON出力完了: ${path.relative(projectRoot, outFile)}（記事 ${payload.summary.articleCount} 件 / 地図比定地 ${payload.summary.placeCount} 地点 / 出典 ${payload.summary.verifiedSourceCount}/${payload.summary.sourceCount} 件確認済）`
);
