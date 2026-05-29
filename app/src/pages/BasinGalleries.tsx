import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Waves,
  Mountain,
  MapPin,
  ChevronRight
} from 'lucide-react'

const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number]

/* ───────────── data ───────────── */

const yangtzeSites = [
  {
    name: '成都 · 中国漆艺之都',
    city: '成都',
    province: '四川',
    dynasty: '商周至今',
    description:
      '成都漆艺，又称"卤漆"，中国四大漆器之一。发轫于商周，兴盛于汉唐，以精美华丽、富贵典雅、光泽细润、图彩绚丽著称。2006年列入第一批国家级非遗。',
    highlight: '网站主角——全站35%内容聚焦成都漆艺',
    works: '雕银丝光凤纹宝盝盒 / 雕花填彩漆盘 / 雕漆隐花云气纹漆钫',
    masters: '宋西平、尹利萍（国家级传承人）',
    image: '/entry-card-chengdu.jpg',
    featured: true,
  },
  {
    name: '重庆',
    city: '重庆',
    province: '重庆',
    dynasty: '战国至今',
    description:
      '重庆漆器与成都漆艺同源，巴蜀地区自古盛产漆和朱砂，为漆器制作提供得天独厚的条件。',
    highlight: '巴蜀漆艺同源共流',
    works: '',
    masters: '',
    image: '',
    featured: false,
  },
  {
    name: '荆州 · 楚式漆器',
    city: '荆州',
    province: '湖北',
    dynasty: '战国',
    description:
      '曾侯乙墓出土2000多件漆器，虎座鸟架鼓成为楚地标志。楚式漆器瑰丽奇巧，代表了长江流域漆艺的巅峰水准。',
    highlight: '虎座鸟架鼓——楚文化的标志',
    works: '虎座鸟架鼓、猪形酒具盒',
    masters: '邹传志（楚式漆器髹饰技艺非遗传承人）',
    image: '/虎座鸟架鼓.jpg',
    featured: false,
  },
  {
    name: '武汉',
    city: '武汉',
    province: '湖北',
    dynasty: '战国至今',
    description:
      '武汉地处长江中游，承接着上游巴蜀与下游吴越的漆艺传统，是重要的漆器流通与创作节点。',
    highlight: '',
    works: '',
    masters: '',
    image: '',
    featured: false,
  },
  {
    name: '扬州 · 广陵漆器',
    city: '扬州',
    province: '江苏',
    dynasty: '汉代至今',
    description:
      '汉代漆器出土重镇，汉承楚制，两地木漆器形制、纹饰十分相似。扬州漆器历史悠久，与成都漆器并列中国四大漆器。',
    highlight: '中国四大漆器之一',
    works: '点螺漆器、刻漆屏风',
    masters: '',
    image: '/chengdu-works-waterfall-02.jpg',
    featured: false,
  },
  {
    name: '黄山 · 徽州漆器',
    city: '黄山',
    province: '安徽',
    dynasty: '宋至明清',
    description:
      '徽州漆器髹饰技艺列入国家级非遗，以犀皮漆闻名。甘而可成功复原菠萝漆技艺。',
    highlight: '犀皮漆与菠萝漆的故乡',
    works: '',
    masters: '',
    image: '',
    featured: false,
  },
  {
    name: '杭州 · 大漆曙光',
    city: '杭州',
    province: '浙江',
    dynasty: '新石器时代',
    description:
      '跨湖桥漆弓（约8200年前）与河姆渡朱漆木碗、良渚嵌玉漆器——这里是中华漆器文明的发源地。',
    highlight: '中国漆器文明的发端',
    works: '跨湖桥漆弓、良渚嵌玉漆器',
    masters: '',
    image: '/跨湖桥漆弓.jpg',
    featured: false,
  },
  {
    name: '福州 · 脱胎漆器',
    city: '福州',
    province: '福建',
    dynasty: '清至今',
    description:
      '福州脱胎漆器，中国四大漆器之一。郭沫若赞"天下谅无双，人间疑独绝"。其"脱胎"技法以轻巧坚韧、色泽瑰丽著称。',
    highlight: '"天下谅无双，人间疑独绝"——郭沫若',
    works: '脱胎漆瓶、脱胎漆盘',
    masters: '',
    image: '/福州脱胎漆器.jpg',
    featured: false,
  },
]

