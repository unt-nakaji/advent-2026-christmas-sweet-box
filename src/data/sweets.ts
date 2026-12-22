import type { IllustrationId } from '@/data/illustrations'
import type { Sweet } from '@/types/calendar'

type Item = [name: string, illustrationId: IllustrationId, officialUrl: string, comment: string]

type Brand = {
  id: string
  name: string
  /** 図鑑のタブに表示する短い名前 */
  label: string
  /** お店のお菓子すべてのコメントに添える案内 */
  note?: string
  items: Item[]
}

const HERME = 'https://www.pierreherme.co.jp/product'
const MARCOLINI = 'https://www.pierremarcolini.jp/products'
const LADUREE = 'https://www.laduree.jp/view/category'
const ROBUCHON = 'https://www.robuchon-online.jp/c'
const FAUCHON_HOTEL = 'https://hotelfauchonkyoto.com/ja/gourmet/fauchon-patisserie-boutique-kyoto/'
const FAUCHON_SHOP = 'https://hotelfauchonkyoto-onlineshop.raku-uru.jp/item-detail'
const MARIAGE = 'https://www.mariagefreres.co.jp/view/item'
const MAISON = 'https://www.lamaisonduchocolat.com/ja_jp'
const FORTNUM = 'https://fortnumandmason.co.jp'
const MAXIMS = 'https://www.maxims-shop.com/fr/epicerie-sucree'
const CHOURAKUKAN = 'https://chourakukan.co.jp/boutique/'
const FIORENTINA = 'https://shop.tokyo.grand.hyatt.co.jp/SHOP'
const LA_VARENNE = 'https://www.facebook.com/lavarenne.jp/'
const DUCASSE = 'https://lechocolat-alainducasse.jp/view/item'
const KAIKAN = 'https://www.kaikan.co.jp/restaurant/pastryshop/menu/recommend.html'
const KAIKAN_SHOP = 'https://www.tokyokaikan-shop.jp'
const ANDREW = 'https://eggtart.jp/menu'
const PALET_DOR = 'https://palet-dor.ocnk.net/product'
const MICHEL_BELIN = 'https://www.michel-belin.jp/basic/chocolat/'

const OTHERS_LABEL = 'その他'

