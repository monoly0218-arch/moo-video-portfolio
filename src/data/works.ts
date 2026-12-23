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

// 1. 佛山发酵节 (严格仅 1 支主片，无佛山倒计时，不硬凑多余静帧)
export const FOSHAN_MAIN: VideoWork = {
  id: 'foshan-main',
  indexNo: '01',
  enTitle: 'GOOD FORTUNE FESTIVAL',
  title: '好旺粮山发酵节',
  subtitle: '佛山首届 · 跨年宣传主片',
  category: 'foshan',
  cityOrBrand: '佛山王府井 紫薇港·星街',
  year: '2026.12',
  duration: '00:46',
  aspect: 'portrait',
  poster: './media/posters/foshan-main.jpg',
  preview: './media/previews/foshan-main.mp4',
  video: './media/videos/foshan-main.mp4',
  tags: ['商业主片', 'AIGC 视觉导演', '3:4'],
  description:
    '围绕「发酵一下，好旺开场」，将醒狮点睛、佛山彩灯、手作酿造与跨年烟花浓缩进 46 秒高频分屏叙事。',
};

// 2. 上粮山上海首店 (仅 1 支真实开业片，不再硬拆 4 帧)
export const SLS_MAIN: VideoWork = {
  id: 'sls-main',
  indexNo: '02',
  enTitle: 'SHANGLIANGSHAN SHANGHAI',
  title: '上粮山 · 上海首店',
  subtitle: '寻自然本味，养从容日常 · 开业预告',
  category: 'sls',
  cityOrBrand: '上粮山上海首店',
  year: '2026.12',
  duration: '00:11',
  aspect: 'portrait',
  poster: './media/posters/sls-main.jpg',
  preview: './media/previews/sls-main.mp4',
  video: './media/videos/sls-main.mp4',
  tags: ['首店开业片', '空间亮灯叙事', '3:4'],
  description:
    '以高识别品牌钴蓝平面体系衔接门店暗场逐盏亮灯的克制光影节奏，呈现「上海首店，如约而至」。',
};

// 3. RIO 小暖酒 (仅 1 支 16:9 上市主片)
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
  tags: ['品牌商业 TVC', '冷暖电影色调', '16:9'],
  description:
    '从冬夜归家的冷色调切入暖琥珀色客厅，以细腻热饮氛围、定制声景与全流程视觉镜头完成新品上市表达。',
};

// 4. 南京发酵节 (4 支真实影片：1 主片 + 3 支味觉时钟倒计时)
export const NANJING_SERIES: VideoWork[] = [
  {
    id: 'nanjing-main',
    enTitle: 'NANJING MAIN FILM',
    title: '真香发酵节 · 主片',
    subtitle: '南京金鹰世界 · 46 秒预告',
    category: 'nanjing',
    cityOrBrand: '南京金鹰世界',
    year: '2026.10',
    duration: '00:46',
    aspect: 'portrait',
    poster: './media/posters/nanjing-main.jpg',
    preview: './media/previews/nanjing-main.mp4',
    video: './media/videos/nanjing-main.mp4',
    tags: ['39 镜 AIGC', '定制配乐音效', '3:4'],
    description: '从云雾山野到发酵微距与热食群像，以真实手作工艺质感呈现「慢发酵，9 相伴」。',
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
    tags: ['味觉时钟', '听', '3:4'],
    description: '以细腻声音与刻度流转拉开倒计时序幕。',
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
    tags: ['味觉时钟', '闻', '3:4'],
    description: '捕捉发酵醇香与热气升腾的视觉通感。',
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
    tags: ['味觉时钟', '看', '3:4'],
    description: '高密度食物特写直击食欲，完成三日倒计时闭环。',
  },
];

// 5. 上海发酵节 (4 支真实影片：1 主片 + 3 支手绘倒计时)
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
    tags: ['九周年主片', '明黄视觉', '3:4'],
    description: '高辨识度荧光黄与手绘笔触串联上海首届发酵节。',
  },
  {
    id: 'shanghai-cd3',
    enTitle: 'COUNTDOWN 03',
    title: '倒计时 3 天',
    subtitle: '上海万象城手绘动态海报',
    category: 'shanghai',
    cityOrBrand: '上海万象城',
    year: '2026.09',
    duration: '00:09',
    aspect: 'portrait',
    poster: './media/posters/shanghai-cd3.jpg',
    preview: './media/previews/shanghai-cd3.mp4',
    video: './media/videos/shanghai-cd3.mp4',
    tags: ['手绘动效', '3:4'],
    description: '轻快手绘时钟与食物气泡插画。',
  },
  {
    id: 'shanghai-cd2',
    enTitle: 'COUNTDOWN 02',
    title: '倒计时 2 天',
    subtitle: '上海万象城手绘动态海报',
    category: 'shanghai',
    cityOrBrand: '上海万象城',
    year: '2026.09',
    duration: '00:09',
    aspect: 'portrait',
    poster: './media/posters/shanghai-cd2.jpg',
    preview: './media/previews/shanghai-cd2.mp4',
    video: './media/videos/shanghai-cd2.mp4',
    tags: ['手绘动效', '3:4'],
    description: '数字「2」化作食物闹钟队列，清脆踩点。',
  },
  {
    id: 'shanghai-cd1',
    enTitle: 'COUNTDOWN 01',
    title: '倒计时 1 天',
    subtitle: '上海万象城手绘动态海报',
    category: 'shanghai',
    cityOrBrand: '上海万象城',
    year: '2026.09',
    duration: '00:10',
    aspect: 'portrait',
    poster: './media/posters/shanghai-cd1.jpg',
    preview: './media/previews/shanghai-cd1.mp4',
    video: './media/videos/shanghai-cd1.mp4',
    tags: ['手绘动效', '3:4'],
    description: '台历翻页聚焦发酵罐插画，拉满开幕氛围。',
  },
];

