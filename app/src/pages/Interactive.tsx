import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  Waves, Hammer, Palette, Box, HelpCircle,
  ChevronRight, ChevronLeft, Download,
  Share2, Trophy, Star, Leaf, Sprout, Crown,
  Check, X, Sparkles, Brush, PenTool,
  Scissors, Zap, Bookmark,
  Navigation, Compass, Play,
  RefreshCw, Image
} from 'lucide-react'
import { cn } from '@/lib/utils'

// ─── Types ───────────────────────────────────────────────────────

interface RiverNode {
  id: string
  name: string
  era: string
  story: string
  artifact: string
  artifactImg?: string
  isSpecial?: boolean
}

interface QuizQuestion {
  id: number
  category: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

interface GalleryItem {
  id: number
  title: string
  technique: string
  dynasty: string
  description: string
  image: string
  region: string
}

interface Pattern {
  id: string
  name: string
  svg: string
  category: string
}

interface Technique {
  id: string
  name: string
  description: string
  steps: string[]
  image?: string
}

// ─── Color Palette ───────────────────────────────────────────────

const COLORS = {
  cinnabar: '#C41E3A',
  cinnabarDark: '#9A1830',
  inkBlack: '#1A1A1A',
  gold: '#C9A96E',
  riceWhite: '#F5F0E8',
  riceCream: '#FAF7F0',
  riverBlue: '#2C5F7C',
  riverBlueLight: '#4A8FAD',
  loessGold: '#C4A35A',
  loessGoldLight: '#D4B76A',
  sageGreen: '#7A8B6E',
}

// ─── Data: River Nodes ───────────────────────────────────────────

const YANGTZE_NODES: RiverNode[] = [
  {
    id: 'kuahuqiao',
    name: '跨湖桥',
    era: '距今约8200年',
    story: '1990年在这里出土了一张漆弓，是中国乃至世界上最早的漆器之一。你能想象吗？在那么久远的年代，我们的祖先就已经懂得从漆树上采集树脂，涂抹到器物上了。这张漆弓虽然简朴，却开启了中国八千年的漆艺文明史。',
    artifact: '跨湖桥漆弓',
    artifactImg: '/跨湖桥漆弓.jpg',
  },
  {
    id: 'hemudu',
    name: '河姆渡',
    era: '距今约7000年',
    story: '河姆渡遗址出土的朱漆木碗，是迄今发现最早的漆器器皿之一。碗外壁涂有朱红色天然漆，虽历经七千年，色彩依然可见。这证明了长江下游是中国漆器文化的重要发源地之一。',
    artifact: '河姆渡朱漆木碗',
    artifactImg: '/河姆渡朱漆木碗.jpg',
  },
  {
    id: 'liangzhu',
    name: '良渚',
    era: '距今约5300-4300年',
    story: '良渚文化的漆器工艺已相当成熟，出土的漆器嵌玉饰片、漆器髹饰都显示出高度的工艺水平。漆与玉的结合，是先秦时期最高级的装饰艺术，体现了"礼"的精神内涵。',
    artifact: '良渚嵌玉漆器',
    artifactImg: '/chengdu-works-waterfall-02.jpg',
  },
  {
    id: 'chu',
    name: '楚国漆器',
    era: '春秋战国时期',
    story: '楚国是漆器艺术的高峰时期。虎座鸟架鼓、镇墓兽、漆奁等器物造型奇特、纹饰瑰丽，充满浪漫主义色彩。楚人尚赤，漆器的朱红与黑形成强烈对比，成为中国漆艺最经典的美学范式。',
    artifact: '虎座鸟架鼓',
    artifactImg: '/虎座鸟架鼓.jpg',
  },
  {
    id: 'mawangdui',
    name: '马王堆',
    era: '西汉',
    story: '马王堆汉墓出土了数百件精美漆器，其中云纹漆钫上清晰可见"成市草"戳记——这是"成都市府"的简称，证明成都漆器在西汉时期已成为朝廷贡品。成都漆艺的辉煌历史，由此可追溯到两千多年前。',
    artifact: '马王堆云纹漆钫',
    artifactImg: '/马王堆云纹漆钫.jpg',
  },
  {
    id: 'chengdu',
    name: '成都',
    era: '古今交汇',
    story: '成都——长江与黄河文化交汇的枢纽，中国漆艺的千年重镇。从西汉"成市草"到当代"三雕一刻"，成都漆艺始终代表着中国漆器的最高水准。在这里，你可以选择"停留探索"，进入虚拟工坊深入了解成都漆艺的独门绝技。',
    artifact: '成都漆器代表作',
    artifactImg: '/chengdu-works-waterfall-01.jpg',
    isSpecial: true,
  },
  {
    id: 'fuzhou',
    name: '福州',
    era: '当代',
    story: '福州脱胎漆器是中国四大漆器之一，以其"轻如鸿毛、坚如金石"的脱胎技艺闻名。沈绍安开创的脱胎工艺，让漆器摆脱了木胎的束缚，创造出前所未有的轻盈造型，将漆艺推向新的高度。',
    artifact: '福州脱胎漆瓶',
    artifactImg: '/福州脱胎漆器.jpg',
  },
]

const YELLOW_RIVER_NODES: RiverNode[] = [
  {
    id: 'sanjiangyuan',
    name: '三江源',
    era: '文明源头',
    story: '黄河发源于青藏高原巴颜喀拉山北麓。在三江源地区，漆树生长的踪迹虽然稀少，但这里是中华文明的精神源头。黄河流域后来成为漆文化向北传播的重要通道，将长江流域的漆艺带到了黄土高原。',
    artifact: '黄河源头文明',
    artifactImg: '/黄河流域漆器.jpg',
  },
  {
    id: 'tianshui',
    name: '天水',
    era: '秦汉以来',
    story: '天水是甘肃漆器的重要产地，其雕填漆器以刀法细腻、填色丰富而著称。地处丝绸之路要冲，天水漆器融合了中原传统与西域风情，形成了独特的西北漆艺风格。',
    artifact: '天水雕填漆器',
    artifactImg: '/天水雕填漆器.jpg',
  },
  {
    id: 'guanzhong',
    name: '关中',
    era: '周秦汉唐',
    story: '关中地区是十三朝古都所在地，也是漆器文化的政治中心。从周代的礼器到汉代的日用漆器，从唐代的金银平脱到宋元的雕漆，关中始终是漆艺风尚的引领者和传播者。',
    artifact: '关中漆器精品',
    artifactImg: '/chengdu-works-waterfall-03.jpg',
  },
  {
    id: 'pingyao',
    name: '平遥',
    era: '明清至今',
    story: '平遥推光漆器是中国四大漆器之一，以其独特的手掌推出光泽技艺闻名。" push光"技艺要求工匠用手掌蘸麻油和砖灰，在漆面上反复推擦成千上万次，直到漆面如明镜般光亮。这种极致的手工精神令人叹服。',
    artifact: '平遥推光漆盒',
    artifactImg: '/平遥推光漆器.jpg',
  },
  {
    id: 'xinjiang',
    name: '新绛',
    era: '宋元至今',
    story: '新绛漆器又称"云雕"，其特色是在漆层上雕刻出云朵般的纹理。层层叠叠的朱红与漆黑交替，刻刀下去呈现出如云似霞的图案，故有"云雕"之美称，是山西漆艺的瑰宝。',
    artifact: '新绛云雕漆器',
    artifactImg: '/chengdu-works-waterfall-05.jpg',
  },
  {
    id: 'chengdu2',
    name: '成都',
    era: '古今交汇',
    story: '成都——黄河漆文化南传的重要节点。黄河流域的漆艺传统与长江文明的创新精神在这里交汇融合，孕育出了独树一帜的成都漆艺。选择"停留探索"，深入了解成都漆艺的千年传承。',
    artifact: '成都漆器代表作',
    artifactImg: '/chengdu-works-waterfall-01.jpg',
    isSpecial: true,
  },
  {
    id: 'beijing',
    name: '北京',
    era: '元明清至今',
    story: '北京作为元明清三朝帝都，汇聚了全国各地的漆艺精华。北京雕漆以其厚重典雅、层次丰富而著称，"北京雕漆"成为中国漆器地理标志产品。宫廷漆器的尊贵气质与民间漆器的朴实之美在这里交相辉映。',
    artifact: '北京雕漆珍品',
    artifactImg: '/chengdu-works-waterfall-06.jpg',
  },
]

// ─── Data: Techniques ────────────────────────────────────────────

const TECHNIQUES: Technique[] = [
  {
    id: 'carve-silver',
    name: '雕银丝光',
    description: '在漆器表面粘贴银箔，再用刻刀雕刻出精细纹饰，使银丝在漆面呈现璀璨光泽。这是成都漆艺最具代表性的独门绝技。',
    steps: [
      '制胎与底漆：制作木胎，涂覆多层黑色大漆作为底色',
      '贴银箔：将纯银箔均匀贴于漆面，压实晾干',
      '雕刻纹样：用特制刻刀按设计稿雕刻银箔，露出底层黑漆',
      '罩透明漆：在表面罩涂多层透明大漆保护',
      '打磨抛光：反复水磨至镜面光泽，银丝光彩夺目',
    ],
    image: '/雕银丝光演示.jpg',
  },
  {
    id: 'carve-color',
    name: '雕花填彩',
    description: '在漆器表层雕刻出凹槽，再填入各色大漆，经打磨抛光后呈现出色彩层次丰富的装饰效果。',
    steps: [
      '涂覆色漆：在胎体上逐层涂覆不同颜色的色漆（每层需晾干）',
      '雕刻去漆：按设计纹样雕刻，去除部分色漆层',
      '填色：在雕刻凹槽内填入不同颜色的漆料',
      '打磨平整：用水砂纸由粗到细打磨至表面平整',
      '推光：用手掌蘸油细推，呈现镜面光泽',
    ],
    image: '/雕花填彩演示.jpg',
  },
  {
    id: 'hidden-flower',
    name: '雕漆隐花',
    description: '在透明漆层下隐藏金箔或银箔花纹，光线照射时才若隐若现，呈现出神秘深邃的视觉效果。',
    steps: [
      '制作底漆：完成黑漆或色漆基底',
      '贴饰金银箔：按设计贴上金银箔图案',
      '罩透明漆：罩涂多层透明大漆，完全覆盖装饰层',
      '雕刻轮廓：浅刻纹样轮廓线，使底层纹饰若隐若现',
      '打磨抛光：细磨至漆层透明如镜，隐花效果显现',
    ],
  },
  {
    id: 'needle-engrave',
    name: '拉刀针刻',
    description: '使用特制的针状刻刀，在漆器表面刻画出细如发丝的纹饰，展现极致精湛的微雕技艺。',
    steps: [
      '选择刀具：根据纹样选用不同粗细的针刻刀具',
      '刻画纹样：以刀代笔，在漆面上直接刻画细线',
      '填金/填彩：在刻线内填入金粉或色漆',
      '固色处理：轻罩透明漆固定填色',
      '精细打磨：小心打磨，保持刻线清晰锐利',
    ],
  },
]

// ─── Data: Gallery Items ─────────────────────────────────────────

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1, title: '朱红雕锡丝光凤纹宝盝盒', technique: '雕银丝光', dynasty: '当代',
    description: '成都漆器厂代表作，以雕银丝光工艺在朱红漆面上刻画凤凰纹饰，银丝纤细如发，光华流转。作品荣获全国工艺美术百花奖金奖。',
    image: '/chengdu-works-waterfall-01.jpg', region: '成都',
  },
  {
    id: 2, title: '雕花填彩漆盘', technique: '雕花填彩', dynasty: '当代',
    description: '多层色漆交替涂覆，雕刻后呈现出丰富的色彩层次。盘心为牡丹花纹，层层花瓣颜色各异，是成都漆艺"雕花填彩"技法的经典呈现。',
    image: '/chengdu-works-waterfall-02.jpg', region: '成都',
  },
  {
    id: 3, title: '虎座鸟架鼓', technique: '楚式漆器', dynasty: '战国',
    description: '湖北省博物馆藏，战国楚墓出土。通体髹黑漆，以红、黄、金彩绘鸟羽纹、虎斑纹。造型奇特，气势恢宏，是楚文化漆器的巅峰之作。',
    image: '/虎座鸟架鼓.jpg', region: '荆州',
  },
  {
    id: 4, title: '马王堆云纹漆钫', technique: '汉代漆器', dynasty: '西汉',
    description: '长沙马王堆汉墓出土，器底有"成市草"戳记，证明为成都官营工坊制品。朱红底色配黑漆卷云纹，线条流畅飘逸，是汉代漆器的标准器。',
    image: '/马王堆云纹漆钫.jpg', region: '长沙',
  },
  {
    id: 5, title: '平遥推光漆盒', technique: '推光漆器', dynasty: '当代',
    description: '山西平遥漆器厂精制，以手掌推光技艺使漆面达到镜面效果。盒面彩绘传统山水人物，笔触细腻，漆色温润如玉。',
    image: '/平遥推光漆器.jpg', region: '平遥',
  },
  {
    id: 6, title: '福州脱胎漆瓶', technique: '脱胎漆器', dynasty: '当代',
    description: '福州脱胎漆器代表作，以布胎脱空技法制成，轻若鸿毛而坚如金石。瓶身朱红大漆配以金色缠枝纹，尽显雍容华贵。',
    image: '/福州脱胎漆器.jpg', region: '福州',
  },
  {
    id: 7, title: '天水雕填屏风', technique: '雕填漆器', dynasty: '当代',
    description: '甘肃天水漆器厂制作，综合运用雕填、镶嵌、彩绘多种技法。屏风正面为百鸟朝凤图，色彩斑斓，构图饱满，具有浓郁的西北艺术风格。',
    image: '/天水雕填漆器.jpg', region: '天水',
  },
  {
    id: 8, title: '雕漆隐花笔筒', technique: '雕漆隐花', dynasty: '当代',
    description: '成都漆艺大师精制，透明漆层下隐藏着金箔剪花图案。正视时平平无奇，侧光下金花乍现，如星空隐现于夜幕，令人叹为观止。',
    image: '/chengdu-works-waterfall-03.jpg', region: '成都',
  },
  {
    id: 9, title: '拉刀针刻首饰盒', technique: '拉刀针刻', dynasty: '当代',
    description: '以针刻技法在方寸之间刻画出千里江山图景，线条细如发丝却层次丰富。盒面纹饰需借助放大镜方能细赏其精妙之处。',
    image: '/chengdu-works-waterfall-04.jpg', region: '成都',
  },
]

