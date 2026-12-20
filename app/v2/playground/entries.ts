// Playground記事のデータ置き場（CMS）
// 新しい記事を足すときは、写真を public/assets/playground/ に置いて、
// playgroundEntries に1件足すだけ。一覧カード・記事ページ・題名・説明文・
// シェア画像・著者情報・サイトマップは自動でそろう。
// description は末尾の「 annin（岸本安維乃）のPlayground。」を書かなくてよい（自動で付く）。
// paragraphs の中で改行したい場所は \n と書く。

export type PlaygroundImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type PlaygroundBlock =
  | { type: 'paragraphs'; paragraphs: string[] }
  | { type: 'image'; image: PlaygroundImage; wide?: boolean; lazy?: boolean }
  | { type: 'imagePair'; images: [PlaygroundImage, PlaygroundImage] }
  | {
      type: 'video';
      src: string;
      poster: string;
      width: number;
      height: number;
      half?: boolean;
    };

export type PlaygroundEntry = {
  slug: string;
  title: string;
  meta: string;
  description: string;
  cardImage: PlaygroundImage;
  heroImage: PlaygroundImage;
  blocks: PlaygroundBlock[];
};

export const playgroundEntries: PlaygroundEntry[] = [
  {
    slug: 'nagano',
    title: '自然、夢中。',
    meta: '長野・古民家 — 友人の事業の試作運営サポート',
    description: '長野の古民家で、複数の親子が一緒に暮らす滞在をサポートした記録。',
    cardImage: {
      src: '/assets/playground/nagano-field.webp',
      alt: '長野の野山を背に、野外で集まる親子たち',
      width: 2048,
      height: 1365,
    },
    heroImage: {
      src: '/assets/playground/nagano-field.webp',
      alt: '長野の野山を背に、野外で集まる親子たち',
      width: 2048,
      height: 1365,
    },
    blocks: [
      {
        type: 'image',
        wide: true,
        image: {
          src: '/assets/playground/nagano-field.webp',
          alt: '長野の野山を背に、野外で集まる親子たち',
          width: 2048,
          height: 1365,
        },
      },
      {
        type: 'paragraphs',
        paragraphs: [
          '友達が始めた事業の試作運営のサポートとして、長野の山あいの古民家へ滞在した。集まったのは、都会で子育てをする複数の親子。朝は外で火を起こすところから始まり、大きな鍋を囲んでみんなでごはんを作る。子どもたちは食べ終わるなり外へ飛び出していき、野山を走り回ってのびのびとしていた。森では丸太と木槌を手に、大人と一緒に遊具を組み立て、休憩にはりんごを丸ごと齧って笑う。',
        ],
      },
      {
        type: 'image',
        wide: true,
        lazy: true,
        image: {
          src: '/assets/playground/nagano-kids.webp',
          alt: '藁の山に向かって歩く3人の子どもたち',
          width: 1108,
          height: 800,
        },
      },
      {
        type: 'paragraphs',
        paragraphs: [
          '不思議だったのは、親が「してあげる側」だという感覚が、その場では消えていたことだ。大人も夢中になって遊び、火のそばでは都会に住む親同士の悩みがぽつぽつと語られていた。色々な親子の形をそばで見ているうちに、子育ての大変さと親たちのたくましさを、ほんの少しだけ垣間見た気がした。数日が過ぎるころには、そこは初めて来たはずの場所なのに、休息の、帰れる場所になっていた。',
        ],
      },
      {
        type: 'image',
        wide: true,
        lazy: true,
        image: {
          src: '/assets/playground/nagano-forest.webp',
          alt: '杉林の中で木の遊具を組み立てる親子',
          width: 2048,
          height: 1365,
        },
      },
      {
        type: 'imagePair',
        images: [
          {
            src: '/assets/playground/nagano-apple.webp',
            alt: '古民家の中でりんごを丸ごと齧る子ども',
            width: 2048,
            height: 1365,
          },
          {
            src: '/assets/playground/nagano-meal.webp',
            alt: '外で焼きたてのものを頬張る親子',
            width: 2048,
            height: 1365,
          },
        ],
      },
    ],
  },
  {
    slug: 'yatsugatake',
    title: '山頂に立つと、なぜ声が出なくなるのか',
    meta: '八ヶ岳 — 会社の先輩と、日本で初めての登山',
    description: '会社の先輩に誘われて登った、八ヶ岳での初めての登山の記録。',
    cardImage: {
      src: '/assets/playground/yatsugatake-summit.webp',
      alt: '八ヶ岳の稜線と、遠くに重なる山並み',
      width: 2048,
      height: 1365,
    },
    heroImage: {
      src: '/assets/playground/yatsugatake-summit.webp',
      alt: '八ヶ岳の稜線と、遠くに重なる山並み',
      width: 1108,
      height: 738,
    },
    blocks: [
      {
        type: 'image',
        wide: true,
        image: {
          src: '/assets/playground/yatsugatake-summit.webp',
          alt: '八ヶ岳の稜線と、遠くに重なる山並み',
          width: 1108,
          height: 738,
        },
      },
      {
        type: 'paragraphs',
        paragraphs: [
          '会社の先輩に誘われて、八ヶ岳に登った。山が大好きで、写真を撮る先輩だ。私にとって、日本で初めての登山だった。',
          '登っている間は、一歩ずつ自分の足で進むしかない。でも、こんなところまで自分の足で来られるんだ、という実感が少しずつ湧いてきた。途中では、氷河期から生き残ってきた高山植物に出会い、天然の温泉に触れた。',
        ],
      },
      {
        type: 'imagePair',
        images: [
          {
            src: '/assets/playground/yatsugatake-bark.webp',
            alt: '手に取った白樺の樹皮',
            width: 1200,
            height: 2134,
          },
          {
            src: '/assets/playground/yatsugatake-tree.webp',
            alt: '苔むした森で、曲がって伸びる木',
            width: 1200,
            height: 1600,
          },
        ],
      },
      {
        type: 'paragraphs',
        paragraphs: [
          '山頂に立つと、北アルプス、御嶽山、諏訪湖、南アルプスまでが一望できた。ああ、この山脈の分だけ、美しさがあるんだ。目頭が熱くなって、声にならない叫びに、喉の奥が熱くなった。',
        ],
      },
      {
        type: 'imagePair',
        images: [
          {
            src: '/assets/playground/yatsugatake-stream.webp',
            alt: '苔のあいだを流れる、乳青色の温泉の流れ',
            width: 1200,
            height: 2132,
          },
          {
            src: '/assets/playground/yatsugatake-cairn.webp',
            alt: '山頂に積まれた石と、遠くの山並み',
            width: 1108,
            height: 1477,
          },
        ],
      },
    ],
  },
  {
    slug: 'shioiri',
    title: '素材の匂いのする場所で',
    meta: '横須賀・汐入 — 古民家のDIYと場所作り',
    description: '横須賀・汐入の古民家をみんなで改装した、場所作りの記録。',
    cardImage: {
      src: '/assets/playground/shioiri-wall.webp',
      alt: '白く塗りかけの壁と木目',
      width: 2048,
      height: 1365,
    },
    heroImage: {
      src: '/assets/playground/shioiri-hero.webp',
      alt: '夕日の中、木材を担いで運ぶ人',
      width: 2032,
      height: 1354,
    },
    blocks: [
      {
        type: 'image',
        wide: true,
        image: {
          src: '/assets/playground/shioiri-hero.webp',
          alt: '夕日の中、木材を担いで運ぶ人',
          width: 2032,
          height: 1354,
        },
      },
      {
        type: 'paragraphs',
        paragraphs: [
          '横須賀・汐入の古民家をDIYに参加していた。この地域は、坂と階段の多い、土地としても面白い地域だ。家は山の上にあって、そこからさらに階段を下った先にある。木材は一本ずつ肩に担いで運んだ。夕日の中で何度も上り下りしていると、木の重さと温かみが、肩と手に残った。',
        ],
      },
      {
        type: 'imagePair',
        images: [
          {
            src: '/assets/playground/shioiri-stairs.webp',
            alt: '木材を担いで階段を下りる人たち',
            width: 1200,
            height: 1600,
          },
          {
            src: '/assets/playground/shioiri-ceiling.webp',
            alt: '脚立に乗って天井を塗る人たち',
            width: 1200,
            height: 900,
          },
        ],
      },
      {
        type: 'paragraphs',
        paragraphs: [
          '天井や壁を塗り、土壁を作り、木を染めた。土は冷たくて、少し湿った匂いがした。木は染めるたびに木目が浮き上がって、色が深くなっていく。派手な変化じゃない。でも、丁寧に触れていると、手が少しずつ素材を覚えていく。',
        ],
      },
      {
        type: 'imagePair',
        images: [
          {
            src: '/assets/playground/shioiri-wood.webp',
            alt: '染められた木の木目',
            width: 701,
            height: 935,
          },
          {
            src: '/assets/playground/shioiri-wall.webp',
            alt: '塗りかけの土壁',
            width: 666,
            height: 888,
          },
        ],
      },
      {
        type: 'image',
        wide: true,
        lazy: true,
        image: {
          src: '/assets/playground/shioiri-interior.webp',
          alt: '梁の見える古民家の室内',
          width: 768,
          height: 1024,
        },
      },
      {
        type: 'paragraphs',
        paragraphs: [
          '完成してから人が集まるんじゃない。一緒に作っている時間そのものに、もう人が集まっていたんだなあ。',
        ],
      },
    ],
  },
  {
    slug: 'mizu',
    title: '-°C',
    meta: '家の前 — ホースの水を撮った動画',
    description: '家の前でホースの水飛沫を撮った、22秒の動画。',
    cardImage: {
      src: '/assets/playground/mizu-poster.webp',
      alt: '青空に広がる水しぶき',
      width: 2048,
      height: 1365,
    },
    heroImage: {
      src: '/assets/playground/mizu-poster.webp',
      alt: '青空に広がる水しぶき',
      width: 828,
      height: 510,
    },
    blocks: [
      {
        type: 'video',
        src: '/assets/playground/mizu.mp4',
        poster: '/assets/playground/mizu-poster.webp',
        width: 828,
        height: 510,
        half: true,
      },
      {
        type: 'paragraphs',
        paragraphs: ['とても暑かった。溶けそうで、涼しくなるものってなんだ、水〜！'],
      },
      {
        type: 'paragraphs',
        paragraphs: [
          '家の前。ホース。水。',
          'ホースの口をつまむと、水は星みたいに散らばって、\n太陽に反射して、いきいき煌めいていた。',
        ],
      },
      {
        type: 'paragraphs',
        paragraphs: [
          '水の向こうで緑と青空がにじむ。',
          '分からなくてもいい。綺麗だ、涼しい。',
          '知ることは、感じることの半分も重要ではない。',
        ],
      },
    ],
  },
];

export function getPlaygroundEntry(slug: string): PlaygroundEntry | undefined {
  return playgroundEntries.find((entry) => entry.slug === slug);
}

export function playgroundDescription(entry: PlaygroundEntry): string {
  return `${entry.description} annin（岸本安維乃）のPlayground。`;
}

export function playgroundUrl(entry: PlaygroundEntry): string {
  return `https://anninumai.github.io/v2/playground/${entry.slug}/`;
}