// 6. 大惊小怪 (7 支真实 16:9 短片)
export const DJXG_SERIES: VideoWork[] = [
  {
    id: 'djxg-01',
    enTitle: 'EP.01 ANT MARCH',
    title: '01 · 蚁群搬运队',
    subtitle: '大惊小怪 · 奇幻微缩',
    category: 'djxg',
    cityOrBrand: '大惊小怪',
    year: '2026',
    duration: '00:15',
    aspect: 'landscape',
    poster: './media/posters/djxg-01.jpg',
    preview: './media/previews/djxg-01.mp4',
    video: './media/videos/djxg-01.mp4',
    tags: ['3D 微缩奇幻', '16:9'],
    description: '列队蚂蚁扛起夹心饼干穿行逆光草丛。',
  },
  {
    id: 'djxg-02',
    enTitle: 'EP.02 GLOWING WOODS',
    title: '02 · 荧光蘑菇林',
    subtitle: '大惊小怪 · 奇幻微缩',
    category: 'djxg',
    cityOrBrand: '大惊小怪',
    year: '2026',
    duration: '00:15',
    aspect: 'landscape',
    poster: './media/posters/djxg-02.jpg',
    preview: './media/previews/djxg-02.mp4',
    video: './media/videos/djxg-02.mp4',
    tags: ['3D 微缩奇幻', '16:9'],
    description: '少年俯身凝望发光蘑菇与瓢虫。',
  },
  {
    id: 'djxg-03',
    enTitle: 'EP.03 LADYBUG RIDERS',
    title: '03 · 瓢虫骑士团',
    subtitle: '大惊小怪 · 奇幻微缩',
    category: 'djxg',
    cityOrBrand: '大惊小怪',
    year: '2026',
    duration: '00:14',
    aspect: 'landscape',
    poster: './media/posters/djxg-03.jpg',
    preview: './media/previews/djxg-03.mp4',
    video: './media/videos/djxg-03.mp4',
    tags: ['3D 微缩奇幻', '16:9'],
    description: '迷你双人小队乘瓢虫穿越丁达尔光线森林。',
  },
  {
    id: 'djxg-04',
    enTitle: 'EP.04 LIGHT BLOCKS',
    title: '04 · 发光积木装置',
    subtitle: '大惊小怪 · 奇幻微缩',
    category: 'djxg',
    cityOrBrand: '大惊小怪',
    year: '2026',
    duration: '00:07',
    aspect: 'landscape',
    poster: './media/posters/djxg-04.jpg',
    preview: './media/previews/djxg-04.mp4',
    video: './media/videos/djxg-04.mp4',
    tags: ['3D 微缩奇幻', '16:9'],
    description: '指尖点亮微缩发光积木的童趣瞬间。',
  },
  {
    id: 'djxg-05',
    enTitle: 'EP.05 LEAF SURFING',
    title: '05 · 绿叶破浪',
    subtitle: '大惊小怪 · 奇幻微缩',
    category: 'djxg',
    cityOrBrand: '大惊小怪',
    year: '2026',
    duration: '00:15',
    aspect: 'landscape',
    poster: './media/posters/djxg-05.jpg',
    preview: './media/previews/djxg-05.mp4',
    video: './media/videos/djxg-05.mp4',
    tags: ['3D 微缩奇幻', '16:9'],
    description: '脚踩一片树叶冲破浪花。',
  },
  {
    id: 'djxg-06',
    enTitle: 'EP.06 GIANT GUARDIAN',
    title: '06 · 巨蛛守护者',
    subtitle: '大惊小怪 · 奇幻微缩',
    category: 'djxg',
    cityOrBrand: '大惊小怪',
    year: '2026',
    duration: '00:15',
    aspect: 'landscape',
    poster: './media/posters/djxg-06.jpg',
    preview: './media/previews/djxg-06.mp4',
    video: './media/videos/djxg-06.mp4',
    tags: ['3D 微缩奇幻', '16:9'],
    description: '高写实毛发与大眼睛反差萌兽。',
  },
  {
    id: 'djxg-07',
    enTitle: 'EP.07 FINALE',
    title: '07 · 奇遇终章',
    subtitle: '大惊小怪 · 奇幻微缩',
    category: 'djxg',
    cityOrBrand: '大惊小怪',
    year: '2026',
    duration: '00:15',
    aspect: 'landscape',
    poster: './media/posters/djxg-07.jpg',
    preview: './media/previews/djxg-07.mp4',
    video: './media/videos/djxg-07.mp4',
    tags: ['3D 微缩奇幻', '16:9'],
    description: '微观奇幻世界观压轴镜头。',
  },
];

// Bottom Hero Dock: 6 real representative works (1 per project)
export const HERO_DOCK_WORKS: VideoWork[] = [
  FOSHAN_MAIN,
  NANJING_SERIES[0],
  SHANGHAI_SERIES[0],
  SLS_MAIN,
  RIO_MAIN,
  DJXG_SERIES[2],
];

export const ALL_PLAYABLE_WORKS: VideoWork[] = [
  FOSHAN_MAIN,
  SLS_MAIN,
  RIO_MAIN,
  ...NANJING_SERIES,
  ...SHANGHAI_SERIES,
  ...DJXG_SERIES,
];