// ─── Data: Quiz Questions ────────────────────────────────────────

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1, category: '大漆基础',
    question: '目前已知中国最早的漆器距今约多少年？',
    options: ['5000年', '7000年', '8200年', '10000年'],
    correct: 2,
    explanation: '跨湖桥遗址出土的漆弓距今约8200年，是中国乃至世界上最早的漆器之一。',
  },
  {
    id: 2, category: '大漆基础',
    question: '"百里千刀一斤漆"描述的是？',
    options: ['割漆的艰辛', '雕刻的精细', '运输的困难', '销售的竞争'],
    correct: 0,
    explanation: '这句俗语形象地描述了采集生漆的艰辛——在百里漆林中，用千刀割取，才能收集到一斤漆液。',
  },
  {
    id: 3, category: '成都漆艺',
    question: '马王堆汉墓漆器上的"成市草"铭文表明？',
    options: ['成都制造', '草本材料', '装饰图案', '工匠名字'],
    correct: 0,
    explanation: '"成市草"即"成都市府"的简称，证明这些漆器产自西汉时期成都的官营漆器工坊。',
  },
  {
    id: 4, category: '成都漆艺',
    question: '成都漆艺"三雕一刻"不包括以下哪项？',
    options: ['雕银丝光', '雕花填彩', '螺钿镶嵌', '拉刀针刻'],
    correct: 2,
    explanation: '成都漆艺"三雕一刻"指的是雕银丝光、雕花填彩、雕漆隐花和拉刀针刻四种核心技艺，不包括螺钿镶嵌。',
  },
  {
    id: 5, category: '大漆基础',
    question: '中国四大漆器是指？',
    options: ['成都、福州、扬州、平遥', '成都、北京、广州、苏州', '福州、扬州、平遥、泉州', '成都、福州、北京、上海'],
    correct: 0,
    explanation: '中国四大漆器产地是成都（四川）、福州（福建）、扬州（江苏）和平遥（山西）。',
  },
  {
    id: 6, category: '长江流域',
    question: '河姆渡遗址出土的朱漆木碗距今约多少年？',
    options: ['5000年', '6000年', '7000年', '8000年'],
    correct: 2,
    explanation: '河姆渡遗址出土的朱漆木碗距今约7000年，是长江下游漆器文化的重要物证。',
  },
  {
    id: 7, category: '黄河流域',
    question: '平遥推光漆器的"推光"工艺是指？',
    options: ['机器打磨', '手掌推擦', '火烧抛光', '化学处理'],
    correct: 1,
    explanation: '推光工艺要求工匠用手掌蘸麻油和砖灰，在漆面上反复推擦成千上万次，直到漆面如明镜般光亮。',
  },
  {
    id: 8, category: '工艺技法',
    question: '雕漆隐花技法的特点是？',
    options: ['雕刻凸起的图案', '在透明漆下隐藏金银花纹', '用漆描绘立体画面', '镶嵌宝石于漆中'],
    correct: 1,
    explanation: '雕漆隐花是在透明漆层下隐藏金箔或银箔花纹，光线照射时才若隐若现，呈现神秘深邃的视觉效果。',
  },
  {
    id: 9, category: '成都漆艺',
    question: '成都漆器厂的"三雕一刻"中，最独特的绝技是？',
    options: ['雕花填彩', '雕银丝光', '雕漆隐花', '拉刀针刻'],
    correct: 1,
    explanation: '雕银丝光是成都漆艺最独特的绝技，全国仅成都漆器厂掌握，被列为国家保密技艺。',
  },
  {
    id: 10, category: '大漆基础',
    question: '大漆的主要原料来源是？',
    options: ['松树', '漆树', '桐树', '樟树'],
    correct: 1,
    explanation: '大漆取自漆树（Toxicodendron vernicifluum）的汁液，是一种天然树脂涂料。',
  },
]

// ─── Data: Patterns ──────────────────────────────────────────────

