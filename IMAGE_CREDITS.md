# 図版・挿絵メタデータ台帳

本アーカイブに掲載する画像・図版・AI 生成挿絵の作成根拠・利用条件・メタデータを記録します。

運用方針の正本は [`EDITORIAL_POLICY.md`](./EDITORIAL_POLICY.md) §5.4・[`CONTENT_SCHEMA.md`](./CONTENT_SCHEMA.md) §13・[`IMPLEMENTATION_SPEC.md`](./IMPLEMENTATION_SPEC.md) §4.4 を参照してください。

## 共通スタイル規約（AI 生成挿絵）

- **原文層・現代語訳層**：落ち着いた墨絵・淡彩版画・古図版・資料館パネル調を基調とし、人物の顔・装束や後世の建築（鳥居・城郭・近代構造物等）の断定描写を避け、川・石・海岸・山稜・古墳丘・神域の風景や象徴表現を優先する。
- **小説層（創作）**：創作と明示された小説層に限り、読み手の関心を引き寄せる魅力的な人物画・ドラマチックな挿絵を積極採用する。作品ごとの主題に合わせて多様な画風（現代和風アニメ映画調、現代日本画モダン・岩絵具、シネマティック歴史絵画、劇画・墨筆アート、幻想デジタルペインティング、現代透明水彩装画など）を試みてよく、各作品の画風ラベルを本台帳に記録する。
- 文字・落款・印章・ウォーターマークを画像内に生成しない。
- すべての AI 生成挿絵は `ArchiveFigure.astro` を通じて配置し、「史料に基づく復元図ではなくイメージ挿絵（AI生成）」である旨のキャプションと `alt` テキストを付与する（小説層は `variant="fiction"` により創作イメージであることを明示）。

## 登録一覧

