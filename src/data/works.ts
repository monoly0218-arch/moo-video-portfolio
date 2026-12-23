export type AspectKind = 'portrait' | 'landscape';

export interface VideoWork {
  id: string;
  indexNo?: string;
  enTitle: string;
  title: string;
  subtitle: string;
  category: 'foshan' | 'nanjing' | 'shanghai' | 'sls' | 'rio' | 'djxg';
  cityOrBrand: string;
  year: string;
  duration: string;
  aspect: AspectKind;
  mediaType?: 'video' | 'image';
  poster: string;
  altPoster?: string;
  preview?: string;
  video?: string;
  tags: string[];
  description: string;
}

// 01. 佛山发酵节 (单支主片，无佛山倒计时)
export const FOSHAN_MAIN: VideoWork = {
  id: 'foshan-main',
  indexNo: '01',
  enTitle: 'GOOD FORTUNE FESTIVAL',
  title: '好旺粮山发酵节',
  subtitle: '佛山首届 · 跨年主片',
  category: 'foshan',
  cityOrBrand: '佛山王府井 紫薇港·星街',
  year: '2026.12',
  duration: '00:46',
  aspect: 'portrait',
  poster: './media/posters/foshan-main.jpg',
  preview: './media/previews/foshan-main.mp4',
  video: './media/videos/foshan-main.mp4',
  tags: ['商业主片', '3:4', '00:46'],
  description:
    '围绕「发酵一下，好旺开场」，将醒狮点睛、佛山彩灯、手作酿造与跨年烟花浓缩进 46 秒高频分屏叙事。',
};

// 02. 上粮山上海首店 (单支开业片)
export const SLS_MAIN: VideoWork = {
  id: 'sls-main',
  indexNo: '02',
  enTitle: 'SHANGLIANGSHAN SHANGHAI',
  title: '上粮山 · 上海首店',
  subtitle: '上海首店 · 开业预告',
  category: 'sls',
  cityOrBrand: '上粮山上海首店',
  year: '2026.12',
  duration: '00:11',
  aspect: 'portrait',
  poster: './media/posters/sls-main.jpg',
  preview: './media/previews/sls-main.mp4',
  video: './media/videos/sls-main.mp4',
  tags: ['开业预告', '3:4', '00:11'],
  description:
    '以品牌钴蓝平面体系衔接门店暗场逐盏亮灯的光影节奏，呈现「上海首店，如约而至」。',
};

// 03. RIO 微醺小暖酒 (单支 16:9 主片)
export const RIO_MAIN: VideoWork = {
  id: 'rio-main',
  indexNo: '03',
  enTitle: 'RIO WARM WINTER',
  title: 'RIO 微醺小暖酒',
  subtitle: '和微醺小暖酒，一起尽兴秋冬',
  category: 'rio',
  cityOrBrand: 'RIO 锐澳微醺',
  year: '2026.10',
  duration: '00:38',
  aspect: 'landscape',
  poster: './media/posters/rio-main.jpg',
  preview: './media/previews/rio-main.mp4',
  video: './media/videos/rio-main.mp4',
  tags: ['品牌 TVC', '16:9', '00:38'],
  description:
    '从冬夜归家的冷色调切入暖琥珀色客厅，以细腻热饮氛围与定制声景完成新品上市表达。',
};

// 04. 大惊小怪 (合并为单支完整 16:9 影片)
export const DJXG_MAIN: VideoWork = {
  id: 'djxg-main',
  indexNo: '04',
  enTitle: 'MINIATURE FANTASY',
  title: '大惊小怪',
  subtitle: '3D 奇幻微缩动画完整版',
  category: 'djxg',
  cityOrBrand: '大惊小怪',
  year: '2026',
  duration: '01:36',
  aspect: 'landscape',
  poster: './media/posters/djxg-03.jpg',
  preview: './media/previews/djxg-03.mp4',
  video: './media/videos/djxg-main.mp4',
  tags: ['奇幻微缩', '16:9', '01:36'],
  description:
    '蚁群搬运、荧光蘑菇林、瓢虫骑士团与绿叶破浪，构建充满童趣与电影级 CG 质感的微观世界。',
};