const yellowRiverSites = [
  {
    name: '天水 · 雕填漆器',
    city: '天水',
    province: '甘肃',
    dynasty: '周秦至近现代',
    description:
      '天水雕填漆器，黄河流域漆艺重镇。关中—天水区域是中华文明的重要源头地区之一，周秦汉唐留下丰富的漆文化遗存。',
    highlight: '黄河上游漆艺重镇',
    works: '',
    masters: '',
    image: '/天水雕填漆器.jpg',
    featured: false,
  },
  {
    name: '西安 · 关中漆脉',
    city: '西安',
    province: '陕西',
    dynasty: '周秦汉唐',
    description:
      '关中、宝鸡、天水一线有悠久的漆器生产历史。周秦汉唐在这里留下了漆文化的丰富遗存。唐代金银平脱工艺在此成熟。',
    highlight: '唐金银平脱工艺发源地',
    works: '唐代金银平脱铜镜',
    masters: '',
    image: '',
    featured: false,
  },
  {
    name: '平遥 · 推光漆器',
    city: '平遥',
    province: '山西',
    dynasty: '唐至今 · 4200年',
    description:
      '中国四大漆器之一，以手掌推光和描金彩绘技艺著称。距今4200年历史，2006年列入首批国家级非遗。山西被尊称为"漆文化的故乡"。',
    highlight: '中国四大漆器之一 · 4200年历史',
    works: '推光漆柜、描金漆箱',
    masters: '',
    image: '/平遥推光漆器.jpg',
    featured: true,
  },
  {
    name: '新绛 · 剔犀',
    city: '新绛',
    province: '山西',
    dynasty: '唐至今',
    description:
      '绛州剔犀，国家级非遗，唯一保护单位为黄河云雕工艺厂。层层漆色交替堆叠后雕刻，断面呈现云纹图案。',
    highlight: '黄河云雕——剔犀绝技',
    works: '剔犀云纹漆器',
    masters: '何俊明（唯一国家级传承人）',
    image: '',
    featured: false,
  },
  {
    name: '沁阳 · 野王紵器',
    city: '沁阳',
    province: '河南',
    dynasty: '汉至今',
    description:
      '野王紵器制作技艺，汉代夹纻胎工艺的珍贵传承。夹纻胎技术以麻布层层裱糊成型，轻盈而坚固。',
    highlight: '汉代夹纻胎工艺的传承',
    works: '',
    masters: '',
    image: '',
    featured: false,
  },
  {
    name: '北京 · 雕漆',
    city: '北京',
    province: '北京',
    dynasty: '元明清',
    description:
      '北京雕漆（剔红），皇家气派，国家级非遗。以层层堆漆后深雕见长，色泽纯正，构图严谨。',
    highlight: '皇家气派的剔红绝技',
    works: '元代剔红圆盒',
    masters: '',
    image: '',
    featured: false,
  },
]

