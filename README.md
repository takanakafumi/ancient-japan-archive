# ancient-japan-archive（北部九州 古代史アーカイブ）

古代日本の九州（特に北部九州五か国：筑前・筑後・豊前・豊後・肥前）に関わる古典を、**『風土記』『古事記』『日本書紀』の3書並列の基盤層＋小説層（創作）**として整理するデジタル地域史アーカイブです。

- **公開 URL（GitHub Pages）**：https://takanakafumi.github.io/ancient-japan-archive/
- **技術構成**：Astro + Starlight（静的サイト／Markdown・MDX 正本／Zod スキーマ／GitHub Actions）

## アーカイブ構成（3書並列＋小説層）

- **基盤層（3書並列・独立管理）**
  - **『風土記』**：北部九州五か国の現存本文（肥前・豊後）および逸文（筑前・筑後・豊前）
    - `src/content/docs/fudoki/`（原文層・要約）
    - `src/content/docs/reading/`（読む用：現代語訳・原文対照・象徴人物解説・地図・関係図）
  - **『古事記』**（九州関係・段単位）：`src/content/docs/kojiki/`
  - **『日本書紀』**（九州関係・年月条単位、`一書`・`一云` 異伝分離表示）：`src/content/docs/nihon-shoki/`
- **創作層（小説層）**
  - 既存の風土記版小説（5か国・11編維持）：`src/content/docs/fiction/{hizen,bungo,chikuzen,chikugo,buzen}/`
  - 今後のクロスオーバー創作小説（Step 5 予定）：`src/content/docs/fiction/crossover/`（`source_refs` で基盤層の各条・段へ直接接続）
- **横断テーマ・出典台帳**
  - `src/content/docs/{people,worship,geography,sites,essays,introduction,sources}/`
  - `src/data/sources/`（1出典1ファイル YAML。パブリックドメイン底本と照合専用校訂本を分離管理）

## 編集原則（抜粋）

1. 史料記述・研究知見・後世伝承・独自考察（未確定）の4区分を分離する。
2. 3書は成立事情・視点が異なるため、いずれか一方を「正しい話」とせず並列に保持する。
3. 『日本書紀』の異伝（「一書」「一云」等）は本文から明確に分離表示する。
4. 史料の記述・書誌・ページ番号・現代語訳を推測で埋めず、著作権残存中の現代訳・校訂は転載しない。
5. 後世の神社縁起・祭神等を根拠なく古代へ遡らせず、人物・神名・地名を安易に同一視しない。
6. 人物イメージの挿絵は小説層のみに置き、現代語訳・記紀層では象徴アイコンで示す。

詳細は [EDITORIAL_POLICY.md](./EDITORIAL_POLICY.md) を参照してください。

## ディレクトリ構成

```text
ancient-japan-archive/
├── .github/workflows/deploy.yml   # GitHub Pages ビルド・検証・デプロイ
├── README.md
├── EDITORIAL_POLICY.md
├── CONTENT_SCHEMA.md
├── IMPLEMENTATION_SPEC.md
├── SOURCE_CATALOG.md
├── IMAGE_CREDITS.md
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
├── scripts/                       # 検証・JSON出力スクリプト
├── public/                        # 静的画像・構造化インデックスJSON
└── src/
    ├── content.config.ts          # 唯一の正となる Zod スキーマ
    ├── components/
    ├── utils/
    ├── styles/
    ├── data/sources/              # 出典台帳（YAML）
    └── content/docs/
        ├── index.mdx
        ├── introduction/
        ├── fudoki/                # 『風土記』原文層・要約
        ├── reading/               # 『風土記』現代語訳層＋3書入口
        ├── kojiki/                # 『古事記』（九州関係）
        ├── nihon-shoki/           # 『日本書紀』（九州関係）
        ├── fiction/               # 小説層（五か国＋将来の crossover/）
        ├── people/ worship/ geography/ sites/ essays/
        └── sources/
```

## ローカル開発・検証

```bash
npm ci
npm run dev
```

ビルド・検証一式（`astro check` → `export:data` → `astro build` → `validate`）：

```bash
npm run verify
```

個別実行：

```bash
npm run check      # TypeScript・Zod スキーマ検証
npm run build      # 構造化JSON出力＋静的ビルド
npm run validate   # draft 非出力・必須見出し・内部リンク・画像・読了性検証
```

## 仕様ドキュメント一覧

| ファイル | 役割 |
| --- | --- |
| [README.md](./README.md) | プロジェクト概要・構成・開発手順 |
| [EDITORIAL_POLICY.md](./EDITORIAL_POLICY.md) | 編集思想・史料批判・著作権・AI運用 |
| [CONTENT_SCHEMA.md](./CONTENT_SCHEMA.md) | 記事形式・Frontmatter・Zod・出典台帳・ディレクトリ配置 |
| [IMPLEMENTATION_SPEC.md](./IMPLEMENTATION_SPEC.md) | Web構成・画面・機能・CI/CD・受け入れ条件 |
| [SOURCE_CATALOG.md](./SOURCE_CATALOG.md) | 史料・書誌情報台帳と確認ルール |
| [IMAGE_CREDITS.md](./IMAGE_CREDITS.md) | 生成画像・挿絵のクレジット台帳 |
