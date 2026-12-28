# コンテンツ仕様・データスキーマ

**対象プロジェクト：北部九州 古代風土記案内**  
**仕様バージョン：v0.2.1**

## 1. 基本方針

記事は Markdown / MDX で管理する。記事本文がコンテンツの正本であり、Webサイトはその表示形態である。

Astro + Starlight の標準構成に合わせ、コンテンツは `src/content/docs/` に置く。Starlight 標準の `docsSchema()` を拡張し、プロジェクト固有の Frontmatter および出典台帳スキーマを `src/content.config.ts` の Zod スキーマで定義する。

スキーマ定義を JSON Schema 等に重複させない。`src/content.config.ts` を唯一の正（Single Source of Truth）とする。

## 2. ページ種別（`type`）

`type` は以下のいずれかを使用する。

### 記事ページ（歴史コンテンツ）

- `fudoki`：風土記本文・逸文の伝承記事
- `historical`：人物・氏族・歴史的出来事
- `worship`：神・祭祀・信仰
- `geography`：地理・地名・交通（海上交通・河川を含む）
- `site`：古墳・遺跡・神社等の場所
- `essay`：複数記事・史料を横断する考察
- `reading`：読む用・現代語訳層（忠実な現代語訳・原文対照・読み仮名・象徴人物解説・地図・構造図）
- `fiction`：読む用・小説層（創作明示・素材の条への `reading_ref` またはクロスオーバー時の `source_refs` 必須・人物イメージ挿絵は本層のみ許可）
- `kojiki`：『古事記』（九州関係段）の読む用・原文対照記事（`locator` / `variants` / `edition_pages` 必須）
- `nihon-shoki`：『日本書紀』（九州関係条）の読む用・原文対照記事（`一書`・`一云` 等の異伝分離表示、`locator` / `variants` / `edition_pages` 必須）

### 非記事ページ（トップ・導入・一覧）

- `index`：トップページ、国別入口ページ、テーマ別入口ページ、郡別読む用入口ページ、`kojiki/`・`nihon-shoki/` 案内ページ
- `guide`：サイト案内、風土記の読み方、編集方針などの解説ページ

Starlight の `index.mdx` 等のスプラッシュ／一覧ページでは、`type` を `index` または `guide`（あるいは未指定）とし、記事ページ用の必須項目（`region` / `source_status`）を強制しない。

読む用・三層構成および3書並列構成では、補助フィールドとして `layer`（`source` / `reading` / `fiction`）・`county`・`source_ref`・`reading_ref`・`fiction_ref`・`source_refs`（複数書物を横断する小説層が基盤層の各条・段へ戻るための参照配列）・`locator`・`variants`・`edition_pages` を利用できる。

今後のクロスオーバー創作小説は、既存の五か国別風土記小説（`src/content/docs/fiction/{hizen,bungo,chikuzen,chikugo,buzen}/`）を維持したまま、`src/content/docs/fiction/crossover/`（URL：`/fiction/crossover/<slug>/`）へ配置し、`source_refs` で基盤層（`fudoki/`・`reading/`・`kojiki/`・`nihon-shoki/`）の各条・段へ接続する。

## 3. 地域コード（`region`）

`region` は単一値または配列（複数地域指定可）で以下のコードを使用する。既存の単一値指定と後方互換。

- `chikuzen`
- `chikugo`
- `buzen`
- `bungo`
- `hizen`
- `cross-regional`：五か国を横断する記事
- `kyushu-wide`：九州広域に関わる記紀の段・条
- `outside-5-provinces`：北部九州五か国外（穴門・日向・新羅・大和など）を含む記事
- `unknown`：所在地が特定不能な場合

ディレクトリ名・ID・URLスラッグもこの綴りに統一する。`chikzen` のような誤記を使用しない。

## 4. 史料状態コード（`source_status`）

`source_status` は以下のいずれか。

- `surviving_text`：風土記本文が現存する地域・資料を扱う記事
- `fragmentary_quotation`：他文献等に引用された逸文を扱う記事
- `later_record`：後世の記録・伝承を中心に扱う記事
- `multiple_sources`：複数の異なる性格の史料を比較する記事

