// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://takanakafumi.github.io',
  base: '/ancient-japan-archive',
  integrations: [
    starlight({
      title: '北部九州 古代風土記案内',
      description:
        '風土記を入口として北部九州五か国の古代の土地・人々・神々・祭祀を史料根拠とともに紹介するデジタル地域史アーカイブ',
      defaultLocale: 'root',
      locales: {
        root: {
          label: '日本語',
          lang: 'ja',
        },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/takanakafumi/ancient-japan-archive',
        },
      ],
      customCss: ['./src/styles/custom.css'],
      components: {
        Footer: './src/components/ArchiveFooter.astro',
      },
      sidebar: [
        {
          label: '小説から読む（全18編）',
          collapsed: false,
          items: [
            { label: '小説ライブラリ（全18編）', slug: 'fiction' },
            {
              label: 'クロスオーバー小説（7編）',
              collapsed: false,
              items: [
                { label: 'クロスオーバー小説 案内', slug: 'fiction/crossover' },
                { label: '1. 魚は約束を覚えている（神功皇后）', slug: 'fiction/crossover/jingu-fish-remembers' },
                { label: '2. 書き換えられた名乗り（五十跡手）', slug: 'fiction/crossover/itote-two-speeches' },
                { label: '3. 潮の引いた入江で（熊鰐）', slug: 'fiction/crossover/kumawani-water-gate' },
                { label: '4. 折られた石の腕（筑紫君磐井）', slug: 'fiction/crossover/iwai-unbroken-stone' },
                { label: '5. 「土蜘蛛」と呼ぶ声（速津媛・景行巡幸）', slug: 'fiction/crossover/keiko-line-of-tsuchigumo' },
                { label: '6. 記録に載らない領巾（狭手彦・弟日姫子）', slug: 'fiction/crossover/satehiko-unrecorded-farewell' },
                { label: '7. 海北道中の玉（宗像三女神）', slug: 'fiction/crossover/munakata-sea-road-jewels' },
              ],
            },
            {
              label: '五か国の風土記小説（11編）',
              collapsed: true,
              items: [
                { label: '【肥前・松浦】褶振峯——領巾と麻糸', slug: 'fiction/hizen/matsura/otohihimeko-hirefuri' },
                { label: '【肥前・松浦】値嘉嶋——木の皮の鮑', slug: 'fiction/hizen/matsura/chika-abalone-gift' },
                { label: '【肥前・佐嘉】賢女——下田の土と馬形', slug: 'fiction/hizen/saga/kenjo-clay-offering' },
                { label: '【肥前・基肆】姫社——風を飛ぶ幡と織機の夢', slug: 'fiction/hizen/kii/himekoso-banner-and-loom' },
                { label: '【肥前・神埼】琴木岡——樟になった御琴', slug: 'fiction/hizen/kanzaki/kotoki-camphor-harp' },
                { label: '【肥前・彼杵】具足玉——早岐の三つの玉', slug: 'fiction/hizen/sonogi/sonogi-three-jewels' },
                { label: '【豊後・速見】頸峰——苗を守った鹿の誓い', slug: 'fiction/bungo/hayami/kubimine-deer-vow' },
                { label: '【豊後・速見】田野——白鳥になった餅', slug: 'fiction/bungo/hayami/tano-white-bird-ricecake' },
                { label: '【筑前・怡土】引嶋の賢木——五十跡手の出迎え', slug: 'fiction/chikuzen/ito/itote-five-hundred-sakaki' },
                { label: '【筑後・上妻】上妻の石人——磐井の墓', slug: 'fiction/chikugo/kamitsuyame/iwai-stone-court' },
                { label: '【豊前・田河】香春三岳——海を渡った神と銅', slug: 'fiction/buzen/tagawa/kawara-shinra-god' },
              ],
            },
          ],
        },
        {
          label: '地域・現代語訳から読む',
          collapsed: true,
          items: [
            { label: '読む用 総合案内（五か国）', slug: 'reading' },
            {
              label: '肥前国（本文現存）',
              collapsed: true,
              items: [
                { label: '肥前国 読む用一覧', slug: 'reading/hizen' },
                { label: '総記：火の国の由来', slug: 'reading/hizen/sokki' },
                {
                  label: '基肆郡（現代語訳）',
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'reading/hizen/kii' } }],
                },
                { label: '養父郡（全4条）', slug: 'reading/hizen/yabu' },
                { label: '三根郡（全4条）', slug: 'reading/hizen/mine' },
                {
                  label: '神埼郡（現代語訳）',
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'reading/hizen/kanzaki' } }],
                },
                {
                  label: '佐嘉郡（現代語訳）',
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'reading/hizen/saga' } }],
                },
                { label: '小城郡（全1条）', slug: 'reading/hizen/ogi' },
                {
                  label: '松浦郡（現代語訳）',
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'reading/hizen/matsura' } }],
                },
                { label: '杵島郡（全2条）', slug: 'reading/hizen/kishima' },
                { label: '藤津郡（全4条）', slug: 'reading/hizen/fujitsu' },
                {
                  label: '彼杵郡（現代語訳）',
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'reading/hizen/sonogi' } }],
                },
                { label: '高来郡（全3条）', slug: 'reading/hizen/takaku' },
              ],
            },
            {
              label: '豊後国（本文現存）',
              collapsed: true,
              items: [
                { label: '豊後国 読む用一覧', slug: 'reading/bungo' },
                { label: '総記：豊国の由来', slug: 'reading/bungo/sokki' },
                { label: '日田郡（全5条）', slug: 'reading/bungo/hita' },
                { label: '球珠郡（全1条）', slug: 'reading/bungo/kusu' },
                { label: '直入郡（全7項）', slug: 'reading/bungo/naori' },
                { label: '大野郡（全3条）', slug: 'reading/bungo/ono' },
                { label: '海部郡（全4項）', slug: 'reading/bungo/ama' },
                { label: '大分郡（全3項）', slug: 'reading/bungo/oita' },
                {
                  label: '速見郡（現代語訳）',
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'reading/bungo/hayami' } }],
                },
                { label: '国埼郡（全2項）', slug: 'reading/bungo/kunisaki' },
              ],
            },
            {
              label: '筑前国（逸文）',
              collapsed: true,
              items: [
                { label: '筑前国 読む用一覧', slug: 'reading/chikuzen' },
                { label: '1. 糟屋郡・博多湾岸（資珂嶋・瀰夫能泉・哿襲宮）', slug: 'reading/chikuzen/kasuya-shika-kashii-umi' },
                { label: '2. 怡土郡（五十跡手・児饗野・子饗原）', slug: 'reading/chikuzen/ito-itote-and-stones' },
                { label: '3. 塢舸水門・大三輪神社・藤原宇合・胸肩神躰ほか', slug: 'reading/chikuzen/oka-omiwa-munakata-others' },
              ],
            },
            {
              label: '筑後国（逸文）',
              collapsed: true,
              items: [
                { label: '筑後国 読む用一覧', slug: 'reading/chikugo' },
                { label: '1. 筑後国号（筑紫の国名由来と甕依姫）', slug: 'reading/chikugo/chikushi-name-origin' },
                { label: '2. 磐井の墓（上妻県・衙頭と石人石馬）', slug: 'reading/chikugo/iwai-no-haka' },
                { label: '3. 生葉郡・三毛郡・腹赤魚', slug: 'reading/chikugo/ikuha-mike-haraka' },
              ],
            },
            {
              label: '豊前国（逸文）',
              collapsed: true,
              items: [
                { label: '豊前国 読む用一覧', slug: 'reading/buzen' },
                { label: '1. 田河郡・鹿春郷と鏡山（全2条）', slug: 'reading/buzen/kawara-and-kagamiyama' },
              ],
            },
          ],
        },
        {
          label: '人物・地図・テーマから探す',
          collapsed: true,
          items: [
            {
              label: '人物・氏族',
              collapsed: true,
              items: [{ autogenerate: { directory: 'people' } }],
            },
            {
              label: '古墳・遺跡・神社',
              collapsed: true,
              items: [{ autogenerate: { directory: 'sites' } }],
            },
            {
              label: '神と祭祀',
              collapsed: true,
              items: [{ autogenerate: { directory: 'worship' } }],
            },
            {
              label: '地理・地名・交通',
              collapsed: true,
              items: [{ autogenerate: { directory: 'geography' } }],
            },
            {
              label: '横断考察',
              collapsed: true,
              items: [{ autogenerate: { directory: 'essays' } }],
            },
          ],
        },
        {
          label: '史料データベース（原文・記紀・出典）',
          collapsed: true,
          items: [
            {
              label: '五か国の風土記（原文要約）',
              collapsed: true,
              items: [
                {
                  label: '肥前国（本文現存）',
                  items: [{ autogenerate: { directory: 'fudoki/hizen' } }],
                },
                {
                  label: '豊後国（本文現存）',
                  items: [{ autogenerate: { directory: 'fudoki/bungo' } }],
                },
                {
                  label: '筑前国（逸文）',
                  items: [{ autogenerate: { directory: 'fudoki/chikuzen' } }],
                },
                {
                  label: '筑後国（逸文）',
                  items: [{ autogenerate: { directory: 'fudoki/chikugo' } }],
                },
                {
                  label: '豊前国（逸文）',
                  items: [{ autogenerate: { directory: 'fudoki/buzen' } }],
                },
              ],
            },
            {
              label: '古事記（九州関係）',
              collapsed: true,
              items: [
                { label: '古事記 案内（九州関係）', slug: 'kojiki' },
                { label: '上巻・国産み段（筑紫島）', slug: 'kojiki/jindai-01-kuniumi' },
                { label: '上巻・禊祓段（橘小門・綿津見・住吉）', slug: 'kojiki/jindai-02-misogi' },
                { label: '上巻・誓約段（宗像三女神）', slug: 'kojiki/jindai-03-ukehi-munakata' },
                { label: '上巻・天孫降臨段（高千穂・笠紗）', slug: 'kojiki/jindai-04-tenson' },
                { label: '上巻・海幸山幸〜葺不合命段', slug: 'kojiki/jindai-05-umisachi' },
                { label: '中巻・神武東征段（宇沙・岡田宮）', slug: 'kojiki/jimmu-01-kyushu' },
                { label: '中巻・景行天皇段（倭建命・熊曾建）', slug: 'kojiki/keiko-01-yamatotakeru' },
                { label: '中巻・仲哀天皇段（神功皇后）', slug: 'kojiki/chuai-01-jingu' },
                { label: '中巻・応神天皇段（髪長比売・天之日矛）', slug: 'kojiki/ojin-01-kyushu-torai' },
                { label: '下巻・継体天皇段（竺紫君石井）', slug: 'kojiki/keitai-01-iwai' },
              ],
            },
            {
              label: '日本書紀（九州関係）',
              collapsed: true,
              items: [
                { label: '日本書紀 案内（九州関係）', slug: 'nihon-shoki' },
                { label: '巻第一・神代上第4段（国産み・筑紫洲）', slug: 'nihon-shoki/jindai-01-kuniumi' },
                { label: '巻第一・神代上第5段（禊祓・一書第6/10）', slug: 'nihon-shoki/jindai-02-misogi' },
                { label: '巻第一・神代上第6段（誓約・宗像三女神）', slug: 'nihon-shoki/jindai-03-ukehi-munakata' },
                { label: '巻第二・神代下第9段（天孫降臨・一書）', slug: 'nihon-shoki/jindai-04-tenson' },
                { label: '巻第二・神代下第10段（海幸山幸・一書1〜4）', slug: 'nihon-shoki/jindai-05-umisachi' },
                { label: '巻第三・神武即位前紀（菟狭・崗水門）', slug: 'nihon-shoki/jimmu-01-kyushu' },
                { label: '巻第七・景行天皇12〜13年条（巡幸・土蜘蛛・熊襲）', slug: 'nihon-shoki/keiko-01-kyushu-early' },
                { label: '巻第七・景行天皇17〜19年条（火国・御木巨樹・八女・的邑）', slug: 'nihon-shoki/keiko-02-kyushu-return' },
                { label: '巻第七・景行天皇27〜28年条（日本武尊・川上梟帥）', slug: 'nihon-shoki/keiko-03-yamatotakeru' },
                { label: '巻第八・仲哀天皇紀（8年正月〜9年2月条）', slug: 'nihon-shoki/chuai-01-kyushu' },
                { label: '巻第九・神功皇后摂政前紀（9年2月〜12月条）', slug: 'nihon-shoki/jingu-01-expedition' },
                { label: '巻第九・神功皇后摂政元年〜69年条（抜粋）', slug: 'nihon-shoki/jingu-02-regency' },
                { label: '巻第十・応神天皇紀（武内宿禰・胸形大神）', slug: 'nihon-shoki/ojin-01-kyushu-takeuchi' },
                { label: '巻第十七・継体天皇21〜22年条（磐井の乱）', slug: 'nihon-shoki/keitai-01-iwai' },
                { label: '巻第十八・宣化天皇紀（那津官家・狭手彦）', slug: 'nihon-shoki/senka-01-satehiko' },
                { label: '巻第十九・欽明天皇紀（任那・筑紫火君・狭手彦）', slug: 'nihon-shoki/kinmei-01-mimana-kyushu' },
              ],
            },
            { label: '史料・参考文献台帳', slug: 'sources' },
            {
              label: 'はじめに（読み方・編集方針）',
              collapsed: true,
              items: [
                { label: '風土記と史料の読み方', slug: 'introduction/how-to-read-fudoki' },
                { label: '編集方針・史料取扱規程', slug: 'introduction/editorial-policy' },
              ],
            },
          ],
        },
      ],
    }),
  ],
});