// 商品名とURLは2026年12月22〜23日に各ブランドの公式サイトで確認したもの
// マキシム・ド・パリはフランス語サイトの商品名を日本語にしている
const brands: Brand[] = [
  {
    id: 'herme',
    name: 'ピエール・エルメ・パリ',
    label: 'エルメ',
    items: [
      [
        'マカロン10個詰合わせ',
        'macaron',
        `${HERME}/macaron-set-10-regular-2026.html`,
        '8種類の味を少しずつ。どれから食べるか迷う時間も楽しい。',
      ],
      [
        'サブレ3種詰合わせ',
        'cookie',
        `${HERME}/gift-set-s-3-sable-3-set-standard.html`,
        'イスパハン、ショコラ、ヴァニーユの3種類。',
      ],
      [
        'ケーク アンフィニマン シトロン',
        'poundcake',
        `${HERME}/cake-infiniment-citron-ec-2024.html`,
        'レモンを果肉から皮まで使ったパウンドケーキ。',
      ],
      [
        'ケーク ショコラ オランジュ',
        'poundcake',
        `${HERME}/cake-chocolat-orange-ec.html`,
        'ショコラの生地にオレンジのコンフィがたっぷり。',
      ],
      [
        'マドレーヌ2種6個詰合わせ',
        'madeleine',
        `${HERME}/fours-moelleux-set-2-6-madeleine-f.html`,
        'イスパハンとヴァニーユの食べくらべ。',
      ],
    ],
  },
  {
    id: 'marcolini',
    name: 'ピエール マルコリーニ',
    label: 'マルコリーニ',
    items: [
      [
        'グラン クリュ セレクション 7個入り',
        'chocolatebox',
        `${MARCOLINI}/c0008`,
        '7粒のショコラを、一日一粒ずつ。',
      ],
      [
        'セレクション 5個入り',
        'chocolatebox',
        `${MARCOLINI}/c0002`,
        'ちょっとした贈りものにちょうどいい5粒。',
      ],
      [
        'セレクション 10個入り',
        'chocolatebox',
        `${MARCOLINI}/c0004`,
        '誰かと分け合いたい10粒の詰め合わせ。',
      ],
      [
        'ショコラ ＆ パティスリー セレクション',
        'chocolate',
        `${MARCOLINI}/cp0002`,
        'ショコラ7個とパティスリー6個のよくばりセット。',
      ],
      [
        'シュトーレン 2026',
        'poundcake',
        `${MARCOLINI}/500390`,
        'クリスマスを待つ季節だけのお楽しみ。',
      ],
    ],
  },
  {
    id: 'laduree',
    name: 'ラデュレ',
    label: 'ラデュレ',
    items: [
      ['マカロン ローズ', 'macaron', `${LADUREE}/macaron`, 'バラの花びらが香る、華やかな定番。'],
      [
        'マカロン 塩キャラメル',
        'macaron',
        `${LADUREE}/macaron`,
        'とろけるキャラメルに、ほんのり塩味。',
      ],
      ['マカロン ピスタッシュ', 'macaron', `${LADUREE}/macaron`, 'ピスタチオ好きにはこれ。'],
      [
        'ウジェニー 6個入り',
        'chocolatebox',
        `${LADUREE}/eugenie`,
        'ショコラで包んだサブレの中から、とろけるフィリング。',
      ],
      [
        'コフレ・フィナンシェ＆マドレーヌ 6個入り',
        'financier',
        `${LADUREE}/les-fours-secs`,
        '紅茶をいれてゆっくり味わいたい焼き菓子。',
      ],
    ],
  },
  {
    id: 'robuchon',
    name: 'ジョエル・ロブション',
    label: 'ロブション',
    items: [
      [
        'フィナンシェ（5個入）',
        'financier',
        `${ROBUCHON}/BakedSweets/JR0325`,
        'プレーン、ストロベリー、ショコラの3つの味。',
      ],
      [
        'アソートメント（8個入）',
        'madeleine',
        `${ROBUCHON}/BakedSweets/JR0576`,
        'フィナンシェやマドレーヌをひと箱に。',
      ],
      [
        'ハートのブラウニー 2個入',
        'heart',
        `${ROBUCHON}/BakedSweets/JR0108`,
        'くるみがアクセントの、しっとりブラウニー。',
      ],
      [
        'コンフィチュール アソルティー（2個入）',
        'jam',
        `${ROBUCHON}/Confiture/JR0008`,
        'ラズベリー＆ローズとオレンジ。朝のパンが楽しみになる。',
      ],
      [
        'ラ デギュスタシオン～プラリネ カフェ～',
        'poundcake',
        `${ROBUCHON}/BakedSweets/JR0477`,
        'コーヒーとプラリネが香る、冬の詰め合わせ。',
      ],
    ],
  },
  {
    id: 'fauchon',
    name: 'フォション',
    label: 'フォション',
    items: [
      [
        'ビズビズ ライチ＆ラズベリー',
        'lips',
        FAUCHON_HOTEL,
        '唇のかたちをした、フォションホテル京都のケーキ。',
      ],
      ['エクレアショコラ', 'eclair', FAUCHON_HOTEL, '京都へ行ったら立ち寄りたい、ホテルの一品。'],
      [
        'ガレットブルトンヌ',
        'cookie',
        `${FAUCHON_SHOP}/1955270`,
        'お茶の時間にぴったりの焼き菓子。',
      ],
      [
        'マカロン7個入りビズビズ缶セット',
        'macaron',
        `${FAUCHON_SHOP}/1975669`,
        '食べ終わった後の缶も楽しみ。',
      ],
      [
        'ラングドシャ詰め合わせ10枚入り',
        'cookie',
        `${FAUCHON_SHOP}/1974503`,
        'みんなで分けやすい10枚入り。',
      ],
    ],
  },
  {
    id: 'mariage',
    name: 'マリアージュ フレール',
    label: 'マリアージュ',
    items: [
      [
        'マロン グラッセ 10粒入り',
        'marron',
        `${MARIAGE}/000000000140`,
        '栗をまるごと味わう、冬の贅沢。',
      ],
      [
        '紅茶のサブレ マルコ ポーロ',
        'cookie',
        `${MARIAGE}/000000000170`,
        '人気の紅茶、マルコ ポーロの香りをサブレで。',
      ],
      [
        '紅茶のジャム マルコ ポーロ',
        'jam',
        `${MARIAGE}/000000000162`,
        'スコーンやヨーグルトに添えて。',
      ],
      [
        '紅茶のサブレ アールグレイ インペリアル',
        'cookie',
        `${MARIAGE}/000000000171`,
        'アールグレイ好きに贈りたいサブレ。',
      ],
      [
        'ショコラ デ マンダレン マルコ ポーロ',
        'chocolatebox',
        `${MARIAGE}/000000000067`,
        '紅茶とショコラを一度に楽しめる。',
      ],
    ],
  },
  {
    id: 'maison',
    name: 'ラ・メゾン・デュ・ショコラ',
    label: 'ラ・メゾン',
    items: [
      [
        'エクレール ショコラ',
        'eclair',
        `${MAISON}/eclairs`,
        '香ばしいシューに、なめらかなショコラのクリーム。',
      ],
      [
        'フィナンシェ 8個入',
        'financier',
        `${MAISON}/financier-8pcs-silver-264-g-jp`,
        'ナチュールやショコラなど4種類の味わい。',
      ],
      [
        'エクレール キャラメル',
        'eclair',
        `${MAISON}/eclairs`,
        'ショコラと並ぶ定番。食べくらべもおすすめ。',
      ],
      ['エクレール カフェ', 'eclair', `${MAISON}/eclairs`, 'コーヒー好きに選んでほしい定番の味。'],
      [
        'トリュフ プレーン 90g',
        'chocolatebox',
        `${MAISON}/gift-box-plain-truf-nb-90-g-jp`,
        'まずはここから、のシンプルなトリュフ。',
      ],
    ],
  },
  {
    id: 'fortnum',
    name: 'フォートナム・アンド・メイソン',
    label: 'フォートナム',
    items: [
      [
        'ミュージカルハウスビスケット',
        'tin',
        `${FORTNUM}/collections/baked-goods`,
        '紅茶と一緒に楽しみたい、英国のビスケット。',
      ],
      [
        'クリスマス プディング',
        'pudding',
        `${FORTNUM}/collections/baked-goods`,
        '英国のクリスマスといえばこれ。',
      ],
      [
        'ダークチョコレート&マカダミアナッツビスケット',
        'cookie',
        `${FORTNUM}/products/138`,
        'ナッツとダークチョコの組み合わせ。',
      ],
      ['ストロベリージャム 200g', 'jam', `${FORTNUM}/products/354`, 'スコーンにたっぷりのせて。'],
      [
        'ハチミツ（シュロプシャーハニー）275g',
        'jam',
        `${FORTNUM}/products/361`,
        'トーストにも紅茶にも。',
      ],
    ],
  },
  {
    id: 'maxims',
    name: 'マキシム・ド・パリ',
    label: 'マキシム',
    note: 'マキシム・ド・パリのお菓子は、KALDIで売っていることもあります。',
    items: [
      [
        'クレープ ダンテル ショコラ ノワール 18個入り',
        'crepe',
        `${MAXIMS}/etui-18-crepes-dentelle-chocolat-noir.html`,
        '薄く巻いたクレープ生地をダークチョコで包んだお菓子。',
      ],
      [
        'マカロン 帽子型ボックス 8個入り',
        'macaron',
        `${MAXIMS}/chapeau-8-macarons-les-incontournables.html`,
        '帽子のかたちの箱がかわいい。',
      ],
      [
        'クレープ ダンテル ショコラ オ レ 18個入り',
        'crepe',
        `${MAXIMS}/etui-18-crepes-dentelle-chocolat-au-lait.html`,
        'やさしい甘さのミルクチョコ味。',
      ],
      [
        'ババ オ ラム',
        'pudding',
        `${MAXIMS}/baba-au-rhum-des-iles.html`,
        'ラム酒が香る、大人のデザート。',
      ],
      [
        'カリソン',
        'financier',
        `${MAXIMS}/mini-etui-6-calissons.html`,
        'フランス伝統の小さなお菓子。',
      ],
    ],
  },
  {
    id: 'chourakukan',
    name: '長楽館',
    label: '長楽館',
    items: [
      [
        "MURAI'S CAMELIA サクリスタン",
        'sacristain',
        CHOURAKUKAN,
        '長楽館を建てた村井吉兵衛の煙草を、お菓子で復刻した一品。',
      ],
      ["MURAI'S HERO", 'cigar', CHOURAKUKAN, '葉巻にそっくりな、大人のチョコレート菓子。'],
    ],
  },
  {
    id: 'fiorentina',
    name: 'フィオレンティーナ ペストリーブティック',
    label: 'フィオレンティーナ',
    items: [
      [
        'バナナ＆チョコチップブラウニー',
        'brownie',
        `${FIORENTINA}/btq014.html`,
        'くるみとチョコチップ入り。ブティックで一番人気のスイーツ。',
      ],
      [
        'バウムクーヘン',
        'baumkuchen',
        `${FIORENTINA}/btq015.html`,
        '好きな厚さに切り分けて楽しみたい。',
      ],
      [
        'サラーメチョコラート',
        'chocolate',
        `${FIORENTINA}/mini7.html`,
        '薄く切って、コーヒーやワインのおともに。',
      ],
      [
        'グランデH バトンショコラ',
        'chocolatebox',
        `${FIORENTINA}/btq017.html`,
        'グランド ハイアット 東京からの、とっておきのショコラ。',
      ],
      [
        'エスプレッソキャンディ',
        'candy',
        `${FIORENTINA}/mini3.html`,
        'ひと息つきたいときの小さなごほうび。',
      ],
    ],
  },
  {
    id: 'misterdonut',
    name: 'ミスタードーナツ',
    label: OTHERS_LABEL,
    items: [
      [
        'ハニーチュロ',
        'churro',
        'https://www.misterdonut.jp/m_menu/donut/dvr01.html',
        '気取らない日のとっておき。やっぱりこれがいちばん落ち着く。',
      ],
    ],
  },
  // 公式サイトが消えており閉店の可能性がある。商品名は2023〜2024年の訪問記事で確認
  {
    id: 'lavarenne',
    name: 'メゾン・ラ・ヴァレンヌ',
    label: 'ラ・ヴァレンヌ',
    items: [
      ['モンブラン', 'montblanc', LA_VARENNE, '栗のムースに、大きなメレンゲをのせたモンブラン。'],
      ['ビスキュイ・ア・ラ・レンヌ', 'cookie', LA_VARENNE, 'アニスが香る、大きな丸いクッキー。'],
      ['ディアマン・ア・ラ・ローズ', 'cookie', LA_VARENNE, '定番のディアマンを、バラの香りで。'],
      ['ディアマン・ショコラ', 'cookie', LA_VARENNE, '量り売りのクッキーから、ショコラ味を。'],
      ['マカロン・アマンド・ドゥース', 'macaron', LA_VARENNE, 'アーモンドの風味を楽しむマカロン。'],
    ],
  },
  {
    id: 'ducasse',
    name: 'アラン・デュカス・ショコラ・パリ',
    label: 'デュカス',
    items: [
      [
        'デクヴェルト 詰め合わせ 9個入り',
        'chocolatebox',
        `${DUCASSE}/000000000251`,
        'はじめてのデュカスに。9種類の味をひと粒ずつ。',
      ],
      [
        'ガトー・ド・ヴォワヤージュ 15個入り',
        'financier',
        `${DUCASSE}/000000000408`,
        '旅のおともに親しまれてきた焼き菓子。日本限定。',
      ],
      [
        'ペピット プラリネ詰め合わせ 6個入り',
        'chocolatebox',
        `${DUCASSE}/000000000295`,
        'ザクザク食感のプラリネを包んだショコラ。',
      ],
      [
        'タブレット・ビスキュイ グラン&ショコラ',
        'chocolate',
        `${DUCASSE}/000000000347`,
        'ビスキュイとショコラを一度に楽しめる。',
      ],
      [
        'ガナッシュ・オリジン 詰め合わせ 3個入り',
        'chocolatebox',
        `${DUCASSE}/000000000201`,
        'ペルー、ジャワ、マダガスカル。カカオの産地を巡る3粒。',
      ],
    ],
  },
  {
    id: 'kaikan',
    name: '東京會舘',
    label: '東京會舘',
    items: [
      [
        'マロンシャンテリー',
        'chantilly',
        KAIKAN,
        '純白の生クリームの中に、裏ごしした栗がたっぷり。',
      ],
      [
        'プティガトー TK-15',
        'tin',
        `${KAIKAN_SHOP}/shopbrand/ct2/`,
        '8種36枚のクッキー。どれから食べるか迷う楽しさ。',
      ],
      [
        'プティフール D 10個入',
        'chocolatebox',
        `${KAIKAN_SHOP}/shopbrand/ct1/`,
        '小さなお菓子を少しずつ楽しむ詰め合わせ。',
      ],
      [
        'クラシックガトーアナナ',
        'poundcake',
        KAIKAN,
        '1週間かけて煮込んだパイナップルを混ぜて焼いたケーキ。',
      ],
      [
        'オランジェット',
        'chocolatebox',
        `${KAIKAN_SHOP}/shopbrand/ct54/`,
        'オレンジとショコラの、大人の組み合わせ。',
      ],
    ],
  },
  {
    id: 'andrew',
    name: 'アンドリューのエッグタルト',
    label: OTHERS_LABEL,
    items: [
      [
        'アンドリューのエッグタルト',
        'eggtart',
        `${ANDREW}/original-eggtart/`,
        'サクサクの生地に、卵たっぷりのカスタード。マカオ生まれの味。',
      ],
      [
        'エッグタルト チョコレート',
        'eggtart',
        `${ANDREW}/chocolate/`,
        'チョコレート好きに選んでほしい一品。',
      ],
      [
        'エッグタルト ホワイトチョコ',
        'eggtart',
        `${ANDREW}/white-chocolate/`,
        '冬だけのお楽しみ。',
      ],
    ],
  },
  {
    id: 'paletdor',
    name: 'ショコラティエ パレドオール',
    label: 'パレドオール',
    items: [
      [
        'パレドオール 8個',
        'paletdor',
        `${PALET_DOR}/77`,
        '「金の円盤」という名の、お店を代表するショコラ。',
      ],
      [
        '獺祭ショコラ 6個',
        'chocolatebox',
        `${PALET_DOR}/8`,
        '日本酒「獺祭」を使った、大人のためのショコラ。',
      ],
      [
        'フール セック パレドオール',
        'cookie',
        `${PALET_DOR}/309`,
        'コーヒーのおともにしたい、ショコラティエの焼菓子。',
      ],
      [
        'アルチザンタブレット ビター(72%)',
        'chocolate',
        `${PALET_DOR}/25`,
        'カカオ豆から手がけるお店の、ビターな一枚。',
      ],
      [
        'ショコラアソート 16個',
        'chocolatebox',
        `${PALET_DOR}/89`,
        'いろいろな味を少しずつ楽しめる詰め合わせ。',
      ],
    ],
  },
  {
    id: 'beardpapa',
    name: 'ビアードパパ',
    label: OTHERS_LABEL,
    items: [
      [
        'クッキーシュー',
        'choux',
        'https://www.beardpapa.jp/lineup/212/',
        'カリッと香ばしいクッキー生地をのせて焼いた、人気のシュー。',
      ],
    ],
  },
  {
    id: 'michelbelin',
    name: 'ミッシェル・ブラン',
    label: 'ミッシェル・ブラン',
    items: [
      ['メリッサ', 'bonbon', MICHEL_BELIN, 'お店の1番人気。甘草のガナッシュを包んだショコラ。'],
      ['ジャスミン', 'bonbon', MICHEL_BELIN, 'ジャスミン茶が香る、繊細な風味のショコラ。'],
      ['ローザ', 'bonbon', MICHEL_BELIN, 'ばらのガナッシュを包んだ、こくのあるショコラ。'],
      ['フランボワーズ', 'bonbon', MICHEL_BELIN, 'フランボワーズのガナッシュを包んだショコラ。'],
      ['インディラ', 'bonbon', MICHEL_BELIN, 'シナモンとキャラメルの、スパイスが効いたショコラ。'],
    ],
  },
]