このフィールドは、史料そのものの完全性を保証するものではない。個々の底本・引用元・伝本状態・省略や脱落の有無は本文と出典台帳に記載する。

## 5. 公開状態（`draft`）

Starlight の `draft` を本番公開制御に使用する。

- `draft: true`：開発環境でのみ確認可能。本番ビルドに含めない。
- `draft: false` または未指定：本番ビルド対象。

独自の `status` フィールドは初期版では設けない。承認状態は GitHub Pull Request とレビュー履歴で管理する。未確認記事を `draft: false` にしてはならない。

## 6. 推奨 Frontmatter（記事ページ）

```yaml
---
title: 世田姫と佐嘉川の石神
description: 肥前国風土記・佐嘉郡に見える世田姫と石神の伝承を紹介する。
draft: true
type: fudoki
region: hizen
source_status: surviving_text
period:
  - ancient
tags:
  - 世田姫
  - 石神
  - 佐嘉郡
sources:
  - hizen-fudoki
related:
  - introduction/how-to-read-fudoki
---
```

- `id` はファイルパスから安定的に管理し、Frontmatter に重複して持たない。URL・ファイル名を変更する場合はリンク切れを確認する。
- `related` には先頭スラッシュなしの Starlight ドキュメントID（スラッグ）を記述し、表示時にサイトの `base` パスを付与してリンクを生成する。

## 7. 必須項目と任意項目

### 必須（記事ページ）

- `title`（Starlight 標準）
- `type`（記事種別10種のいずれか）
- `region`（単一値または1件以上の配列）
- `source_status`
- `kojiki` / `nihon-shoki` では追加で `locator`（非空文字列）・`variants`（配列、該当なしは `[]`）・`edition_pages`（文字列、実本未確認時は `""`）が必須
- `fiction` では `reading_ref` または `source_refs`（1件以上）が必須
- 本文の必須セクション：
  - `reading` / `kojiki` / `nihon-shoki`：`## 現代語訳` / `## 原文（対照）` / `## 出典・残存状況`
  - `fiction`：必須固定見出しなし（ただし本文中に「創作」の明示が必須）
  - その他（`fudoki` / `historical` / `worship` / `geography` / `site` / `essay`）：`## 概要` / `## 史料に書かれていること` / `## 出典・残存状況`

### 任意（記事ページ）

- `description`
- `draft`（新規作成時のテンプレートでは `draft: true` を既定とする）
- `period`
- `tags`
- `sources`（出典台帳 `src/data/sources/` のID参照）
- `related`（順方向の相互参照。相手側ページにはビルド時に「他書・関連段・小説からの参照（自動接続）」として逆リンクを自動生成するため、既存記事の手動二重管理は不要）
- `source_refs`（クロスオーバー小説等から複数の基盤記事へ直接戻るための参照配列）

非記事ページ（`type: index` / `type: guide` または未指定）では、Starlight 標準の `title` のみ必須とし、`region` / `source_status` および上記本文3セクションを強制しない。

記事本文の任意見出しは固定しない。短い伝承に不要なセクションを作らない。

## 8. 記事本文の標準構造

Starlight は Frontmatter の `title` を自動的にページの `<h1>` として描画するため、**本文先頭に `# 記事タイトル`（H1）を重ねて書かない**。本文は `## 概要`（H2）から始める。