const PATTERN_PRESETS: Pattern[] = [
  { id: 'cloud', name: '云气纹', category: '云气', svg: '<svg viewBox="0 0 100 100"><path d="M20,60 Q30,40 50,50 Q70,30 80,50 Q90,40 85,60 Q80,80 60,75 Q50,85 40,75 Q20,80 20,60Z" fill="currentColor" opacity="0.8"/><circle cx="35" cy="55" r="5" fill="currentColor" opacity="0.5"/><path d="M55,45 Q60,35 70,40 Q75,45 70,50 Q65,55 60,50Z" fill="currentColor" opacity="0.6"/></svg>' },
  { id: 'sunbird', name: '太阳神鸟', category: '金沙', svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="12" fill="currentColor"/><g opacity="0.85"><path d="M50,20 Q60,35 50,45 Q40,35 50,20Z" fill="currentColor"/><path d="M78,35 Q70,50 58,48 Q62,36 78,35Z" fill="currentColor"/><path d="M78,65 Q62,64 58,52 Q70,50 78,65Z" fill="currentColor"/><path d="M50,80 Q40,65 50,55 Q60,65 50,80Z" fill="currentColor"/><path d="M22,65 Q30,50 42,52 Q38,64 22,65Z" fill="currentColor"/><path d="M22,35 Q38,36 42,48 Q30,50 22,35Z" fill="currentColor"/></g><path d="M50,5 A45,45 0 1,1 49.99,5Z" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3" stroke-dasharray="4,4"/></svg>' },
  { id: 'dragon-phoenix', name: '楚式龙凤', category: '龙凤', svg: '<svg viewBox="0 0 100 100"><path d="M30,70 Q40,50 55,45 Q50,35 55,25 Q60,30 65,28 Q65,35 70,40 Q75,45 70,55 Q75,60 65,65 Q60,75 50,70 Q40,80 30,70Z" fill="currentColor" opacity="0.8"/><path d="M60,60 Q70,50 80,55 Q85,50 82,45 Q88,48 90,55 Q88,62 80,65 Q75,70 68,68 Q62,70 60,60Z" fill="currentColor" opacity="0.6"/><circle cx="58" cy="32" r="2.5" fill="currentColor" opacity="0.7"/></svg>' },
  { id: 'water', name: '水波纹', category: '几何', svg: '<svg viewBox="0 0 100 100"><path d="M10,30 Q25,20 40,30 Q55,40 70,30 Q85,20 95,30" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7"/><path d="M10,50 Q25,40 40,50 Q55,60 70,50 Q85,40 95,50" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7"/><path d="M10,70 Q25,60 40,70 Q55,80 70,70 Q85,60 95,70" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7"/><circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.3"/></svg>' },
  { id: 'meander', name: '回纹', category: '几何', svg: '<svg viewBox="0 0 100 100"><path d="M10,10 L40,10 L40,40 L30,40 L30,20 L20,20 L20,50 L50,50 L50,20 L60,20 L60,40 L70,40 L70,10 L90,10 L90,30 L80,30 L80,20 L75,20" fill="none" stroke="currentColor" stroke-width="3" opacity="0.8"/><path d="M10,60 L40,60 L40,90 L20,90 L20,75 L30,75 L30,80 L35,80 L35,70 L15,70 L15,85" fill="none" stroke="currentColor" stroke-width="3" opacity="0.8"/><path d="M60,60 L90,60 L90,90 L70,90 L70,75 L80,75 L80,80 L85,80 L85,70 L65,70 L65,85" fill="none" stroke="currentColor" stroke-width="3" opacity="0.8"/></svg>' },
  { id: 'vine', name: '缠枝纹', category: '云气', svg: '<svg viewBox="0 0 100 100"><path d="M10,50 Q30,20 50,50 Q70,80 90,50" fill="none" stroke="currentColor" stroke-width="2.5" opacity="0.7"/><circle cx="30" cy="35" r="8" fill="currentColor" opacity="0.5"/><circle cx="50" cy="50" r="6" fill="currentColor" opacity="0.6"/><circle cx="70" cy="65" r="7" fill="currentColor" opacity="0.5"/><circle cx="45" cy="28" r="4" fill="currentColor" opacity="0.4"/><circle cx="65" cy="42" r="5" fill="currentColor" opacity="0.4"/><path d="M20,60 Q40,70 60,55 Q80,40 90,55" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/></svg>' },
  { id: 'rosette', name: '宝相花', category: '几何', svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="10" fill="currentColor" opacity="0.7"/><g opacity="0.6"><ellipse cx="50" cy="25" rx="8" ry="14" fill="currentColor"/><ellipse cx="50" cy="75" rx="8" ry="14" fill="currentColor"/><ellipse cx="25" cy="50" rx="14" ry="8" fill="currentColor"/><ellipse cx="75" cy="50" rx="14" ry="8" fill="currentColor"/><ellipse cx="32" cy="32" rx="10" ry="10" fill="currentColor" transform="rotate(45 32 32)"/><ellipse cx="68" cy="32" rx="10" ry="10" fill="currentColor" transform="rotate(-45 68 32)"/><ellipse cx="32" cy="68" rx="10" ry="10" fill="currentColor" transform="rotate(-45 32 68)"/><ellipse cx="68" cy="68" rx="10" ry="10" fill="currentColor" transform="rotate(45 68 68)"/></g></svg>' },
  { id: 'fish-scale', name: '鱼鳞纹', category: '几何', svg: '<svg viewBox="0 0 100 100"><g opacity="0.6"><path d="M15,20 Q25,10 35,20 Q25,30 15,20Z" fill="currentColor"/><path d="M40,20 Q50,10 60,20 Q50,30 40,20Z" fill="currentColor"/><path d="M65,20 Q75,10 85,20 Q75,30 65,20Z" fill="currentColor"/><path d="M25,35 Q35,25 45,35 Q35,45 25,35Z" fill="currentColor"/><path d="M50,35 Q60,25 70,35 Q60,45 50,35Z" fill="currentColor"/><path d="M75,35 Q85,25 95,35 Q85,45 75,35Z" fill="currentColor"/><path d="M15,50 Q25,40 35,50 Q25,60 15,50Z" fill="currentColor"/><path d="M40,50 Q50,40 60,50 Q50,60 40,50Z" fill="currentColor"/><path d="M65,50 Q75,40 85,50 Q75,60 65,50Z" fill="currentColor"/><path d="M25,65 Q35,55 45,65 Q35,75 25,65Z" fill="currentColor"/><path d="M50,65 Q60,55 70,65 Q60,75 50,65Z" fill="currentColor"/><path d="M75,65 Q85,55 95,65 Q85,75 75,65Z" fill="currentColor"/><path d="M15,80 Q25,70 35,80 Q25,90 15,80Z" fill="currentColor"/><path d="M40,80 Q50,70 60,80 Q50,90 40,80Z" fill="currentColor"/><path d="M65,80 Q75,70 85,80 Q75,90 65,80Z" fill="currentColor"/></g></svg>' },
  { id: 'whorl', name: '涡纹', category: '几何', svg: '<svg viewBox="0 0 100 100"><path d="M50,50 Q60,30 75,40 Q85,55 70,70 Q50,85 35,70 Q20,50 35,30 Q50,15 70,20 Q88,30 82,55" fill="none" stroke="currentColor" stroke-width="3" opacity="0.7" stroke-linecap="round"/><path d="M50,50 Q55,42 62,48 Q68,55 58,62 Q48,68 42,58 Q36,48 45,40 Q52,32 62,36 Q70,42 65,52" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5" stroke-linecap="round"/></svg>' },
  { id: 'diamond', name: '菱格纹', category: '几何', svg: '<svg viewBox="0 0 100 100"><g opacity="0.6"><path d="M20,10 L35,25 L20,40 L5,25Z" fill="currentColor"/><path d="M50,10 L65,25 L50,40 L35,25Z" fill="currentColor"/><path d="M80,10 L95,25 L80,40 L65,25Z" fill="currentColor"/><path d="M35,25 L50,40 L35,55 L20,40Z" fill="currentColor" opacity="0.8"/><path d="M65,25 L80,40 L65,55 L50,40Z" fill="currentColor" opacity="0.8"/><path d="M20,40 L35,55 L20,70 L5,55Z" fill="currentColor"/><path d="M50,40 L65,55 L50,70 L35,55Z" fill="currentColor"/><path d="M80,40 L95,55 L80,70 L65,55Z" fill="currentColor"/><path d="M35,55 L50,70 L35,85 L20,70Z" fill="currentColor" opacity="0.8"/><path d="M65,55 L80,70 L65,85 L50,70Z" fill="currentColor" opacity="0.8"/></g></svg>' },
  { id: 'taotie', name: '饕餮纹', category: '龙凤', svg: '<svg viewBox="0 0 100 100"><path d="M20,30 Q30,15 50,20 Q70,15 80,30 Q85,45 75,55 Q70,65 60,70 Q55,75 50,80 Q45,75 40,70 Q30,65 25,55 Q15,45 20,30Z" fill="currentColor" opacity="0.75"/><circle cx="38" cy="38" r="6" fill="currentColor" opacity="0.9"/><circle cx="62" cy="38" r="6" fill="currentColor" opacity="0.9"/><rect x="46" y="55" width="8" height="12" rx="2" fill="currentColor" opacity="0.8"/><path d="M30,25 L40,30 L30,35Z" fill="currentColor" opacity="0.5"/><path d="M70,25 L60,30 L70,35Z" fill="currentColor" opacity="0.5"/></svg>' },
  { id: 'phoenix', name: '凤纹', category: '龙凤', svg: '<svg viewBox="0 0 100 100"><path d="M35,75 Q40,55 55,45 Q50,35 55,25 Q60,30 65,28 Q62,38 68,42 Q75,38 78,42 Q72,48 68,52 Q72,58 65,62 Q58,68 50,65 Q42,72 35,75Z" fill="currentColor" opacity="0.8"/><path d="M55,25 Q58,18 62,22 Q60,26 55,25Z" fill="currentColor" opacity="0.7"/><circle cx="70" cy="42" r="2.5" fill="currentColor" opacity="0.8"/><path d="M50,65 Q45,78 40,85" fill="none" stroke="currentColor" stroke-width="2" opacity="0.6" stroke-linecap="round"/><path d="M58,62 Q60,78 65,88" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5" stroke-linecap="round"/></svg>' },
]

// ─── Animation Variants ──────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}



const slideIn = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0, transition: { duration: 0.3 } }),
}

// ─── Particle Background ─────────────────────────────────────────

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = canvas.width = canvas.offsetWidth
    let h = canvas.height = canvas.offsetHeight

    interface P { x: number; y: number; vx: number; vy: number; r: number; alpha: number; color: string }
    const particles: P[] = []
    const colors = ['#C9A96E', '#C41E3A', '#D4B76A', '#E8D5A3']
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    let raf: number
    const animate = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    const onResize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
}


// ─── Section Title Component ─────────────────────────────────────