const allSites = [
  { city: '成都', province: '四川', type: '非遗基地', river: '长江' },
  { city: '重庆', province: '重庆', type: '非遗基地', river: '长江' },
  { city: '荆州', province: '湖北', type: '非遗基地', river: '长江' },
  { city: '武汉', province: '湖北', type: '文创空间', river: '长江' },
  { city: '扬州', province: '江苏', type: '非遗基地', river: '长江' },
  { city: '福州', province: '福建', type: '非遗基地', river: '长江' },
  { city: '杭州', province: '浙江', type: '生态体验', river: '长江' },
  { city: '黄山', province: '安徽', type: '非遗基地', river: '长江' },
  { city: '天水', province: '甘肃', type: '非遗基地', river: '黄河' },
  { city: '西安', province: '陕西', type: '高校工坊', river: '黄河' },
  { city: '平遥', province: '山西', type: '生态体验', river: '黄河' },
  { city: '新绛', province: '山西', type: '非遗基地', river: '黄河' },
  { city: '沁阳', province: '河南', type: '非遗基地', river: '黄河' },
  { city: '北京', province: '北京', type: '文创空间', river: '黄河' },
  { city: '上海', province: '上海', type: '文创空间', river: '其他' },
  { city: '贵阳', province: '贵州', type: '非遗基地', river: '其他' },
  { city: '宜春', province: '江西', type: '高校工坊', river: '其他' },
  { city: '苏州', province: '江苏', type: '文创空间', river: '长江' },
  { city: '南京', province: '江苏', type: '高校工坊', river: '长江' },
  { city: '南昌', province: '江西', type: '非遗基地', river: '长江' },
  { city: '长沙', province: '湖南', type: '文创空间', river: '长江' },
  { city: '昆明', province: '云南', type: '生态体验', river: '其他' },
  { city: '洛阳', province: '河南', type: '高校工坊', river: '黄河' },
  { city: '兰州', province: '甘肃', type: '文创空间', river: '黄河' },
  { city: '太原', province: '山西', type: '文创空间', river: '黄河' },
  { city: '大同', province: '山西', type: '生态体验', river: '黄河' },
  { city: '温州', province: '浙江', type: '非遗基地', river: '其他' },
  { city: '宁波', province: '浙江', type: '高校工坊', river: '其他' },
  { city: '厦门', province: '福建', type: '文创空间', river: '其他' },
]

/* ───────────── components ───────────── */

function SectionReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: easeOutExpo }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SiteCard({
  site,
  index,
  accentColor,
}: {
  site: (typeof yangtzeSites)[0]
  index: number
  accentColor: 'river-blue' | 'loess-gold'
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const isOdd = index % 2 === 0

  const borderColor =
    accentColor === 'river-blue'
      ? site.featured
        ? 'border-l-[#C41E3A]'
        : 'border-l-[#2C5F7C]'
      : site.featured
        ? 'border-l-[#C41E3A]'
        : 'border-l-[#C4A35A]'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isOdd ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, ease: easeOutExpo }}
      className={`border-l-4 ${borderColor} py-12 md:py-16`}
      style={{
        background:
          index % 2 === 0 ? 'transparent' : 'rgba(250, 247, 240, 0.6)',
      }}
    >
      <div
        className={`mx-auto flex max-w-[1400px] flex-col gap-8 px-6 md:px-12 lg:flex-row ${isOdd ? '' : 'lg:flex-row-reverse'} ${index % 2 === 0 ? '' : 'bg-[#FAF7F0]/60'}`}
        style={{ paddingLeft: 'clamp(24px, 5vw, 80px)', paddingRight: 'clamp(24px, 5vw, 80px)' }}
      >
        {/* Image */}
        <div className="relative flex-shrink-0 overflow-hidden rounded-[20px] shadow-md lg:w-[40%]">
          {site.image ? (
            <img
              src={site.image}
              alt={site.name}
              className="h-64 w-full object-cover transition-transform duration-500 hover:scale-[1.04] md:h-80 lg:h-full lg:min-h-[320px]"
            />
          ) : (
            <div className="flex h-64 w-full items-center justify-center bg-gradient-to-br from-[#2C5F7C]/10 to-[#C4A35A]/10 md:h-80 lg:h-full lg:min-h-[320px]">
              <span className="font-serif text-6xl font-bold text-[#1A1A1A]/10">
                {site.city[0]}
              </span>
            </div>
          )}
          <div className="absolute bottom-3 left-3 rounded-full bg-[#F5F0E8]/90 px-3 py-1 text-xs font-medium text-[#1A1A1A]">
            {site.city} · {site.province}
          </div>
          {site.featured && (
            <div className="absolute right-3 top-3 rounded-full bg-[#C41E3A] px-3 py-1 text-xs font-medium text-[#F5F0E8]">
              {site.name.includes('成都') ? '主角城市' : '⭐ 重点'}
            </div>
          )}
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center lg:w-[60%]">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#1A1A1A] md:text-3xl">
              {site.name}
            </h3>
          </div>
          <span className="mb-4 inline-block w-fit rounded-full bg-[#7A8B6E]/10 px-3 py-1 text-xs font-medium text-[#7A8B6E]">
            {site.dynasty}
          </span>
          <p className="mb-4 text-base leading-relaxed text-[#1A1A1A]/75">
            {site.description}
          </p>
          {site.highlight && (
            <p
              className={`mb-4 text-lg italic ${accentColor === 'river-blue' ? 'text-[#2C5F7C]' : 'text-[#C4A35A]'}`}
            >
              {site.highlight}
            </p>
          )}
          {site.works && (
            <p className="mb-2 text-sm text-[#1A1A1A]/60">
              <span className="font-medium">代表作品：</span>
              {site.works}
            </p>
          )}
          {site.masters && (
            <p className="mb-4 text-sm text-[#1A1A1A]/60">
              <span className="font-medium">代表人物：</span>
              {site.masters}
            </p>
          )}
          <a
            href="#"
            className={`inline-flex items-center gap-1 text-sm font-medium transition-colors hover:underline ${accentColor === 'river-blue' ? 'text-[#2C5F7C]' : 'text-[#C4A35A]'}`}
          >
            探索详情 <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