export const presetGroups: { label: string; sweets: Sweet[] }[] = brands.map(
  ({ id, name: brand, label, note = '', items }) => ({
    label,
    sweets: items.map(([name, illustrationId, officialUrl, comment], index) => ({
      id: `${id}-${index + 1}`,
      brand,
      name,
      officialUrl,
      illustrationId,
      comment: comment + note,
      source: 'preset',
    })),
  }),
)

// 図鑑に出すのをやめたお菓子。発行済みのURLでは引き続き表示する
const retiredIds = new Set(['andrew-2', 'andrew-3'])

const withoutRetired = (sweets: Sweet[]) => sweets.filter(({ id }) => !retiredIds.has(id))

export const presetSweets: Sweet[] = withoutRetired(presetGroups.flatMap(({ sweets }) => sweets))

const isOthers = ({ label }: { label: string }) => label === OTHERS_LABEL

/** 図鑑のタブ。「その他」のお店は1つにまとめて最後に置く */
export const presetTabs = [
  ...presetGroups.filter((group) => !isOthers(group)),
  { label: OTHERS_LABEL, sweets: presetGroups.filter(isOthers).flatMap(({ sweets }) => sweets) },
].map(({ label, sweets }) => ({ label, sweets: withoutRetired(sweets) }))

// 共有URLにはこの番号だけを入れる。発行済みのURLが別のお菓子に変わらないよう、
// お店もお菓子も末尾への追加だけにし、並べ替えや削除はしない（やめるときは retiredIds に入れる）
export const presetByCode = new Map(
  presetGroups.flatMap(({ sweets }, brandIndex) =>
    sweets.map((sweet, index) => [(brandIndex + 1) * 100 + index + 1, sweet] as const),
  ),
)

export const presetCodeById = new Map([...presetByCode].map(([code, { id }]) => [id, code]))