```markdown
---
title: 記事タイトル
description: 記事の短い説明
draft: true
type: fudoki
region: hizen
source_status: surviving_text
sources:
  - hizen-fudoki
---

## 概要

何についての記事かを、初めて読む人にも分かるように説明する。

## 史料に書かれていること

**【史料記述】** 史料の記述内容を独自の要約で紹介する。史料の記述と、編集者による補足説明を区別する。

## 出典・残存状況

史料名、巻・郡・条、採用した底本・校訂本の該当ページ、逸文の場合は引用元文献と引用箇所を記載する。

## 歴史的背景（任意）

**【研究知見】** 根拠のある場合のみ追加する。

## 他史料との比較（任意）

根拠のある場合のみ追加する。

## 登場人物・神名・地名の説明（任意）

根拠のある場合のみ追加する。

## 考古学的知見（任意）

**【研究知見】** 根拠のある場合のみ追加する。

## 現在の土地との関係（任意）

所在地比定の確度（確定・有力説・候補・不明）を明記する。

## 後世伝承と変遷（任意）

:::note[後世伝承]
神社縁起・近世地誌など古代より後の記録を扱う場合は、成立・記録年代を明記し、古代の事実と区別する。
:::

## 独自考察・未解決の問題（任意）

:::caution[独自考察・未確定]
編集者による仮説・推論や未確定事項を明示する。
:::

## 年代・地理・交通の補足（任意）

根拠のある場合のみ追加する。

## 参考資料（任意）

出典台帳のIDと対応する資料や、補助的な参考文献を示す。

## 更新履歴（重要な訂正時のみ）

歴史的解釈や事実関係の重要な訂正を行った場合は、変更日・変更箇所・変更理由・新たに参照した資料・事実関係/解釈の別を記録する。
```

原文を掲載する場合は、底本・版・ページ・利用条件を明記する。現代語訳は既存訳を転載せず、独自要約を基本とする。

## 9. 情報区分の本文上の表記

本文の情報区分は `EDITORIAL_POLICY.md` と同一の4種類に統一する。

1. `史料記述`
2. `研究知見`
3. `後世伝承`
4. `独自考察・未確定`

### MVP 1.0 の標準記法

初期 MVP では専用 MDX コンポーネントを必須にせず、Starlight 標準の Markdown 記法で区別する。表示上の必要が明確になった時点で専用コンポーネント導入を検討する。

- **セクション単位で分離できる場合**：見出し名（例：`## 史料に書かれていること`、`## 考古学的知見`、`## 後世伝承と変遷`、`## 独自考察・未解決の問題`）によって区分を明示する。
- **同一セクション内で複数区分が混在する場合**：段落冒頭に太字ラベル接頭辞を付ける。
  - `**【史料記述】**`
  - `**【研究知見】**`
  - `**【後世伝承】**`
  - `**【独自考察・未確定】**`
- **誤読防止の注意喚起が必要な場合**：Starlight 標準の Aside（Callout）記法を使用する。
  - 後世伝承：`:::note[後世伝承] ... :::`
  - 独自考察・未確定：`:::caution[独自考察・未確定] ... :::`

## 10. 出典台帳（`src/data/sources/`）

初期版で独立管理する構造化データは `src/data/sources/` の出典台帳のみとする。場所・人物・神名・関係性の独立データ化は、記事数が20〜30本程度に達し、重複管理の課題が見えてから判断する。

### ファイル形式とID粒度

- `src/data/sources/` 配下に **1出典1ファイル（YAML：`*.yaml`）** で配置する（ファイル名の拡張子を除いた部分がそのまま出典IDとなる）。
- 出典台帳のスキーマは本節および §11 の `src/content.config.ts` を唯一の正とし、`SOURCE_CATALOG.md` に別形式のテンプレートを併存させない。
- 調査待ち段階では作品単位の仮ID（例：`hizen-fudoki.yaml`）で登録してよいが、複数版・複数引用元を併用する場合は版・文献単位（例：`hizen-fudoki-akimoto1958.yaml`、`shaku-nihongi-...yaml`）に分割して同名異版を区別する。
- 記事固有の該当ページや引用条文は台帳側に固定せず、記事本文の `## 出典・残存状況` に記載することで、同じ校訂本を複数記事で重複なく共有する。

### 出典台帳 YAML テンプレート