/* ───────────── China Map (abstract SVG) ───────────── */

function ChinaMap({
  filter,
}: {
  filter: '全部' | '长江流域' | '黄河流域' | '其他'
}) {
  const mapRef = useRef(null)
  const isInView = useInView(mapRef, { once: true, margin: '-100px' })

  const pinColor = (river: string) => {
    if (river === '长江') return '#2C5F7C'
    if (river === '黄河') return '#C4A35A'
    return '#7A8B6E'
  }

  const filteredSites =
    filter === '全部' ? allSites : allSites.filter((s) => s.river === filter)

  // Simplified province positions (approximate % coordinates on the map)
  const sitePositions: Record<string, [number, number]> = {
    成都: [42, 58], 重庆: [47, 60], 荆州: [55, 57], 武汉: [58, 53],
    扬州: [68, 46], 福州: [72, 68], 杭州: [70, 60], 黄山: [67, 58],
    天水: [45, 48], 西安: [52, 48], 平遥: [55, 42], 新绛: [53, 44],
    沁阳: [56, 46], 北京: [62, 35], 上海: [72, 55], 贵阳: [46, 68],
    宜春: [63, 64], 苏州: [71, 52], 南京: [69, 54], 南昌: [64, 62],
    长沙: [58, 64], 昆明: [38, 72], 洛阳: [56, 48], 兰州: [40, 45],
    太原: [54, 40], 大同: [56, 36], 温州: [71, 62], 宁波: [73, 58],
    厦门: [70, 72],
  }

  return (
    <motion.div
      ref={mapRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.8, ease: easeOutExpo }}
      className="relative mx-auto aspect-[4/3] w-full max-w-[1200px] overflow-hidden rounded-[20px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] shadow-sm md:aspect-[1200/800]"
    >
      <svg viewBox="0 0 100 80" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {/* Simplified China outline - provinces as subtle regions */}
        <defs>
          <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2C5F7C" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#C4A35A" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Abstract China silhouette using simplified paths */}
        <path
          d="M20,35 L25,25 L35,20 L45,18 L55,15 L65,18 L75,22 L82,30 L85,40 L82,50 L78,58 L72,65 L65,70 L55,72 L45,70 L35,65 L28,58 L22,50 Z"
          fill="url(#riverGrad)"
          stroke="rgba(26,26,26,0.1)"
          strokeWidth="0.3"
        />

        {/* Yangtze River line (approximate) */}
        <path
          d="M38,72 Q42,65 45,58 Q48,50 52,45 Q55,40 58,35 Q62,30 68,28 Q72,26 78,24"
          fill="none"
          stroke="#2C5F7C"
          strokeWidth="0.6"
          strokeDasharray="2,1"
          opacity="0.5"
        />

        {/* Yellow River line (approximate) */}
        <path
          d="M40,45 Q42,42 45,40 Q48,38 52,36 Q55,34 58,32 Q60,30 62,28"
          fill="none"
          stroke="#C4A35A"
          strokeWidth="0.6"
          strokeDasharray="2,1"
          opacity="0.5"
        />

        {/* Site pins */}
        {filteredSites.map((site, i) => {
          const pos = sitePositions[site.city]
          if (!pos) return null
          const [x, y] = pos
          const color = pinColor(site.river)
          const isChengdu = site.city === '成都'

          return (
            <motion.g
              key={site.city}
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{
                delay: i * 0.04,
                type: 'spring',
                stiffness: 200,
                damping: 15,
              }}
            >
              <circle cx={x} cy={y} r={isChengdu ? 1.8 : 1.2} fill={color} opacity="0.9" />
              {isChengdu && (
                <>
                  <circle cx={x} cy={y} r={2.5} fill="none" stroke="#C41E3A" strokeWidth="0.3" opacity="0.5">
                    <animate attributeName="r" values="2;3.5;2" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <text x={x} y={y - 3} textAnchor="middle" fill="#C41E3A" fontSize="2" fontWeight="bold">
                    成都
                  </text>
                </>
              )}
              <title>
                {site.city} · {site.province} ({site.type})
              </title>
            </motion.g>
          )
        })}

        {/* Legend */}
        <g transform="translate(5, 70)">
          <circle cx="2" cy="0" r="1.2" fill="#2C5F7C" />
          <text x="5" y="1" fontSize="2" fill="#1A1A1A">长江流域</text>
          <circle cx="22" cy="0" r="1.2" fill="#C4A35A" />
          <text x="25" y="1" fontSize="2" fill="#1A1A1A">黄河流域</text>
          <circle cx="42" cy="0" r="1.2" fill="#7A8B6E" />
          <text x="45" y="1" fontSize="2" fill="#1A1A1A">其他</text>
          <circle cx="58" cy="0" r="1.8" fill="#C41E3A" />
          <text x="62" y="1" fontSize="2" fill="#1A1A1A">主角城市</text>
        </g>
      </svg>
    </motion.div>
  )
}