// 05. 南京发酵节 (4 支真实影片：1 主片 + 3 支味觉时钟倒计时)
export const NANJING_SERIES: VideoWork[] = [
  {
    id: 'nanjing-main',
    enTitle: 'NANJING MAIN FILM',
    title: '真香发酵节 · 主片',
    subtitle: '南京金鹰世界',
    category: 'nanjing',
    cityOrBrand: '南京金鹰世界',
    year: '2026.10',
    duration: '00:46',
    aspect: 'portrait',
    poster: './media/posters/nanjing-main.jpg',
    preview: './media/previews/nanjing-main.mp4',
    video: './media/videos/nanjing-main.mp4',
    tags: ['城市主片', '3:4'],
    description: '云雾山野、手作工艺与热食群像，呈现「慢发酵，9 相伴」。',
  },
  {
    id: 'nanjing-cd3',
    enTitle: 'COUNTDOWN 03 · LISTEN',
    title: '倒计时 3 天 · 听',
    subtitle: '味觉时钟系列',
    category: 'nanjing',
    cityOrBrand: '南京金鹰世界',
    year: '2026.11',
    duration: '00:13',
    aspect: 'portrait',
    poster: './media/posters/nanjing-cd3.jpg',
    preview: './media/previews/nanjing-cd3.mp4',
    video: './media/videos/nanjing-cd3.mp4',
    tags: ['倒计时 3 天', '3:4'],
    description: '味觉时钟 · 听。',
  },
  {
    id: 'nanjing-cd2',
    enTitle: 'COUNTDOWN 02 · SCENT',
    title: '倒计时 2 天 · 闻',
    subtitle: '味觉时钟系列',
    category: 'nanjing',
    cityOrBrand: '南京金鹰世界',
    year: '2026.11',
    duration: '00:13',
    aspect: 'portrait',
    poster: './media/posters/nanjing-cd2.jpg',
    preview: './media/previews/nanjing-cd2.mp4',
    video: './media/videos/nanjing-cd2.mp4',
    tags: ['倒计时 2 天', '3:4'],
    description: '味觉时钟 · 闻。',
  },
  {
    id: 'nanjing-cd1',
    enTitle: 'COUNTDOWN 01 · TASTE',
    title: '倒计时 1 天 · 看',
    subtitle: '味觉时钟系列',
    category: 'nanjing',
    cityOrBrand: '南京金鹰世界',
    year: '2026.11',
    duration: '00:14',
    aspect: 'portrait',
    poster: './media/posters/nanjing-cd1.jpg',
    preview: './media/previews/nanjing-cd1.mp4',
    video: './media/videos/nanjing-cd1.mp4',
    tags: ['倒计时 1 天', '3:4'],
    description: '味觉时钟 · 看。',
  },
];

// 06. 上海发酵节 (4 支真实影片：1 主片 + 3 支手绘倒计时)
export const SHANGHAI_SERIES: VideoWork[] = [
  {
    id: 'shanghai-main',
    enTitle: 'SHANGHAI MAIN FILM',
    title: '久等了，发酵节 · 主片',
    subtitle: '上海万象城九周年',
    category: 'shanghai',
    cityOrBrand: '上海万象城',
    year: '2026.09',
    duration: '00:41',
    aspect: 'portrait',
    poster: './media/posters/shanghai-main.jpg',
    preview: './media/previews/shanghai-main.mp4',
    video: './media/videos/shanghai-main.mp4',
    tags: ['城市主片', '3:4'],
    description: '高辨识度荧光黄与手绘笔触串联上海首届发酵节。',
  },
  {
    id: 'shanghai-cd3',
    enTitle: 'COUNTDOWN 03',
    title: '倒计时 3 天',
    subtitle: '上海万象城',
    category: 'shanghai',
    cityOrBrand: '上海万象城',
    year: '2026.09',
    duration: '00:09',
    aspect: 'portrait',
    poster: './media/posters/shanghai-cd3.jpg',
    preview: './media/previews/shanghai-cd3.mp4',
    video: './media/videos/shanghai-cd3.mp4',
    tags: ['倒计时 3 天', '3:4'],
    description: '上海首届发酵节 · 倒计时 3 天。',
  },
  {
    id: 'shanghai-cd2',
    enTitle: 'COUNTDOWN 02',
    title: '倒计时 2 天',
    subtitle: '上海万象城',
    category: 'shanghai',
    cityOrBrand: '上海万象城',
    year: '2026.09',
    duration: '00:09',
    aspect: 'portrait',
    poster: './media/posters/shanghai-cd2.jpg',
    preview: './media/previews/shanghai-cd2.mp4',
    video: './media/videos/shanghai-cd2.mp4',
    tags: ['倒计时 2 天', '3:4'],
    description: '上海首届发酵节 · 倒计时 2 天。',
  },
  {
    id: 'shanghai-cd1',
    enTitle: 'COUNTDOWN 01',
    title: '倒计时 1 天',
    subtitle: '上海万象城',
    category: 'shanghai',
    cityOrBrand: '上海万象城',
    year: '2026.09',
    duration: '00:10',
    aspect: 'portrait',
    poster: './media/posters/shanghai-cd1.jpg',
    preview: './media/previews/shanghai-cd1.mp4',
    video: './media/videos/shanghai-cd1.mp4',
    tags: ['倒计时 1 天', '3:4'],
    description: '上海首届发酵节 · 倒计时 1 天。',
  },
];

// Bottom Hero Dock: 6 real representative works (1 per project)
export const HERO_DOCK_WORKS: VideoWork[] = [
  FOSHAN_MAIN,
  SLS_MAIN,
  RIO_MAIN,
  DJXG_MAIN,
  NANJING_SERIES[0],
  SHANGHAI_SERIES[0],
];

export const ALL_PLAYABLE_WORKS: VideoWork[] = [
  FOSHAN_MAIN,
  SLS_MAIN,
  RIO_MAIN,
  DJXG_MAIN,
  ...NANJING_SERIES,
  ...SHANGHAI_SERIES,
];