```yaml
# src/data/sources/hizen-fudoki.yaml
title: 肥前国風土記
source_type: primary # primary / later_record / research / official
preservation: surviving_text # surviving_text / fragmentary_quotation / not_applicable
work_period: 奈良時代

edition:
  title: ""
  editor_or_translator: ""
  publisher: ""
  publication_year: ""
  volume: ""
  isbn_or_identifier: ""

collation_editions: []
# 照合専用の現代校訂本（転載不可）を分離登録する場合のみ追加:
#   - title: ""
#     editor_or_translator: ""
#     publisher: ""
#     publication_year: ""
#     volume: ""
#     isbn_or_identifier: ""
#     url: "https://..."
#     notes: ""

digital_references: []
# 確認済みデジタル資料がある場合のみ追加:
#   - label: ""
#     url: "https://..."
#     accessed_date: "YYYY-MM-DD"

usage:
  text_reproduction: not_checked # allowed / not_allowed / not_checked
  translation_reproduction: not_allowed # allowed / not_allowed / not_checked
  notes: ""

verification:
  status: unverified # unverified / verified
  checked_by: ""
  checked_date: ""
```

- `source_type` は `primary` / `later_record` / `research` / `official` の4値とする。逸文の別は `source_type` に混ぜず、`preservation: fragmentary_quotation` で表す。
- 空欄や `unverified` を AI が推測で埋めてはならない。確認できた情報だけ記録する。
- `verification.status` が `unverified` の出典を、公開対象記事（`draft: false` または未指定）の確定書誌として表示しない。

## 11. Zod スキーマ実装の指針

以下は `src/content.config.ts` の基本構成である。Astro / Starlight の導入バージョンに合わせて import パスや型定義を確認する。

```ts
// src/content.config.ts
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
] as const;

const projectFields = z.object({
  type: z.enum([...articleTypes, 'guide', 'index']).optional(),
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
  schema: docsSchema({
    extend: projectFields,
  }).superRefine((data, ctx) => {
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
          url: z.string().url(),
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
```

注意：`docsSchema()` が提供する標準 Frontmatter（`title`、`description`、`draft`、`template`、`hero` 等）との重複定義を避ける。上記例は実装時の基準であり、導入する Astro / Starlight バージョンに合わせて型検証を行う。

## 12. バリデーション

ビルドおよび CI で以下を自動検証する。

### 12.1 Astro / Zod（`astro check` および `astro build`）

- 記事ページにおける Frontmatter の必須フィールド（`title` / `type` / `region` / `source_status`）
- `type` / `region` / `source_status` および出典台帳フィールドの許容値
- `sources` に指定された出典IDが `src/data/sources/` に存在すること（`reference('sources')` による自動検証）

### 12.2 検証スクリプト（`scripts/validate-content.mjs` 等）

- 公開対象の記事ページ（`draft !== true` かつ記事 `type`）に必須3セクション（`## 概要` / `## 史料に書かれていること` / `## 出典・残存状況`）が存在すること
- `related` に指定されたスラッグが公開対象ページとして存在すること
- 公開対象の記事ページが `verification.status: unverified` の出典のみに依存していないこと（警告または失敗）
- ビルド成果物（`dist/`）に `draft: true` の記事が出力されていないこと

初期版では、本文の意味内容や史料解釈の正しさを自動判定しようとしない。人間による編集レビューで確認する。

## 13. 図版・AI 生成挿絵の配置規約

記事や入口ページに挿絵を配置する場合は、`EDITORIAL_POLICY.md` §5.4 に準拠し以下を統一する。

- 配置先：`public/images/<region-or-section>/<slug>.webp`（例：`public/images/top/northern-kyushu-landscape.webp`、`public/images/hizen/seta-hime-stone.webp`）
- 表示コンポーネント：`src/components/ArchiveFigure.astro` を使用する（`base` パス自動付与、CLS 防止の `width` / `height` 必須指定、AI 生成イメージ注記・`alt` 自動補完）。
- 台帳記録：生成ツール・作成日・プロンプト概要・作成方針を `IMAGE_CREDITS.md` へ追記する。
- 記事本文で `.mdx` 拡張子を使用する場合も、見出し規約（H1 重複禁止、必須3セクション）は `.md` と同一とする。