/* ───────────── Main Page ───────────── */

const tabs = [
  { id: 'yangtze', label: '长江漆廊', color: '#2C5F7C', icon: Waves },
  { id: 'yellow', label: '黄河漆廊', color: '#C4A35A', icon: Mountain },
  { id: 'map', label: '全国漆艺地图', color: '#1A1A1A', icon: MapPin },
]

export default function BasinGalleries() {
  const [activeTab, setActiveTab] = useState<'yangtze' | 'yellow' | 'map'>('yangtze')
  const [mapFilter, setMapFilter] = useState<'全部' | '长江流域' | '黄河流域' | '其他'>('全部')

  return (
    <div className="min-h-[100dvh] bg-[#F5F5F0]">
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-[45vh] flex-col items-center justify-center bg-[#FAF7F0] px-6 text-center">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'url(/noise-texture.png)' }}
        />
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="mb-3 text-xs font-medium tracking-[0.12em] text-[#7A8B6E]"
        >
          流域漆苑
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
          className="mb-4 font-serif text-[clamp(48px,6vw,96px)] font-bold leading-[1.1] tracking-[0.08em] text-[#1A1A1A]"
        >
          沿河识器
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: easeOutExpo }}
          className="mb-6 max-w-[600px] text-[clamp(14px,2vw,18px)] leading-[1.6] tracking-[0.12em] text-[rgba(26,26,26,0.6)]"
        >
          沿长江与黄河两大流域，探访29处代表性漆艺体验点，感受每座城市独特的漆文化基因
        </motion.p>

        {/* Decorative lines */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: easeOutExpo }}
          className="mb-8 flex items-center gap-2"
        >
          <div className="h-[2px] w-[60px] bg-[#2C5F7C]" />
          <div className="h-[2px] w-[60px] bg-[#C4A35A]" />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: easeOutExpo }}
          className="flex items-center gap-6 text-center md:gap-10"
        >
          {[
            { num: '29+', label: '体验点' },
            { num: '2', label: '大河' },
            { num: '10+', label: '城市' },
          ].map((s, i) => (
            <div key={s.label} className="flex items-center gap-4 md:gap-6">
              <div>
                <span className="block font-serif text-3xl font-bold text-[#C9A96E] md:text-4xl">
                  {s.num}
                </span>
                <span className="text-xs tracking-wider text-[rgba(26,26,26,0.5)]">
                  {s.label}
                </span>
              </div>
              {i < 2 && (
                <span className="text-xl text-[rgba(26,26,26,0.2)]">·</span>
              )}
            </div>
          ))}
        </motion.div>
      </section>

      {/* ============ STICKY TABS ============ */}
      <div className="sticky top-0 z-40 border-b border-[rgba(26,26,26,0.08)] bg-[rgba(245,240,232,0.95)] backdrop-blur-[12px]">
        <div className="mx-auto flex h-[52px] max-w-[1400px] items-center justify-center gap-2 px-4 md:gap-8">
          {tabs.map((t) => {
            const Icon = t.icon
            const isActive = activeTab === t.id
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className="relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors md:gap-2 md:px-4 md:text-base"
                style={{ color: isActive ? t.color : 'rgba(26,26,26,0.5)' }}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="basin-tab"
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: t.color }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* ============ TAB CONTENT ============ */}
      <AnimatePresence mode="wait">
        {/* ─── Yangtze ─── */}
        {activeTab === 'yangtze' && (
          <motion.div
            key="yangtze"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
          >
            {/* Section header */}
            <section className="bg-[#F5F5F0] px-6 pb-8 pt-16 text-center md:pt-24">
              <SectionReveal>
                <h2 className="mb-4 font-serif text-[clamp(32px,4vw,56px)] font-semibold leading-[1.2] tracking-[0.06em] text-[#2C5F7C]">
                  长江漆廊
                </h2>
                <p className="mx-auto max-w-[640px] text-lg leading-[1.8] text-[rgba(26,26,26,0.7)]">
                  从青藏高原到东海之滨，长江流域书写着中国漆器最完整的演变史诗
                </p>
              </SectionReveal>
            </section>

            {/* Site cards */}
            <section className="bg-[#F5F5F0]">
              {yangtzeSites.map((site, i) => (
                <SiteCard key={site.city} site={site} index={i} accentColor="river-blue" />
              ))}
            </section>
          </motion.div>
        )}

        {/* ─── Yellow River ─── */}
        {activeTab === 'yellow' && (
          <motion.div
            key="yellow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
          >
            <section className="bg-[#F5F5F0] px-6 pb-8 pt-16 text-center md:pt-24">
              <SectionReveal>
                <h2 className="mb-4 font-serif text-[clamp(32px,4vw,56px)] font-semibold leading-[1.2] tracking-[0.06em] text-[#C4A35A]">
                  黄河漆廊
                </h2>
                <p className="mx-auto max-w-[640px] text-lg leading-[1.8] text-[rgba(26,26,26,0.7)]">
                  从黄土高原到渤海之滨，黄河流域承载着中原漆艺的厚重传统
                </p>
              </SectionReveal>
            </section>

            <section className="bg-[#F5F5F0]">
              {yellowRiverSites.map((site, i) => (
                <SiteCard key={site.city} site={site} index={i} accentColor="loess-gold" />
              ))}
            </section>
          </motion.div>
        )}

        {/* ─── National Map ─── */}
        {activeTab === 'map' && (
          <motion.div
            key="map"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
          >
            <section className="bg-[#FAF7F0] px-6 pb-8 pt-16 text-center md:pt-24">
              <SectionReveal>
                <h2 className="mb-4 font-serif text-[clamp(32px,4vw,56px)] font-semibold leading-[1.2] tracking-[0.06em] text-[#1A1A1A]">
                  全国漆艺地图
                </h2>
                <p className="mx-auto max-w-[640px] text-lg leading-[1.8] text-[rgba(26,26,26,0.7)]">
                  按省区划展示中国漆艺分布，首批收录29个代表性体验点
                </p>
              </SectionReveal>
            </section>

            {/* Map */}
            <section
              className="bg-[#FAF7F0] px-6 pb-12"
              style={{ paddingLeft: 'clamp(24px, 5vw, 80px)', paddingRight: 'clamp(24px, 5vw, 80px)' }}
            >
              <ChinaMap filter={mapFilter} />
            </section>

            {/* Filter + Site list */}
            <section
              className="bg-[#FAF7F0] px-6 pb-20"
              style={{ paddingLeft: 'clamp(24px, 5vw, 80px)', paddingRight: 'clamp(24px, 5vw, 80px)' }}
            >
              {/* Filter chips */}
              <div className="mb-8 flex flex-wrap justify-center gap-3">
                {(['全部', '长江流域', '黄河流域', '其他'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setMapFilter(f)}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                      mapFilter === f
                        ? 'bg-[#1A1A1A] text-[#F5F0E8]'
                        : 'bg-[rgba(26,26,26,0.06)] text-[#1A1A1A] hover:bg-[rgba(196,30,58,0.1)] hover:text-[#C41E3A]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              {/* Site grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(mapFilter === '全部'
                  ? allSites
                  : allSites.filter((s) => s.river === mapFilter)
                ).map((site, i) => {
                  const typeColor =
                    site.type === '非遗基地'
                      ? 'bg-[#C41E3A]/10 text-[#C41E3A]'
                      : site.type === '生态体验'
                        ? 'bg-[#7A8B6E]/10 text-[#7A8B6E]'
                        : site.type === '高校工坊'
                          ? 'bg-[#2C5F7C]/10 text-[#2C5F7C]'
                          : 'bg-[#C4A35A]/10 text-[#C4A35A]'
                  const riverColor =
                    site.river === '长江'
                      ? 'text-[#2C5F7C]'
                      : site.river === '黄河'
                        ? 'text-[#C4A35A]'
                        : 'text-[#7A8B6E]'

                  return (
                    <motion.div
                      key={site.city}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.6, delay: i * 0.06, ease: easeOutExpo }}
                      className="rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] p-5 shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <h4 className="font-serif text-lg font-semibold text-[#1A1A1A]">
                          {site.city}
                        </h4>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeColor}`}>
                          {site.type}
                        </span>
                      </div>
                      <p className="mb-1 text-xs text-[#7A8B6E]">{site.province}</p>
                      <p className={`text-xs font-medium ${riverColor}`}>{site.river}流域</p>
                    </motion.div>
                  )
                })}
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ Four Major Types CTA ============ */}
      <section className="bg-[#F5F5F0] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <SectionReveal>
            <div className="mb-10 text-center">
              <h3 className="mb-3 font-serif text-2xl font-semibold text-[#1A1A1A] md:text-3xl">
                中国四大漆器
              </h3>
              <div className="mx-auto h-[2px] w-12 bg-[#C9A96E]" />
            </div>
          </SectionReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: '福州脱胎漆器', desc: '轻巧坚韧，色泽瑰丽', color: '#2C5F7C', img: '/福州脱胎漆器.jpg' },
              { name: '扬州漆器', desc: '点螺刻漆，历史悠久', color: '#C4A35A', img: '/chengdu-works-waterfall-02.jpg' },
              { name: '平遥推光漆器', desc: '手掌推光，描金彩绘', color: '#C41E3A', img: '/平遥推光漆器.jpg' },
              { name: '成都漆器', desc: '三雕一刻，精美华丽', color: '#7A8B6E', img: '/entry-card-chengdu.jpg' },
            ].map((item, i) => (
              <SectionReveal key={item.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group overflow-hidden rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-300 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="mb-1 font-serif text-lg font-semibold text-[#1A1A1A]">
                      {item.name}
                    </h4>
                    <p className="text-sm text-[rgba(26,26,26,0.6)]">{item.desc}</p>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