function SectionTitle({ eyebrow, title, subtitle, light = false }: { eyebrow?: string; title: string; subtitle?: string; light?: boolean }) {
  return (
    <motion.div className="text-center mb-12" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
      {eyebrow && <p className="text-xs tracking-[0.12em] mb-3" style={{ color: COLORS.sageGreen }}>{eyebrow}</p>}
      <h2 className="font-bold tracking-wide" style={{ fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: 1.2, letterSpacing: '0.06em', color: light ? COLORS.riceWhite : COLORS.inkBlack, fontFamily: 'Noto Serif SC, serif' }}>
        {title}
      </h2>
      <div className="w-12 h-0.5 mx-auto mt-4 mb-6" style={{ backgroundColor: COLORS.gold }} />
      {subtitle && <p className="max-w-xl mx-auto" style={{ fontSize: '18px', lineHeight: 1.8, color: light ? 'rgba(245,240,232,0.6)' : 'rgba(26,26,26,0.6)' }}>{subtitle}</p>}
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════
// MODULE 1: River Tracing Narrative
// ═══════════════════════════════════════════════════════════════

type RiverTracingStep = 'select-river' | 'select-character' | 'journey' | 'node-popup' | 'summary'

function RiverTracingModule() {
  const [step, setStep] = useState<RiverTracingStep>('select-river')
  const [river, setRiver] = useState<'yangtze' | 'yellow' | null>(null)
  const [character, setCharacter] = useState<number | null>(null)
  const [currentNodeIdx, setCurrentNodeIdx] = useState(0)
  const [visitedNodes, setVisitedNodes] = useState<number[]>([])
  const [showWorkshopTeaser, setShowWorkshopTeaser] = useState(false)
  const [direction, setDirection] = useState(1)

  const nodes = river === 'yangtze' ? YANGTZE_NODES : river === 'yellow' ? YELLOW_RIVER_NODES : []
  const currentNode = nodes[currentNodeIdx]

  const selectRiver = (r: 'yangtze' | 'yellow') => {
    setDirection(1)
    setRiver(r)
    setStep('select-character')
  }

  const selectCharacter = (c: number) => {
    setCharacter(c)
    setCurrentNodeIdx(0)
    setVisitedNodes([0])
    setDirection(1)
    setStep('journey')
    setTimeout(() => setStep('node-popup'), 1500)
  }

  const nextNode = () => {
    if (currentNode?.isSpecial && !showWorkshopTeaser) {
      setShowWorkshopTeaser(true)
      return
    }
    setShowWorkshopTeaser(false)
    if (currentNodeIdx < nodes.length - 1) {
      setDirection(1)
      const next = currentNodeIdx + 1
      setCurrentNodeIdx(next)
      setVisitedNodes(prev => [...prev, next])
      setStep('journey')
      setTimeout(() => setStep('node-popup'), 1200)
    } else {
      setDirection(1)
      setStep('summary')
    }
  }

  const prevNode = () => {
    if (currentNodeIdx > 0) {
      setDirection(-1)
      setCurrentNodeIdx(currentNodeIdx - 1)
      setStep('journey')
      setTimeout(() => setStep('node-popup'), 1200)
    }
  }

  const skipWorkshop = () => {
    setShowWorkshopTeaser(false)
    if (currentNodeIdx < nodes.length - 1) {
      setDirection(1)
      const next = currentNodeIdx + 1
      setCurrentNodeIdx(next)
      setVisitedNodes(prev => [...prev, next])
      setStep('journey')
      setTimeout(() => setStep('node-popup'), 1200)
    } else {
      setStep('summary')
    }
  }

  const reset = () => {
    setStep('select-river')
    setRiver(null)
    setCharacter(null)
    setCurrentNodeIdx(0)
    setVisitedNodes([])
    setShowWorkshopTeaser(false)
  }

  const charOptions = [
    { name: '古代漆工', tagline: '我是髹漆匠人，让我带你走进工坊的日日夜夜', color: COLORS.riverBlue },
    { name: '文人雅士', tagline: '我以笔墨记录漆艺之美，随我品鉴千年韵味', color: COLORS.loessGold },
    { name: '当代传承人', tagline: '我是非遗传承人，让我讲述技艺传承的故事', color: COLORS.cinnabar },
  ]

  return (
    <div id="river-tracing" className="relative" style={{ minHeight: '100vh', backgroundColor: COLORS.inkBlack }}>
      <div className="mx-auto px-6 py-20" style={{ maxWidth: '1400px' }}>
        <SectionTitle eyebrow="MODULE 01" title="江河溯源" subtitle="选择一条河流，开启你的大漆文化漂流之旅" light />

        <div className="relative" style={{ minHeight: '600px' }}>
          <AnimatePresence mode="wait" custom={direction}>
            {/* ── Step 1: River Selection ── */}
            {step === 'select-river' && (
              <motion.div key="select-river" custom={direction} variants={slideIn} initial="enter" animate="center" exit="exit" className="flex flex-col lg:flex-row gap-8 items-stretch justify-center">
                <motion.button onClick={() => selectRiver('yangtze')} className="relative flex-1 max-w-md p-10 rounded-2xl text-left transition-all cursor-pointer" style={{ background: `linear-gradient(135deg, ${COLORS.riverBlue}, ${COLORS.riverBlueLight})` }} whileHover={{ scale: 1.02, boxShadow: `0 0 40px rgba(44,95,124,0.3)` }} whileTap={{ scale: 0.98 }}>
                  <Waves className="w-12 h-12 mb-4" style={{ color: COLORS.riceWhite }} />
                  <h3 className="text-2xl font-bold mb-2" style={{ color: COLORS.riceWhite, fontFamily: 'Noto Serif SC, serif' }}>长江之旅</h3>
                  <p className="mb-4" style={{ color: 'rgba(245,240,232,0.8)' }}>跨越八千年的美学史诗</p>
                  <p className="text-sm" style={{ color: 'rgba(245,240,232,0.5)' }}>跨湖桥 → 河姆渡 → 良渚 → 楚漆 → 马王堆 → 成都 → 福州</p>
                </motion.button>
                <motion.button onClick={() => selectRiver('yellow')} className="relative flex-1 max-w-md p-10 rounded-2xl text-left transition-all cursor-pointer" style={{ background: `linear-gradient(135deg, ${COLORS.loessGold}, ${COLORS.loessGoldLight})` }} whileHover={{ scale: 1.02, boxShadow: `0 0 40px rgba(196,163,90,0.3)` }} whileTap={{ scale: 0.98 }}>
                  <Navigation className="w-12 h-12 mb-4" style={{ color: COLORS.inkBlack }} />
                  <h3 className="text-2xl font-bold mb-2" style={{ color: COLORS.inkBlack, fontFamily: 'Noto Serif SC, serif' }}>黄河之旅</h3>
                  <p className="mb-4" style={{ color: 'rgba(26,26,26,0.7)' }}>黄土高原上的漆文化故乡</p>
                  <p className="text-sm" style={{ color: 'rgba(26,26,26,0.5)' }}>三江源 → 天水 → 关中 → 平遥 → 新绛 → 成都 → 北京</p>
                </motion.button>
              </motion.div>
            )}

            {/* ── Step 2: Character Selection ── */}
            {step === 'select-character' && (
              <motion.div key="select-character" custom={direction} variants={slideIn} initial="enter" animate="center" exit="exit">
                <h3 className="text-center text-xl mb-8" style={{ color: COLORS.riceWhite, fontFamily: 'Noto Serif SC, serif' }}>选择您的导览员</h3>
                <div className="flex flex-col md:flex-row gap-6 justify-center">
                  {charOptions.map((c, i) => (
                    <motion.button key={i} onClick={() => selectCharacter(i)} className="flex-1 max-w-xs p-6 rounded-xl border-2 text-left transition-all cursor-pointer" style={{ borderColor: character === i ? c.color : 'rgba(245,240,232,0.15)', backgroundColor: character === i ? `${c.color}15` : 'rgba(245,240,232,0.05)' }} whileHover={{ scale: 1.02, borderColor: c.color }}>
                      <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: `${c.color}30` }}>
                        {i === 0 ? <Hammer className="w-8 h-8" style={{ color: c.color }} /> : i === 1 ? <Bookmark className="w-8 h-8" style={{ color: c.color }} /> : <Sparkles className="w-8 h-8" style={{ color: c.color }} />}
                      </div>
                      <h4 className="text-lg font-bold text-center mb-2" style={{ color: COLORS.riceWhite }}>{c.name}</h4>
                      <p className="text-sm text-center" style={{ color: 'rgba(245,240,232,0.6)' }}>{c.tagline}</p>
                    </motion.button>
                  ))}
                </div>
                <button onClick={reset} className="mt-8 mx-auto block text-sm cursor-pointer" style={{ color: 'rgba(245,240,232,0.4)' }}>← 重新选择河流</button>
              </motion.div>
            )}

            {/* ── Step 3: Journey Animation ── */}
            {step === 'journey' && (
              <motion.div key="journey" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center" style={{ minHeight: '400px' }}>
                <div className="relative w-full max-w-2xl h-32 mb-8 overflow-hidden rounded-xl" style={{ backgroundColor: 'rgba(245,240,232,0.03)' }}>
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 128" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor={river === 'yangtze' ? COLORS.riverBlue : COLORS.loessGold} stopOpacity="0.2" />
                        <stop offset="100%" stopColor={river === 'yangtze' ? COLORS.riverBlueLight : COLORS.loessGoldLight} stopOpacity="0.6" />
                      </linearGradient>
                    </defs>
                    <motion.path d="M0,64 Q200,30 400,64 Q600,98 800,64" fill="none" stroke="url(#riverGrad)" strokeWidth="40" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: 'easeInOut' }} />
                    <motion.path d="M0,64 Q200,30 400,64 Q600,98 800,64" fill="none" stroke={river === 'yangtze' ? COLORS.riverBlue : COLORS.loessGold} strokeWidth="3" strokeDasharray="12,12" initial={{ pathLength: 0, strokeDashoffset: 0 }} animate={{ pathLength: 1, strokeDashoffset: -100 }} transition={{ duration: 1.5, ease: 'easeInOut' }} />
                  </svg>
                  <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }}>
                    <p className="text-lg font-bold" style={{ color: COLORS.riceWhite }}>顺流而下...</p>
                    <p className="text-sm mt-1" style={{ color: 'rgba(245,240,232,0.5)' }}>即将到达 {currentNode?.name}</p>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* ── Step 4: Node Popup ── */}
            {step === 'node-popup' && currentNode && (
              <motion.div key={`node-${currentNodeIdx}`} custom={direction} variants={slideIn} initial="enter" animate="center" exit="exit" className="max-w-4xl mx-auto">
                {/* Progress */}
                <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
                  {nodes.map((n, i) => (
                    <div key={n.id} className="flex items-center gap-1 shrink-0">
                      <button onClick={() => { setCurrentNodeIdx(i); setDirection(i > currentNodeIdx ? 1 : -1) }} className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer", i <= currentNodeIdx ? "text-white" : "text-white/30")} style={{ backgroundColor: i <= currentNodeIdx ? (river === 'yangtze' ? COLORS.riverBlue : COLORS.loessGold) : 'rgba(245,240,232,0.1)' }}>
                        {i + 1}
                      </button>
                      <span className={cn("text-xs whitespace-nowrap", i <= currentNodeIdx ? "text-white/70" : "text-white/20")}>{n.name}</span>
                      {i < nodes.length - 1 && <ChevronRight className="w-3 h-3 shrink-0" style={{ color: 'rgba(245,240,232,0.2)' }} />}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Story Card */}
                  <div className="flex-1 p-8 rounded-2xl" style={{ backgroundColor: 'rgba(245,240,232,0.05)', border: '1px solid rgba(245,240,232,0.08)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: river === 'yangtze' ? COLORS.riverBlue : COLORS.loessGold }}>
                        <Compass className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold" style={{ color: COLORS.riceWhite }}>{currentNode.name}</h4>
                        <p className="text-xs" style={{ color: COLORS.gold }}>{currentNode.era}</p>
                      </div>
                    </div>
                    <p className="leading-relaxed mb-6" style={{ color: 'rgba(245,240,232,0.8)', fontSize: '15px', lineHeight: 1.8 }}>{currentNode.story}</p>
                    <div className="flex items-center gap-2 p-3 rounded-lg" style={{ backgroundColor: 'rgba(245,240,232,0.05)' }}>
                      <Sparkles className="w-4 h-4 shrink-0" style={{ color: COLORS.gold }} />
                      <span className="text-sm" style={{ color: COLORS.gold }}>代表器物：{currentNode.artifact}</span>
                    </div>
                  </div>

                  {/* Artifact Image Placeholder */}
                  <div className="lg:w-72 shrink-0">
                    <div className="w-full h-64 rounded-xl flex items-center justify-center overflow-hidden" style={{ backgroundColor: 'rgba(245,240,232,0.05)', border: '1px solid rgba(245,240,232,0.08)' }}>
                      <div className="text-center">
                        <Image className="w-12 h-12 mx-auto mb-2" style={{ color: 'rgba(245,240,232,0.2)' }} />
                        <p className="text-xs" style={{ color: 'rgba(245,240,232,0.3)' }}>{currentNode.artifact}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Workshop Teaser */}
                <AnimatePresence>
                  {showWorkshopTeaser && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 p-6 rounded-xl text-center" style={{ background: `linear-gradient(135deg, ${COLORS.cinnabar}20, ${COLORS.gold}15)`, border: `1.5px solid ${COLORS.cinnabar}40` }}>
                      <Sparkles className="w-8 h-8 mx-auto mb-2" style={{ color: COLORS.gold }} />
                      <h4 className="text-lg font-bold mb-1" style={{ color: COLORS.riceWhite }}>欢迎来到成都漆艺之都！</h4>
                      <p className="text-sm mb-4" style={{ color: 'rgba(245,240,232,0.6)' }}>这里是中国漆艺的核心地带，是否停留深入了解成都漆艺的独门绝技？</p>
                      <div className="flex gap-4 justify-center">
                        <button onClick={() => { const el = document.getElementById('virtual-workshop'); el?.scrollIntoView({ behavior: 'smooth' }); skipWorkshop(); }} className="px-6 py-2.5 rounded-lg font-medium text-sm cursor-pointer transition-all" style={{ backgroundColor: COLORS.cinnabar, color: COLORS.riceWhite }}>
                          停留探索 →
                        </button>
                        <button onClick={skipWorkshop} className="px-6 py-2.5 rounded-lg font-medium text-sm cursor-pointer transition-all" style={{ border: '1px solid rgba(245,240,232,0.2)', color: COLORS.riceWhite }}>
                          继续前行
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation */}
                {!showWorkshopTeaser && (
                  <div className="flex justify-between mt-8">
                    <button onClick={prevNode} disabled={currentNodeIdx === 0} className="px-5 py-2.5 rounded-lg text-sm cursor-pointer disabled:opacity-30 transition-all" style={{ border: '1px solid rgba(245,240,232,0.2)', color: COLORS.riceWhite }}>
                      ← 上一站
                    </button>
                    <button onClick={nextNode} className="px-5 py-2.5 rounded-lg text-sm cursor-pointer font-medium transition-all" style={{ backgroundColor: river === 'yangtze' ? COLORS.riverBlue : COLORS.loessGold, color: COLORS.riceWhite }}>
                      {currentNodeIdx < nodes.length - 1 ? '继续前行 →' : '完成旅程 →'}
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* ── Step 5: Summary ── */}
            {step === 'summary' && (
              <motion.div key="summary" custom={direction} variants={slideIn} initial="enter" animate="center" exit="exit" className="max-w-lg mx-auto">
                <div className="p-8 rounded-2xl text-center" style={{ background: `linear-gradient(135deg, ${COLORS.cinnabar}15, ${COLORS.gold}10)`, border: `2px solid ${COLORS.gold}50` }}>
                  <Trophy className="w-16 h-16 mx-auto mb-4" style={{ color: COLORS.gold }} />
                  <h3 className="text-2xl font-bold mb-2" style={{ color: COLORS.cinnabar, fontFamily: 'Noto Serif SC, serif' }}>您的髹艺漂流记</h3>
                  <p className="text-sm mb-6" style={{ color: 'rgba(245,240,232,0.6)' }}>完成了一段精彩的漆文化之旅</p>

                  <div className="space-y-3 mb-6 text-left">
                    <div className="flex justify-between p-3 rounded-lg" style={{ backgroundColor: 'rgba(245,240,232,0.05)' }}>
                      <span style={{ color: 'rgba(245,240,232,0.6)' }}>选择河流</span>
                      <span style={{ color: COLORS.riceWhite }}>{river === 'yangtze' ? '长江之旅' : '黄河之旅'}</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg" style={{ backgroundColor: 'rgba(245,240,232,0.05)' }}>
                      <span style={{ color: 'rgba(245,240,232,0.6)' }}>导览员</span>
                      <span style={{ color: COLORS.riceWhite }}>{character !== null ? charOptions[character].name : '-'}</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg" style={{ backgroundColor: 'rgba(245,240,232,0.05)' }}>
                      <span style={{ color: 'rgba(245,240,232,0.6)' }}>途经站点</span>
                      <span style={{ color: COLORS.riceWhite }}>{visitedNodes.length} / {nodes.length}</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg" style={{ backgroundColor: 'rgba(245,240,232,0.05)' }}>
                      <span style={{ color: 'rgba(245,240,232,0.6)' }}>了解器物</span>
                      <span style={{ color: COLORS.riceWhite }}>{visitedNodes.length} 件</span>
                    </div>
                  </div>

                  <div className="flex gap-3 justify-center">
                    <button onClick={reset} className="px-6 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-all" style={{ backgroundColor: COLORS.cinnabar, color: COLORS.riceWhite }}>
                      <RefreshCw className="w-4 h-4 inline mr-1" />再漂一次
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}


// ═══════════════════════════════════════════════════════════════
// MODULE 2: Virtual Chengdu Workshop
// ═══════════════════════════════════════════════════════════════

function VirtualWorkshopModule() {
  const [activeTech, setActiveTech] = useState(0)
  const [activeStep, setActiveStep] = useState(0)
  const tech = TECHNIQUES[activeTech]

  const toolIcons = [
    <Brush className="w-5 h-5" key={0} />,
    <PenTool className="w-5 h-5" key={1} />,
    <Scissors className="w-5 h-5" key={2} />,
    <Sparkles className="w-5 h-5" key={3} />,
  ]

  return (
    <div id="virtual-workshop" style={{ backgroundColor: COLORS.riceCream }}>
      <div className="mx-auto px-6 py-24" style={{ maxWidth: '1400px' }}>
        <SectionTitle eyebrow="MODULE 02" title="虚拟工坊" subtitle={'模拟体验成都"三雕一刻"工艺'} />

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left — Interactive Workspace */}
          <div className="lg:w-3/5">
            <div className="relative rounded-2xl overflow-hidden mb-6" style={{ backgroundColor: COLORS.inkBlack, minHeight: '420px' }}>
              {/* Simulated Workspace */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 400 400" className="w-72 h-72 opacity-30">
                  <defs>
                    <linearGradient id="lacquerGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor={COLORS.cinnabar} />
                      <stop offset="50%" stopColor={COLORS.inkBlack} />
                      <stop offset="100%" stopColor="#8B0000" />
                    </linearGradient>
                  </defs>
                  {/* Vessel shape */}
                  <ellipse cx="200" cy="100" rx="80" ry="25" fill="url(#lacquerGrad)" stroke={COLORS.gold} strokeWidth="1.5" />
                  <path d="M120,100 L120,250 Q120,300 200,300 Q280,300 280,250 L280,100" fill="url(#lacquerGrad)" stroke={COLORS.gold} strokeWidth="1.5" />
                  <ellipse cx="200" cy="250" rx="80" ry="25" fill="none" stroke={COLORS.gold} strokeWidth="1" opacity="0.5" />
                  {/* Decorative lines based on active technique */}
                  {activeTech === 0 && (
                    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <path d="M160,150 Q200,140 240,150" fill="none" stroke="#C0C0C0" strokeWidth="2" />
                      <path d="M150,180 Q200,165 250,180" fill="none" stroke="#C0C0C0" strokeWidth="1.5" />
                      <path d="M170,210 Q200,200 230,210" fill="none" stroke="#C0C0C0" strokeWidth="1.5" />
                    </motion.g>
                  )}
                  {activeTech === 1 && (
                    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <circle cx="200" cy="190" r="35" fill="none" stroke={COLORS.cinnabar} strokeWidth="8" />
                      <circle cx="200" cy="190" r="20" fill="none" stroke="#8B4513" strokeWidth="6" />
                    </motion.g>
                  )}
                  {activeTech === 2 && (
                    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <path d="M170,170 Q200,150 230,170 Q210,200 200,220 Q190,200 170,170Z" fill={COLORS.gold} opacity="0.6" />
                    </motion.g>
                  )}
                  {activeTech === 3 && (
                    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <path d="M160,160 L165,165 M180,155 L183,158 M220,165 L223,162 M240,175 L245,172" stroke={COLORS.gold} strokeWidth="1" />
                      <path d="M170,200 Q180,195 190,200 M210,205 Q220,200 230,205" fill="none" stroke={COLORS.gold} strokeWidth="0.8" />
                    </motion.g>
                  )}
                </svg>
              </div>
              {/* Overlay text */}
              <div className="absolute top-4 left-4">
                <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(245,240,232,0.1)', color: 'rgba(245,240,232,0.5)', border: '1px solid rgba(245,240,232,0.1)' }}>
                  虚拟演示 · 第三阶段开发中
                </span>
              </div>
              {/* Tool selection bar */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-2 rounded-xl" style={{ backgroundColor: 'rgba(245,240,232,0.08)', backdropFilter: 'blur(8px)' }}>
                {TECHNIQUES.map((t, i) => (
                  <button key={t.id} onClick={() => { setActiveTech(i); setActiveStep(0); }} className={cn("flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer", activeTech === i ? "text-white" : "text-white/40 hover:text-white/60")} style={{ backgroundColor: activeTech === i ? `${COLORS.riverBlue}60` : 'transparent', border: activeTech === i ? `1px solid ${COLORS.riverBlue}` : '1px solid transparent' }}>
                    {toolIcons[i]} {t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Technique Instruction Panel */}
          <div className="lg:w-2/5">
            <div className="flex gap-1 mb-4 overflow-x-auto">
              {TECHNIQUES.map((t, i) => (
                <button key={t.id} onClick={() => { setActiveTech(i); setActiveStep(0); }} className={cn("px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all cursor-pointer", activeTech === i ? "text-white" : "text-black/50 hover:text-black/70")} style={{ backgroundColor: activeTech === i ? COLORS.riverBlue : 'transparent', border: activeTech === i ? `1px solid ${COLORS.riverBlue}` : '1px solid rgba(26,26,26,0.1)' }}>
                  {t.name}
                </button>
              ))}
            </div>

            <motion.div key={tech.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <h4 className="text-xl font-bold mb-2" style={{ color: COLORS.riverBlue, fontFamily: 'Noto Serif SC, serif' }}>{tech.name}</h4>
              <p className="mb-6" style={{ color: 'rgba(26,26,26,0.7)', fontSize: '14px', lineHeight: 1.8 }}>{tech.description}</p>

              {/* Step through */}
              <div className="mb-6">
                <p className="text-xs font-medium mb-3" style={{ color: 'rgba(26,26,26,0.4)' }}>工艺步骤 {activeStep + 1} / {tech.steps.length}</p>
                <div className="space-y-2">
                  {tech.steps.map((s, i) => (
                    <button key={i} onClick={() => setActiveStep(i)} className={cn("w-full text-left px-4 py-3 rounded-lg text-sm transition-all cursor-pointer", i === activeStep ? "font-medium" : "opacity-50 hover:opacity-80")} style={{ backgroundColor: i === activeStep ? `${COLORS.riverBlue}10` : 'transparent', border: i === activeStep ? `1px solid ${COLORS.riverBlue}30` : '1px solid transparent', color: i === activeStep ? COLORS.inkBlack : 'rgba(26,26,26,0.5)' }}>
                      <span className="inline-block w-5 h-5 rounded-full text-center text-xs leading-5 mr-2" style={{ backgroundColor: i === activeStep ? COLORS.riverBlue : 'rgba(26,26,26,0.1)', color: i === activeStep ? '#fff' : 'rgba(26,26,26,0.5)' }}>{i + 1}</span>
                      {s}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => setActiveStep(Math.max(0, activeStep - 1))} disabled={activeStep === 0} className="px-3 py-1.5 rounded-lg text-xs cursor-pointer disabled:opacity-30" style={{ border: '1px solid rgba(26,26,26,0.15)' }}>上一步</button>
                  <button onClick={() => setActiveStep(Math.min(tech.steps.length - 1, activeStep + 1))} disabled={activeStep === tech.steps.length - 1} className="px-3 py-1.5 rounded-lg text-xs cursor-pointer disabled:opacity-30" style={{ backgroundColor: COLORS.riverBlue, color: '#fff' }}>下一步</button>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-lg" style={{ backgroundColor: `${COLORS.sageGreen}10` }}>
                <Zap className="w-4 h-4 shrink-0" style={{ color: COLORS.sageGreen }} />
                <p className="text-xs" style={{ color: COLORS.sageGreen }}>我是您的AI助手，有任何问题可以随时问我</p>
              </div>

              <button className="mt-6 px-6 py-3 rounded-lg font-medium text-sm cursor-pointer transition-all hover:scale-[1.02]" style={{ backgroundColor: COLORS.cinnabar, color: COLORS.riceWhite }}>
                预约线下体验 →
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// MODULE 3: Pattern Designer
// ═══════════════════════════════════════════════════════════════

const LACQUER_COLORS = [
  { name: '朱红', value: '#C41E3A' },
  { name: '墨黑', value: '#1A1A1A' },
  { name: '暗金', value: '#C9A96E' },
  { name: '蓝青', value: '#2C5F7C' },
  { name: '翠绿', value: '#2D6B4E' },
  { name: '绛紫', value: '#6B3A5E' },
  { name: '藕粉', value: '#C49A8A' },
  { name: '牙白', value: '#F5F0E8' },
]

const PATTERN_CATEGORIES = ['全部', '云气', '金沙', '龙凤', '几何']

function PatternDesignerModule() {
  const [selectedPattern, setSelectedPattern] = useState<Pattern>(PATTERN_PRESETS[0])
  const [bgColor, setBgColor] = useState(LACQUER_COLORS[1].value)
  const [fgColor, setFgColor] = useState(LACQUER_COLORS[2].value)
  const [activeCategory, setActiveCategory] = useState('全部')
  const [opacity, setOpacity] = useState(0.85)
  const [rotation, setRotation] = useState(0)
  const [scale, setScale] = useState(1)

  const filteredPatterns = activeCategory === '全部' ? PATTERN_PRESETS : PATTERN_PRESETS.filter(p => p.category === activeCategory)

  const randomDesign = () => {
    setSelectedPattern(PATTERN_PRESETS[Math.floor(Math.random() * PATTERN_PRESETS.length)])
    setBgColor(LACQUER_COLORS[Math.floor(Math.random() * LACQUER_COLORS.length)].value)
    setFgColor(LACQUER_COLORS[Math.floor(Math.random() * LACQUER_COLORS.length)].value)
    setRotation(Math.floor(Math.random() * 360))
    setScale(0.5 + Math.random() * 1)
  }

  return (
    <div id="pattern-design" style={{ backgroundColor: COLORS.riceWhite }}>
      <div className="mx-auto px-6 py-24" style={{ maxWidth: '1400px' }}>
        <SectionTitle eyebrow="MODULE 03" title="纹样设计" subtitle="自由组合经典纹样，创作属于您的大漆图案" />

        <div className="flex flex-col lg:flex-row gap-6" style={{ minHeight: '70vh' }}>
          {/* Left — Pattern Library */}
          <div className="lg:w-1/4">
            <p className="text-xs font-medium mb-3" style={{ color: 'rgba(26,26,26,0.4)' }}>纹样库</p>
            <div className="flex flex-wrap gap-1 mb-4">
              {PATTERN_CATEGORIES.map(c => (
                <button key={c} onClick={() => setActiveCategory(c)} className={cn("px-3 py-1 rounded-full text-xs transition-all cursor-pointer", activeCategory === c ? "text-white" : "text-black/50 hover:text-black/70")} style={{ backgroundColor: activeCategory === c ? COLORS.loessGold : 'rgba(26,26,26,0.06)' }}>
                  {c}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <AnimatePresence mode="popLayout">
                {filteredPatterns.map((p) => (
                  <motion.button key={p.id} layout onClick={() => setSelectedPattern(p)} className={cn("aspect-square rounded-lg flex items-center justify-center transition-all cursor-pointer p-2", selectedPattern.id === p.id ? "ring-2" : "hover:scale-105")} style={{ backgroundColor: bgColor, outline: selectedPattern.id === p.id ? `2px solid ${COLORS.cinnabar}` : 'none' }} whileHover={{ scale: 1.05 }}>
                    <div style={{ color: fgColor, opacity, transform: `rotate(${rotation}deg) scale(${scale})`, width: '100%', height: '100%' }} dangerouslySetInnerHTML={{ __html: p.svg }} />
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Center — Canvas */}
          <div className="lg:w-1/2">
            <p className="text-xs font-medium mb-3" style={{ color: 'rgba(26,26,26,0.4)' }}>预览画布</p>
            <motion.div className="relative aspect-square rounded-2xl overflow-hidden flex items-center justify-center" style={{ backgroundColor: bgColor, border: '1px solid rgba(26,26,26,0.08)' }}>
              <motion.div key={selectedPattern.id} initial={{ scale: 0, rotate: -30 }} animate={{ scale, rotate: rotation }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} style={{ color: fgColor, opacity, width: '70%', height: '70%' }} dangerouslySetInnerHTML={{ __html: selectedPattern.svg }} />
              <div className="absolute bottom-3 right-3 text-xs px-2 py-1 rounded" style={{ backgroundColor: 'rgba(26,26,26,0.5)', color: '#fff' }}>
                {selectedPattern.name}
              </div>
            </motion.div>
            <div className="flex gap-3 mt-4 justify-center">
              <button onClick={randomDesign} className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm cursor-pointer transition-all" style={{ backgroundColor: `${COLORS.loessGold}15`, color: COLORS.loessGold, border: `1px solid ${COLORS.loessGold}30` }}>
                <RefreshCw className="w-4 h-4" /> 随机生成
              </button>
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm cursor-pointer transition-all" style={{ backgroundColor: COLORS.cinnabar, color: '#fff' }}>
                <Download className="w-4 h-4" /> 下载设计
              </button>
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm cursor-pointer transition-all" style={{ border: '1px solid rgba(26,26,26,0.15)' }}>
                <Share2 className="w-4 h-4" /> 分享
              </button>
            </div>
          </div>

          {/* Right — Properties Panel */}
          <div className="lg:w-1/4 space-y-6">
            <div>
              <p className="text-xs font-medium mb-3" style={{ color: 'rgba(26,26,26,0.4)' }}>底色</p>
              <div className="flex flex-wrap gap-2">
                {LACQUER_COLORS.map(c => (
                  <button key={c.value} onClick={() => setBgColor(c.value)} className={cn("w-8 h-8 rounded-full transition-all cursor-pointer", bgColor === c.value ? "ring-2 ring-offset-2" : "hover:scale-110")} style={{ backgroundColor: c.value, '--tw-ring-color': COLORS.cinnabar } as React.CSSProperties} title={c.name} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium mb-3" style={{ color: 'rgba(26,26,26,0.4)' }}>纹样色</p>
              <div className="flex flex-wrap gap-2">
                {LACQUER_COLORS.map(c => (
                  <button key={c.value} onClick={() => setFgColor(c.value)} className={cn("w-8 h-8 rounded-full transition-all cursor-pointer", fgColor === c.value ? "ring-2 ring-offset-2" : "hover:scale-110")} style={{ backgroundColor: c.value, '--tw-ring-color': COLORS.cinnabar } as React.CSSProperties} title={c.name} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium mb-2" style={{ color: 'rgba(26,26,26,0.4)' }}>透明度: {Math.round(opacity * 100)}%</p>
              <input type="range" min="10" max="100" value={opacity * 100} onChange={e => setOpacity(Number(e.target.value) / 100)} className="w-full accent-cinnabar" style={{ accentColor: COLORS.cinnabar }} />
            </div>
            <div>
              <p className="text-xs font-medium mb-2" style={{ color: 'rgba(26,26,26,0.4)' }}>旋转: {rotation}°</p>
              <input type="range" min="0" max="360" value={rotation} onChange={e => setRotation(Number(e.target.value))} className="w-full" style={{ accentColor: COLORS.cinnabar }} />
            </div>
            <div>
              <p className="text-xs font-medium mb-2" style={{ color: 'rgba(26,26,26,0.4)' }}>缩放: {Math.round(scale * 100)}%</p>
              <input type="range" min="30" max="200" value={scale * 100} onChange={e => setScale(Number(e.target.value) / 100)} className="w-full" style={{ accentColor: COLORS.cinnabar }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


// ═══════════════════════════════════════════════════════════════
// MODULE 4: 360 Digital Gallery
// ═══════════════════════════════════════════════════════════════

function Gallery360Module() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [isRotating, setIsRotating] = useState(true)

  const selectedIdx = selectedItem ? GALLERY_ITEMS.findIndex(i => i.id === selectedItem.id) : -1

  const goPrev = () => {
    if (selectedIdx > 0) setSelectedItem(GALLERY_ITEMS[selectedIdx - 1])
  }
  const goNext = () => {
    if (selectedIdx < GALLERY_ITEMS.length - 1) setSelectedItem(GALLERY_ITEMS[selectedIdx + 1])
  }

  return (
    <div id="digital-gallery" style={{ backgroundColor: COLORS.inkBlack }}>
      <div className="mx-auto px-6 py-24" style={{ maxWidth: '1400px' }}>
        <SectionTitle eyebrow="MODULE 04" title="360° 数字展厅" subtitle="旋转、缩放、细赏每一件漆器珍品" light />

        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
          {GALLERY_ITEMS.map((item) => (
            <motion.div key={item.id} variants={fadeInUp} className="group rounded-xl overflow-hidden cursor-pointer transition-all" style={{ backgroundColor: 'rgba(245,240,232,0.05)', border: '1px solid rgba(245,240,232,0.08)' }} onClick={() => setSelectedItem(item)} whileHover={{ y: -4 }}>
              {/* 360 Viewer Placeholder */}
              <div className="relative h-64 flex items-center justify-center overflow-hidden" style={{ backgroundColor: COLORS.inkBlack }}>
                <motion.div animate={{ rotateY: isRotating ? 360 : 0 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} style={{ perspective: 600 }}>
                  <div className="w-28 h-36 rounded-lg flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${COLORS.cinnabar}30, ${COLORS.inkBlack})`, border: `1px solid ${COLORS.gold}40` }}>
                    <span className="text-xs" style={{ color: COLORS.gold, fontFamily: 'Noto Serif SC, serif' }}>漆</span>
                  </div>
                </motion.div>
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: COLORS.cinnabar, color: COLORS.riceWhite }}>360°</div>
                <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs" style={{ color: 'rgba(245,240,232,0.4)' }}>拖动旋转</p>
              </div>
              <div className="p-5">
                <h4 className="font-bold mb-2" style={{ color: COLORS.riceWhite, fontFamily: 'Noto Serif SC, serif', fontSize: '16px' }}>{item.title}</h4>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-xs" style={{ backgroundColor: 'rgba(245,240,232,0.08)', color: 'rgba(245,240,232,0.6)' }}>{item.technique}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs" style={{ backgroundColor: `${COLORS.gold}15`, color: COLORS.gold }}>{item.dynasty}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.85)' }} onClick={() => setSelectedItem(null)}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-3xl rounded-2xl overflow-hidden" style={{ backgroundColor: '#242424', border: '1px solid rgba(245,240,232,0.1)' }} onClick={e => e.stopPropagation()}>
                <button onClick={() => setSelectedItem(null)} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer" style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: '#fff' }}>✕</button>
                <div className="flex flex-col md:flex-row">
                  {/* Image area */}
                  <div className="md:w-1/2 h-64 md:h-auto flex items-center justify-center p-8" style={{ backgroundColor: COLORS.inkBlack }}>
                    <motion.div animate={{ rotateY: isRotating ? 360 : 0 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
                      <div className="w-36 h-44 rounded-xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${COLORS.cinnabar}25, ${COLORS.inkBlack})`, border: `2px solid ${COLORS.gold}50` }}>
                        <span className="text-lg" style={{ color: COLORS.gold, fontFamily: 'Noto Serif SC, serif' }}>漆</span>
                      </div>
                    </motion.div>
                    <button onClick={() => setIsRotating(!isRotating)} className="absolute bottom-4 left-4 px-2 py-1 rounded text-xs cursor-pointer" style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: '#fff' }}>
                      {isRotating ? '暂停' : '旋转'}
                    </button>
                  </div>
                  {/* Info area */}
                  <div className="md:w-1/2 p-8">
                    <h3 className="text-xl font-bold mb-3" style={{ color: COLORS.riceWhite, fontFamily: 'Noto Serif SC, serif' }}>{selectedItem.title}</h3>
                    <div className="flex gap-2 mb-4 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full text-xs" style={{ backgroundColor: 'rgba(245,240,232,0.1)', color: 'rgba(245,240,232,0.7)' }}>{selectedItem.technique}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs" style={{ backgroundColor: `${COLORS.gold}15`, color: COLORS.gold }}>{selectedItem.dynasty}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs" style={{ backgroundColor: `${COLORS.riverBlue}15`, color: COLORS.riverBlueLight }}>{selectedItem.region}</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(245,240,232,0.65)', lineHeight: 1.8 }}>{selectedItem.description}</p>
                    <div className="flex gap-3">
                      <button onClick={goPrev} disabled={selectedIdx === 0} className="px-4 py-2 rounded-lg text-sm cursor-pointer disabled:opacity-30 transition-all" style={{ border: '1px solid rgba(245,240,232,0.15)', color: COLORS.riceWhite }}>
                        <ChevronLeft className="w-4 h-4 inline" /> 上一件
                      </button>
                      <button onClick={goNext} disabled={selectedIdx === GALLERY_ITEMS.length - 1} className="px-4 py-2 rounded-lg text-sm cursor-pointer disabled:opacity-30 transition-all" style={{ border: '1px solid rgba(245,240,232,0.15)', color: COLORS.riceWhite }}>
                        下一件 <ChevronRight className="w-4 h-4 inline" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// MODULE 5: Knowledge Quiz Challenge
// ═══════════════════════════════════════════════════════════════

type QuizScreen = 'start' | 'playing' | 'result'

function QuizModule() {
  const [screen, setScreen] = useState<QuizScreen>('start')
  const [currentQ, setCurrentQ] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(QUIZ_QUESTIONS.length).fill(null))
  const [score, setScore] = useState(0)
  const [categoryFilter, setCategoryFilter] = useState('全部')
  const [direction, setDirection] = useState(1)

  const filteredQuestions = categoryFilter === '全部' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter(q => q.category === categoryFilter || (categoryFilter === '成都漆艺' && q.category === '工艺技法'))
  const questions = filteredQuestions.length >= 5 ? filteredQuestions.slice(0, 10) : QUIZ_QUESTIONS.slice(0, 10)

  const startQuiz = () => {
    setScreen('playing')
    setCurrentQ(0)
    setSelectedAnswer(null)
    setSubmitted(false)
    setAnswers(new Array(questions.length).fill(null))
    setScore(0)
  }

  const submitAnswer = () => {
    if (selectedAnswer === null) return
    setSubmitted(true)
    const correct = selectedAnswer === questions[currentQ].correct
    if (correct) setScore(s => s + 1)
    setAnswers(prev => { const a = [...prev]; a[currentQ] = selectedAnswer; return a })
  }

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setDirection(1)
      setCurrentQ(currentQ + 1)
      setSelectedAnswer(null)
      setSubmitted(false)
    } else {
      setScreen('result')
      // Celebration
      if (score >= 7) {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: [COLORS.cinnabar, COLORS.gold, COLORS.riceWhite] })
      }
    }
  }

  const getRank = (s: number) => {
    if (s >= 9) return { title: '漆艺大师', icon: <Crown className="w-10 h-10" />, color: COLORS.gold }
    if (s >= 7) return { title: '漆艺达人', icon: <Star className="w-10 h-10" />, color: '#A0A0A0' }
    if (s >= 5) return { title: '漆艺学徒', icon: <Leaf className="w-10 h-10" />, color: COLORS.sageGreen }
    return { title: '漆艺新手', icon: <Sprout className="w-10 h-10" />, color: COLORS.riverBlue }
  }

  const rank = getRank(score)

  return (
    <div id="quiz" style={{ backgroundColor: COLORS.riceCream }}>
      <div className="mx-auto px-6 py-24" style={{ maxWidth: '800px' }}>
        <SectionTitle eyebrow="MODULE 05" title="知识问答" subtitle="挑战您的大漆文化知识" />

        <AnimatePresence mode="wait">
          {/* ── Start Screen ── */}
          {screen === 'start' && (
            <motion.div key="start" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="text-center">
              <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="inline-block mb-6">
                <HelpCircle className="w-24 h-24 mx-auto" style={{ color: COLORS.gold }} />
              </motion.div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: COLORS.inkBlack, fontFamily: 'Noto Serif SC, serif' }}>漆艺知识挑战</h3>
              <p className="mb-8" style={{ color: 'rgba(26,26,26,0.6)' }}>10道精选题目，涵盖大漆基础、流域历史、成都漆艺等主题</p>

              <div className="mb-8">
                <p className="text-xs font-medium mb-3" style={{ color: 'rgba(26,26,26,0.4)' }}>选择类别</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['全部', '大漆基础', '成都漆艺', '长江流域', '黄河流域'].map(c => (
                    <button key={c} onClick={() => setCategoryFilter(c)} className={cn("px-4 py-2 rounded-full text-sm transition-all cursor-pointer", categoryFilter === c ? "text-white" : "text-black/50 hover:text-black/70")} style={{ backgroundColor: categoryFilter === c ? COLORS.cinnabar : 'rgba(26,26,26,0.06)' }}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button onClick={startQuiz} className="px-10 py-4 rounded-xl text-base font-medium cursor-pointer transition-all" style={{ backgroundColor: COLORS.cinnabar, color: COLORS.riceWhite }} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Play className="w-5 h-5 inline mr-2" />开始挑战
              </motion.button>
            </motion.div>
          )}

          {/* ── Playing Screen ── */}
          {screen === 'playing' && questions[currentQ] && (
            <motion.div key={`q-${currentQ}`} custom={direction} variants={slideIn} initial="enter" animate="center" exit="exit">
              {/* Progress bar */}
              <div className="mb-8">
                <div className="flex justify-between text-xs mb-2" style={{ color: 'rgba(26,26,26,0.4)' }}>
                  <span>第 {currentQ + 1} / {questions.length} 题</span>
                  <span>{Math.round(((currentQ + 1) / questions.length) * 100)}%</span>
                </div>
                <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(26,26,26,0.06)' }}>
                  <motion.div className="h-full rounded-full" style={{ backgroundColor: COLORS.cinnabar }} initial={{ width: 0 }} animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} transition={{ duration: 0.4 }} />
                </div>
              </div>

              {/* Question */}
              <div className="mb-8">
                <span className="inline-block px-2 py-0.5 rounded text-xs mb-4" style={{ backgroundColor: `${COLORS.sageGreen}15`, color: COLORS.sageGreen }}>{questions[currentQ].category}</span>
                <h3 className="text-xl font-bold" style={{ color: COLORS.inkBlack, fontFamily: 'Noto Serif SC, serif', lineHeight: 1.5 }}>{questions[currentQ].question}</h3>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-8">
                {questions[currentQ].options.map((opt, i) => {
                  let borderColor = 'rgba(26,26,26,0.08)'
                  let bgColor = 'transparent'
                  if (submitted) {
                    if (i === questions[currentQ].correct) { borderColor = COLORS.sageGreen; bgColor = `${COLORS.sageGreen}10` }
                    else if (i === selectedAnswer) { borderColor = COLORS.cinnabar; bgColor = 'rgba(196,30,58,0.05)' }
                  } else if (i === selectedAnswer) {
                    borderColor = COLORS.cinnabar
                    bgColor = 'rgba(196,30,58,0.06)'
                  }

                  return (
                    <button key={i} onClick={() => !submitted && setSelectedAnswer(i)} disabled={submitted} className="w-full text-left px-5 py-4 rounded-xl text-base transition-all cursor-pointer disabled:cursor-default" style={{ border: `1.5px solid ${borderColor}`, backgroundColor: bgColor }}>
                      <div className="flex items-center gap-3">
                        <span className={cn("w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0", submitted && i === questions[currentQ].correct ? "text-white" : submitted && i === selectedAnswer ? "text-white" : selectedAnswer === i ? "text-white" : "text-black/30")} style={{ backgroundColor: submitted && i === questions[currentQ].correct ? COLORS.sageGreen : submitted && i === selectedAnswer ? COLORS.cinnabar : selectedAnswer === i ? COLORS.cinnabar : 'rgba(26,26,26,0.06)' }}>
                          {submitted && i === questions[currentQ].correct ? <Check className="w-4 h-4" /> : submitted && i === selectedAnswer && i !== questions[currentQ].correct ? <X className="w-4 h-4" /> : String.fromCharCode(65 + i)}
                        </span>
                        <span style={{ color: COLORS.inkBlack }}>{opt}</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Explanation after submit */}
              {submitted && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 rounded-xl" style={{ backgroundColor: `${COLORS.sageGreen}10`, border: `1px solid ${COLORS.sageGreen}30` }}>
                  <p className="text-sm" style={{ color: COLORS.sageGreen }}>💡 {questions[currentQ].explanation}</p>
                </motion.div>
              )}

              {/* Actions */}
              <div className="flex justify-between">
                {!submitted ? (
                  <button onClick={submitAnswer} disabled={selectedAnswer === null} className="ml-auto px-8 py-3 rounded-lg font-medium text-sm cursor-pointer disabled:opacity-40 transition-all" style={{ backgroundColor: COLORS.cinnabar, color: COLORS.riceWhite }}>
                    确认答案
                  </button>
                ) : (
                  <button onClick={nextQuestion} className="ml-auto px-8 py-3 rounded-lg font-medium text-sm cursor-pointer transition-all" style={{ backgroundColor: COLORS.cinnabar, color: COLORS.riceWhite }}>
                    {currentQ < questions.length - 1 ? '下一题 →' : '查看结果 →'}
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* ── Result Screen ── */}
          {screen === 'result' && (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }} className="mb-4" style={{ color: rank.color }}>
                {rank.icon}
              </motion.div>
              <motion.h3 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl font-bold mb-2" style={{ color: COLORS.inkBlack, fontFamily: 'Noto Serif SC, serif' }}>
                {rank.title}
              </motion.h3>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-8">
                <span className="text-6xl font-bold" style={{ color: COLORS.cinnabar, fontFamily: 'Playfair Display, serif' }}>{score}</span>
                <span className="text-2xl" style={{ color: 'rgba(26,26,26,0.3)' }}> / {questions.length}</span>
              </motion.div>

              {/* Review */}
              <div className="text-left mb-8 max-h-64 overflow-y-auto">
                <p className="text-xs font-medium mb-3" style={{ color: 'rgba(26,26,26,0.4)' }}>答题回顾</p>
                <div className="space-y-2">
                  {questions.map((q, i) => {
                    const correct = answers[i] === q.correct
                    return (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: correct ? `${COLORS.sageGreen}08` : 'rgba(196,30,58,0.04)', border: `1px solid ${correct ? `${COLORS.sageGreen}15` : 'rgba(196,30,58,0.08)'}` }}>
                        <span className={cn("w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5", correct ? "text-white" : "text-white")} style={{ backgroundColor: correct ? COLORS.sageGreen : COLORS.cinnabar }}>
                          {correct ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                        </span>
                        <div>
                          <p className="text-sm font-medium" style={{ color: COLORS.inkBlack }}>{q.question}</p>
                          {!correct && <p className="text-xs mt-1" style={{ color: COLORS.sageGreen }}>正确答案：{q.options[q.correct]}</p>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <button onClick={startQuiz} className="px-8 py-3 rounded-lg font-medium text-sm cursor-pointer transition-all" style={{ backgroundColor: COLORS.cinnabar, color: COLORS.riceWhite }}>
                  <RefreshCw className="w-4 h-4 inline mr-1.5" />再挑战一次
                </button>
                <button onClick={() => setScreen('start')} className="px-8 py-3 rounded-lg font-medium text-sm cursor-pointer transition-all" style={{ border: '1.5px solid rgba(26,26,26,0.15)' }}>
                  返回首页
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}


// ═══════════════════════════════════════════════════════════════
// MAIN PAGE: Interactive Experience
// ═══════════════════════════════════════════════════════════════

const MODULE_NAV = [
  { id: 'river-tracing', icon: <Waves className="w-6 h-6" />, label: '江河溯源', color: COLORS.cinnabar, description: '双线互动叙事' },
  { id: 'virtual-workshop', icon: <Hammer className="w-6 h-6" />, label: '虚拟工坊', color: COLORS.riverBlue, description: '模拟工艺体验' },
  { id: 'pattern-design', icon: <Palette className="w-6 h-6" />, label: '纹样设计', color: COLORS.loessGold, description: '互动图案创作' },
  { id: 'digital-gallery', icon: <Box className="w-6 h-6" />, label: '360°展厅', color: COLORS.sageGreen, description: '数字展厅浏览' },
  { id: 'quiz', icon: <HelpCircle className="w-6 h-6" />, label: '知识问答', color: COLORS.gold, description: '漆艺知识挑战' },
]

export default function Interactive() {
  const [activeModule, setActiveModule] = useState(0)

  // Track which module is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = MODULE_NAV.findIndex(m => m.id === entry.target.id)
            if (idx >= 0) setActiveModule(idx)
          }
        })
      },
      { threshold: 0.15, rootMargin: '-80px 0px' }
    )

    MODULE_NAV.forEach(m => {
      const el = document.getElementById(m.id)
      if (el) observer.observe(el)
    })

    // Hero observer
    const heroEl = document.getElementById('interactive-hero')
    if (heroEl) {
      observer.observe(heroEl)
    }

    return () => observer.disconnect()
  }, [])

  const scrollToModule = (id: string) => {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const quickStartRiver = (river: 'yangtze' | 'yellow') => {
    scrollToModule('river-tracing')
    // Small delay to let scroll happen, then trigger river selection
    setTimeout(() => {
      const riverEvent = new CustomEvent('quickSelectRiver', { detail: river })
      window.dispatchEvent(riverEvent)
    }, 600)
  }

  return (
    <div style={{ backgroundColor: COLORS.riceWhite }}>
      {/* ── Section 2: Hero ── */}
      <section id="interactive-hero" className="relative flex items-center justify-center overflow-hidden" style={{ minHeight: '50vh', backgroundColor: COLORS.inkBlack }}>
        <ParticleField />
        <div className="relative z-10 text-center px-6 py-20">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xs tracking-[0.12em] mb-4" style={{ color: COLORS.sageGreen }}>
            场景互动
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }} className="font-bold mb-4" style={{ fontSize: 'clamp(48px, 6vw, 96px)', lineHeight: 1.1, letterSpacing: '0.08em', color: COLORS.riceWhite, fontFamily: 'Noto Serif SC, serif' }}>
            沉浸体验 · 双线溯源
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mb-8" style={{ fontSize: 'clamp(18px, 2vw, 28px)', lineHeight: 1.6, letterSpacing: '0.12em', color: 'rgba(245,240,232,0.7)' }}>
            选择一条河流，开启你的大漆文化漂流之旅
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }} className="flex flex-wrap gap-4 justify-center mb-6">
            <button onClick={() => quickStartRiver('yangtze')} className="flex items-center gap-2 px-7 py-3.5 rounded-lg font-medium cursor-pointer transition-all hover:scale-[1.02]" style={{ backgroundColor: COLORS.riverBlue, color: COLORS.riceWhite, fontSize: '15px' }}>
              <Waves className="w-5 h-5" /> 长江之旅
            </button>
            <button onClick={() => quickStartRiver('yellow')} className="flex items-center gap-2 px-7 py-3.5 rounded-lg font-medium cursor-pointer transition-all hover:scale-[1.02]" style={{ backgroundColor: COLORS.loessGold, color: COLORS.inkBlack, fontSize: '15px' }}>
              <Navigation className="w-5 h-5" /> 黄河之旅
            </button>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-xs" style={{ color: 'rgba(245,240,232,0.4)' }}>
            或向下浏览全部互动体验 ↓
          </motion.p>
        </div>
      </section>

      {/* ── Section 3: Module Navigation Bar ── */}
      <div className="sticky top-0 z-40" style={{ backgroundColor: 'rgba(245, 240, 232, 0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(26,26,26,0.06)' }}>
        <div className="mx-auto px-4 py-3" style={{ maxWidth: '1400px' }}>
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
            {MODULE_NAV.map((mod, i) => (
              <button key={mod.id} onClick={() => scrollToModule(mod.id)} className={cn("flex items-center gap-2.5 px-4 py-2.5 rounded-xl border-[1.5px] transition-all cursor-pointer shrink-0", activeModule === i ? "border-opacity-100" : "border-transparent hover:border-opacity-50")} style={{ borderColor: activeModule === i ? mod.color : 'rgba(26,26,26,0.06)', backgroundColor: activeModule === i ? `${mod.color}08` : 'transparent', minWidth: '140px' }}>
                <span style={{ color: mod.color }}>{mod.icon}</span>
                <div className="text-left">
                  <p className="text-xs font-medium" style={{ color: activeModule === i ? mod.color : COLORS.inkBlack }}>{mod.label}</p>
                  <p className="text-[10px]" style={{ color: 'rgba(26,26,26,0.35)' }}>{mod.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Section 4: River Tracing Module ── */}
      <RiverTracingModule />

      {/* ── Section 5: Virtual Workshop ── */}
      <VirtualWorkshopModule />

      {/* ── Section 6: Pattern Designer ── */}
      <PatternDesignerModule />

      {/* ── Section 7: 360 Gallery ── */}
      <Gallery360Module />

      {/* ── Section 8: Knowledge Quiz ── */}
      <QuizModule />
    </div>
  )
}