| ファイルパス | 掲載ページ | 種別 | 生成ツール／作成元 | 作成日 | サイズ・形式 | プロンプト概要・作成方針 |
| --- | --- | --- | --- | --- | --- | --- |
| `public/images/top/northern-kyushu-landscape.webp` | トップページ（`index.mdx`） | AI生成イメージ挿絵（非復元図） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約91KB） | 霞む山稜、静かな川と入江、苔むした川石と遠景の松。和紙調・墨絵/淡彩版画スタイル。人物・文字・後世建築・現代要素なし。 |
| `public/images/hizen/saga-camphor.webp` | 肥前国：佐嘉郡の地名起源 | AI生成イメージ挿絵（非復元図） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約100KB） | 霞む丘陵と穏やかな川辺に立つ巨楠のシルエット。和紙調・墨絵/淡彩版画。人物・文字・鳥居・現代要素なし。 |
| `public/images/hizen/seta-hime-stone.webp` | 肥前国：世田姫と佐嘉川の石神 | AI生成イメージ挿絵（非復元図） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約132KB） | 澄んだ川辺の苔むした自然石と上流へ集まる小魚の影。和紙調・墨絵/淡彩版画。しめ縄・鳥居・人物・文字なし。 |
| `public/images/hizen/matsura-tamashima.webp` | 肥前国：松浦郡の伝承 | AI生成イメージ挿絵（非復元図） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約85KB） | 川石のある清らかな渓流から静かな入江と霞む海岸峯を望む風景。和紙調・墨絵/淡彩版画。人物・舟・文字なし。 |
| `public/images/chikugo/iwai-kofun.webp` | 筑後国：筑紫君磐井の墓（上妻県） | AI生成イメージ挿絵（非復元図） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約108KB） | 霞む筑紫平野の背景に静かに横たわる古墳丘と苔むした石造物のシルエット。和紙調・墨絵/淡彩版画。人物・文字・現代要素なし。 |
| `public/images/chikugo/sakakai-pass.webp` | 筑後国：筑紫の国名由来と甕依姫 | AI生成イメージ挿絵（非復元図） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約133KB） | 深い霧が漂う国境の山道と険しい坂、木立と静かな尾根。和紙調・墨絵/淡彩版画。人物・鳥居・文字なし。 |
| `public/images/buzen/kawara-mountains.webp` | 豊前国：田河郡鹿春郷と香春岳 | AI生成イメージ挿絵（非復元図） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約112KB） | 清らかな小川のほとりから望む三つの連なる石灰岩質の山峯と薄霧。和紙調・墨絵/淡彩版画。人物・近代採石場・文字なし。 |
| `public/images/reading/matsura-hirefuri-symbols.webp` | 読む用（現代語訳層）：鏡渡と褶振峯 | AI生成イメージ挿絵（非復元図・象徴） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約122KB） | 川石の上の古銅鏡と麻紐・苔に流れる白い領巾、背後に霞む丘と山頂の沼。人物の顔・装束・鳥居・文字なし。 |
| `public/images/reading/matsura-chika-islands.webp` | 読む用（現代語訳層）：値嘉郷・値嘉嶋 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約85KB） | 磯石の上の鮑殻と、西海に重なる多数の霞んだ島影・立ち昇る薄い煙。人物・舟・近代建築・文字なし。 |
| `public/images/reading/matsura-kashu-mist.webp` | 読む用（現代語訳層）：賀周里・逢鹿駅・登望駅・大家島 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約115KB） | 霞む入江の海蝕洞窟、丸石と流れ着いた海藻、霧の松林へ続く海辺の小道。人物・動物・鳥居・文字なし。 |
| `public/images/fiction/otohihimeko-hill.webp` | 小説層（創作）：褶振峯——領巾と麻糸 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約133KB） | 夕霧の山上から遠ざかる小舟へ白い領巾を振る古代女性の後ろ姿〜横顔。小説層専用。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/chika-abalone-envoy.webp` | 小説層（創作）：値嘉嶋——木の皮の鮑 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約142KB） | 島辺の磯で木の皮の鮑見本を差し出す首長と小舟の使者。小説層専用（※使者の笠・装束は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/saga-kenjo-clay.webp` | 小説層（創作）：賢女——下田の土と馬形 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約129KB） | 霞む川辺で土から人形と馬形を成形する二人の古代女性（後ろ姿〜横顔）。小説層専用（※装束・髪型・道具は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/kii-himekoso-loom.webp` | 小説層（創作）：姫社——風を飛ぶ幡と織機の夢 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約118KB） | 谷霧を舞う白い幡と霞の中に浮かぶ織機の幻影を見上げる珂是古の後ろ姿。小説層専用（※装束・笠・織機は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/kanzaki-kotoki-harp.webp` | 小説層（創作）：琴木岡——樟になった御琴 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約147KB） | 平野を望む岡の大樟と根元の古琴、風の音に佇む二人の後ろ姿。小説層専用（※琴の造形・装束は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/sonogi-three-jewels.webp` | 小説層（創作）：具足玉——早岐の三つの玉 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約157KB） | 夕暮れの入江で木箱を開き三つの玉を使者へ差し出す老人の横顔。小説層専用（※人物の風貌・装束・木箱は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/hayami-tano-white-bird.webp` | 小説層（創作）：田野——白鳥になった餅 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約116KB） | 黄金色の高原水田と空になった的の杭の上を白鳥が連山の彼方へ飛び去る夕景。小説層専用（※遠景人物・装束は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/hayami-kubimine-deer.webp` | 小説層（創作）：頸峰——苗を守った鹿の誓い | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約120KB） | 朝霧の棚田と木柵の傍らで鹿と向き合い手を下ろす田主の後ろ姿。小説層専用（※人物の装束・笠は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/chikuzen-itote-sakaki.webp` | 小説層（創作）：引嶋の賢木——五十跡手の出迎え | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約114KB） | 海峡の霧の中、勾玉・鏡・剣を掛けた榊を舳先に立てて遠方の船団を迎える五十跡手の後ろ姿。小説層専用（※船・装束は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/chikugo-iwai-stone-court.webp` | 小説層（創作）：上妻の石人——磐井の墓 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約121KB） | 夕暮れの丘で石人・石盾の傍らに立ち平野を見渡す首長の後ろ姿。小説層専用（※人物・石造物配置は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/buzen-kawara-shinra-god.webp` | 小説層（創作）：香春三岳——海を渡った神と銅 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約127KB） | 朝霧の清らかな河原から石灰岩質の三つの峯を見上げる渡来の二人（後ろ姿）。小説層専用（※人物・装束・笠は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/reading/bungo-hayami-beppu-yufu.webp` | 読む用（現代語訳層）：豊後国速見郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約117KB） | 赤みを帯びた自然の湯沼と苔むした岩場から立ちのぼる湯けむり、背後に霞む双耳峰の由布岳。人物・鳥居・建築・文字なし。 |
| `public/images/reading/bungo-ama-kunisaki-coast.webp` | 読む用（現代語訳層）：豊後国海部郡・大分郡・国埼郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約112KB） | 松林の岬と豊後水道へ開ける静かな入江、霞の中に連なる国東半島の稜線。人物・舟・鳥居・文字なし。 |
| `public/images/reading/chikuzen-shika-sandbar.webp` | 読む用（現代語訳層）：筑前国糟屋郡・博多湾岸ほか | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-28 | 1200×675 / WebP（約99KB） | 博多湾を横切る松並木の長い砂州（海の中道）と遠方に浮かぶ志賀島の島影。人物・舟・近代建築・文字なし。 |
| `public/images/reading/bungo-sokki-white-bird.webp` | 読む用（現代語訳層）：豊後国総記 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約74KB） | 朝霧の野と草原から遠方の連山へ飛び立つ白鳥の群れ。和紙調・墨絵/淡彩版画。人物・建築・鳥居・文字なし。 |
| `public/images/reading/bungo-hita-mikuma-steam.webp` | 読む用（現代語訳層）：豊後国日田郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約126KB） | 苔むした岩場のある三隈川の穏やかな流れと、五馬山方面の斜面から立ちのぼる霧と湯けむり。和紙調・墨絵/淡彩版画。人物・舟・橋・鳥居・文字なし。 |
| `public/images/reading/bungo-kuju-highland.webp` | 読む用（現代語訳層）：豊後国球珠郡・直入郡・大野郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約87KB） | 草原と岩が点在する高原から望む久住連山と薄い噴煙。和紙調・墨絵/淡彩版画。人物・動物・道路・建築・文字なし。 |
| `public/images/reading/chikuzen-ito-white-stones.webp` | 読む用（現代語訳層）：筑前国怡土郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約85KB） | 玄界灘の静かな波打ち際（深江海岸方面）の砂地に並ぶ二つの丸い白い自然石と霞む島影。和紙調・墨絵/淡彩版画。人物・舟・しめ縄・鳥居・文字なし。 |
| `public/images/reading/chikuzen-onga-estuary.webp` | 読む用（現代語訳層）：筑前国遠賀川河口・洞海湾 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約110KB） | 葦原と低い砂州を巡り松林の岬から霞む外海へ開ける遠賀川河口と洞海湾。和紙調・墨絵/淡彩版画。人物・舟・橋・近代構造物・文字なし。 |
| `public/images/reading/hizen-sokki-shiranui.webp` | 読む用（現代語訳層）：肥前国総記 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約83KB） | 藍色の闇夜の入江と松の尾根、沖合の水面に淡く連なる不知火の光。和紙調・墨絵/淡彩版画。人物・舟・灯籠・建築・文字なし。 |
| `public/images/reading/hizen-kii-mist-mountain.webp` | 読む用（現代語訳層）：肥前国基肆郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約84KB） | 深い白霧に包まれ松・杉の梢が浮かぶ基肆山（霧之国）の急峻な稜線。和紙調・墨絵/淡彩版画。人物・城郭・石垣・鳥居・文字なし。 |
| `public/images/reading/hizen-tsukushi-plain-camphor.webp` | 読む用（現代語訳層）：肥前国養父・三根・神埼・小城郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約123KB） | 琴木岡を思わせる大樟の丘から幾筋もの川の流れる筑紫平野と脊振山系を望む風景。和紙調・墨絵/淡彩版画。人物・集落・建築・鳥居・文字なし。 |
| `public/images/reading/hizen-kishima-tara-spring.webp` | 読む用（現代語訳層）：肥前国杵島・藤津郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約125KB） | 湯けむりの立つ自然の岩場の湧湯池と、背後に重なる杵島山・多良岳の霞む山稜。和紙調・墨絵/淡彩版画。人物・湯屋・屋根・鳥居・文字なし。 |
| `public/images/reading/hizen-sonogi-hayakito.webp` | 読む用（現代語訳層）：肥前国彼杵郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約117KB） | 苔むした岩岬と松林の間を流れる早岐瀬戸と、島影が霞む穏やかな大村湾。和紙調・墨絵/淡彩版画。人物・舟・橋・建築・文字なし。 |
| `public/images/reading/hizen-takaku-unzen.webp` | 読む用（現代語訳層）：肥前国高来郡 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約97KB） | 湯けむりの漂う雲仙（高来峰）の岩稜と松林の先に広がる霞む有明海。和紙調・墨絵/淡彩版画。人物・舟・建築・鳥居・文字なし。 |
| `public/images/reading/chikugo-mike-great-tree.webp` | 読む用（現代語訳層）：筑後国生葉・三毛・腹赤魚 | AI生成イメージ挿絵（非復元図・風景） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約144KB） | 有明海東岸の干潟を見下ろす巨大な古樹のシルエットと遠方に霞む多良岳。和紙調・墨絵/淡彩版画。人物・舟・建築・しめ縄・鳥居・文字なし。 |
| `public/images/fiction/crossover-jingu-fish.webp` | クロスオーバー小説（創作）：魚は約束を覚えている | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約167KB） | 【現代和風アニメ映画調】朝陽が差し込む玉島小河で、光の粒の中に躍る鮎と裳の糸を手にする気長足姫尊の人物画。小説層専用（※装束・髪型・道具は創作上の意匠であり史実復元ではない）。文字なし。 |
| `public/images/fiction/crossover-itote-speeches.webp` | クロスオーバー小説（創作）：書き換えられた名乗り | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約233KB） | 【現代日本画モダン・岩絵具＆金箔調】群青の波と金箔の朝霧が漂う引嶋の磯で、鋭い眼差しで榊に勾玉・鏡・剣を結ぶ五十跡手と都の使者、沖の朱塗りの船。小説層専用（※装束・船・宝物配置は創作上の意匠であり史実復元ではない）。文字なし。 |
| `public/images/fiction/crossover-kumawani-gate.webp` | クロスオーバー小説（創作）：潮の引いた入江で | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約155KB） | 【シネマティック歴史油彩調】厚い雲間から銀の光が差す引き潮の遠賀川河口で、根付きの五百枝賢木を船首に抱える精悍な熊鰐と沖の大船団。小説層専用（※装束・船は創作上の意匠であり史実復元ではない）。文字なし。 |
| `public/images/fiction/crossover-iwai-stone.webp` | クロスオーバー小説（創作）：折られた石の腕 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約196KB） | 【劇画・深紅の夕焼け墨筆調】燃え立つ深紅の夕空の上妻の丘で、石人・石馬を前に鎧の紐を解く磐井と、戦塵の方角を睨む葛子。小説層専用（※甲冑・装束・石造物配置は創作上の意匠であり史実復元ではない）。文字なし。 |
| `public/images/fiction/crossover-keiko-tsuchigumo.webp` | クロスオーバー小説（創作）：「土蜘蛛」と呼ぶ声 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約146KB） | 由布岳麓の赤湯泉と洞窟の影を前に、赤い泥の鉢を抱える速津媛と灰を肩に付けた使い。小説層専用（※装束・装飾・器は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/crossover-satehiko-farewell.webp` | クロスオーバー小説（創作）：記録に載らない領巾 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約128KB） | 朝霧の栗川の浅瀬で、切れた紐を握りながら沈む銅鏡を見つめる弟日姫子と対岸の旅人の遠景。小説層専用（※装束・鏡の意匠は創作上のものであり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
| `public/images/fiction/crossover-munakata-jewels.webp` | クロスオーバー小説（創作）：海北道中の玉 | AI生成創作イメージ挿絵（小説層専用・人物あり） | Gemini 画像生成（Antigravity `generate_image`） | 2026-12-29 | 1200×675 / WebP（約105KB） | 田島の浜辺で、碧の勾玉を掌に差し出す胸肩の祝と木簡・巻物を抱える都の使い、沖に霞む大島。小説層専用（※装束・笠・船・木簡は創作上の意匠であり史実復元ではない）。和紙調・墨絵/淡彩版画。文字なし。 |
