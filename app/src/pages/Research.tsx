import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  BookOpen,
  Mic,
  Landmark,
  Scale,
  Search,
  Play,
  Calendar,
  User,
  ChevronRight,
  ScrollText,
  Shovel,
  BookMarked,
  CheckCircle2,
  FileText,
  Video,
} from 'lucide-react'

const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number]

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

function SectionTitleBlock({
  eyebrow,
  title,
  subtitle,
  dark = false,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  dark?: boolean
}) {
  return (
    <div className="mb-10 text-center md:mb-14">
      <span className="mb-3 block text-xs font-medium tracking-[0.12em] text-[#7A8B6E]">
        {eyebrow}
      </span>
      <h2
        className={`mb-4 font-serif text-[clamp(32px,4vw,56px)] font-semibold leading-[1.2] tracking-[0.06em] ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}
      >
        {title}
      </h2>
      <div className="mx-auto mb-4 h-[2px] w-12 bg-[#C9A96E]" />
      {subtitle && (
        <p
          className={`mx-auto max-w-[640px] text-lg leading-[1.8] ${dark ? 'text-[rgba(245,240,232,0.7)]' : 'text-[rgba(26,26,26,0.7)]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

/* ───────────── data ───────────── */

const lectures = [
  {
    title: '长江流域漆艺考古新发现',
    speaker: '张教授 · 湖北省考古研究所',
    date: '2025.07.15',
    type: '讲座',
    desc: '本次讲座将介绍近年来长江流域漆器考古的重要新发现，包括跨湖桥、良渚、楚墓等遗址的最新研究成果。',
  },
  {
    title: '黄河流域漆文化的故乡',
    speaker: '李研究员 · 山西博物院',
    date: '2025.06.20',
    type: '回放',
    desc: '从山西4200年漆文化历史出发，探讨黄河流域漆艺的深厚传统与独特价值。',
  },
  {
    title: '成都漆艺的传承与创新',
    speaker: '宋西平 · 国家级非遗传承人',
    date: '2025.05.10',
    type: '回放',
    desc: '从传承人的视角，讲述成都漆艺"三雕一刻"绝技的传承故事与当代创新实践。',
  },
  {
    title: '《髹饰录》研究方法导论',
    speaker: '王教授 · 中央美术学院',
    date: '2025.04.18',
    type: '回放',
    desc: '系统介绍如何利用《髹饰录》开展漆艺研究，包括文本解读与实物对照方法。',
  },
  {
    title: '跨湖桥漆弓的世界意义',
    speaker: '陈研究员 · 浙江省考古所',
    date: '2025.03.25',
    type: '回放',
    desc: '跨湖桥漆弓的发现将人类使用漆器的历史推至8000多年前，本讲座探讨其世界性学术意义。',
  },
]

const chengduResearchAreas = [
  {
    num: '01',
    color: '#C41E3A',
    title: '成都漆艺考古发现',
    description:
      '从三星堆到金沙，从商业街船棺到汉代漆器，成都地区漆器考古发现的系统梳理与研究。',
    documents: [
      '成都商业街船棺墓漆器研究报告',
      '金沙遗址漆器残片分析报告',
      '三星堆漆器研究综述',
    ],
    icon: Shovel,
  },
  {
    num: '02',
    color: '#2C5F7C',
    title: '三雕一刻工艺研究',
    description:
      '对成都漆艺"三雕一刻"四大绝技的工艺学分析，包括材料学、工具学、技法演变等方面的深入研究。',
    documents: [
      '雕银丝光工艺技术解析',
      '成都漆器制作工序标准化研究',
      '大漆材料学特性实验报告',
    ],
    icon: BookMarked,
  },
  {
    num: '03',
    color: '#C4A35A',
    title: '传承人口述史',
    description:
      '国家图书馆"中国记忆"项目已拍摄完成宋西平、尹利萍两位传承人的影像资料和口述史访问。',
    documents: [
      '宋西平口述史影像资料',
      '尹利萍口述史影像资料',
      '成都漆艺传承谱系整理',
    ],
    icon: Users,
  },
  {
    num: '04',
    color: '#7A8B6E',
    title: '产业发展研究',
    description:
      '成都漆器工艺厂的转型升级、漆器文创市场分析、非遗保护政策研究等当代议题。',
    documents: [
      '成都漆器工艺厂转型案例研究',
      '中国漆器市场发展趋势分析',
      '非遗保护政策对漆艺传承的影响',
    ],
    icon: Factory,
  },
]

const comparativeDocs = [
  '《长江流域与黄河流域漆艺风格比较研究》',
  '《南北漆艺交流史：以蜀道为视角》',
  '《从"成市草"铭文看成都漆器的区域辐射》',
  '《楚汉漆器与巴蜀漆器的渊源关系》',
  '《唐代金银平脱工艺的南北传播路径》',
]

const yangtzeTraits = [
  '早期发源（跨湖桥8300年）',
  '楚汉辉煌（曾侯乙墓2000+件）',
  '技法偏精细雕刻与彩绘',
  '色彩倾向朱红、黑金对比',
  '纹样以云气、龙凤、水波为主',
]

const yellowTraits = [
  '漆文化故乡（山西4200年）',
  '周秦汉唐礼乐传统',
  '技法偏堆漆雕刻与推光',
  '色彩倾向深红、暗金、赭褐',
  '纹样以饕餮、回纹、云雷为主',
]

/* ───────────── Users/Factory icons fallback ───────────── */
function Users({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function Factory({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M17 18h1" />
      <path d="M12 18h1" />
      <path d="M7 18h1" />
    </svg>
  )
}

/* ───────────── Main Page ───────────── */

const tabs = [
  { id: 'literature', label: '研究文献', icon: BookOpen },
  { id: 'lectures', label: '学术讲座', icon: Mic },
  { id: 'chengdu-research', label: '成都漆艺专题', icon: Landmark },
  { id: 'comparative', label: '流域比较研究', icon: Scale },
]

export default function Research() {
  const [activeTab, setActiveTab] = useState<string>('literature')
  const [lectureFilter, setLectureFilter] = useState<string>('全部')

  const scrollToSection = (id: string) => {
    setActiveTab(id)
    const el = document.getElementById(id)
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 120
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-[100dvh] bg-[#F5F5F0]">
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-[45vh] flex-col items-center justify-center overflow-hidden bg-[#1A1A1A] px-6 text-center">
        {/* Background image overlay */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: 'url(/学术研究.jpg)' }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'url(/ink-wash-overlay.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/60 via-transparent to-[#1A1A1A]/80" />

        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="mb-3 block text-xs font-medium tracking-[0.12em] text-[#7A8B6E]"
          >
            学术研究
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
            className="mb-4 font-serif text-[clamp(48px,6vw,96px)] font-bold leading-[1.1] tracking-[0.08em] text-[#F5F0E8]"
          >
            漆学文渊
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: easeOutExpo }}
            className="mx-auto mb-6 max-w-[560px] text-[clamp(14px,2vw,18px)] leading-[1.6] tracking-[0.12em] text-[rgba(245,240,232,0.7)]"
          >
            从《髹饰录》到当代考古报告，汇聚大漆文化研究的学术精华
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: easeOutExpo }}
            className="mx-auto h-[2px] w-12 bg-[#C9A96E]"
          />
        </div>
      </section>

      {/* ============ STICKY TABS ============ */}
      <div className="sticky top-0 z-40 border-b border-[rgba(26,26,26,0.08)] bg-[rgba(245,240,232,0.95)] backdrop-blur-[12px]">
        <div className="mx-auto flex h-[52px] max-w-[1400px] items-center justify-center gap-1 px-4 md:gap-6">
          {tabs.map((t) => {
            const Icon = t.icon
            const isActive = activeTab === t.id
            return (
              <button
                key={t.id}
                onClick={() => scrollToSection(t.id)}
                className={`relative flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors md:gap-2 md:px-4 md:text-base ${
                  isActive ? 'text-[#C41E3A]' : 'text-[rgba(26,26,26,0.5)] hover:text-[#1A1A1A]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="research-tab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C41E3A]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* ============ SECTION 1: RESEARCH LITERATURE ============ */}
      <section
        id="literature"
        className="bg-[#F5F5F0] px-6 py-16 md:py-24"
        style={{ paddingLeft: 'clamp(24px, 5vw, 80px)', paddingRight: 'clamp(24px, 5vw, 80px)' }}
      >
        <div className="mx-auto max-w-[1400px]">
          <SectionTitleBlock eyebrow="核心文献" title="研究文献" />

          {/* Featured book: 髹饰录 */}
          <SectionReveal>
            <div className="mb-16 flex flex-col gap-8 rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] p-6 shadow-[0_2px_12px_rgba(26,26,26,0.04)] md:flex-row md:p-10">
              {/* Book cover */}
              <div className="flex flex-shrink-0 items-start justify-center md:w-[30%]">
                <div className="flex h-[280px] w-[200px] flex-col items-center justify-center rounded-[12px] border-2 border-[#C9A96E]/30 bg-[#1A1A1A] p-6 text-center shadow-lg">
                  <span className="mb-2 text-xs text-[#C9A96E]">明代漆工专著</span>
                  <span className="mb-4 font-serif text-3xl font-bold text-[#F5F0E8]">
                    髹饰录
                  </span>
                  <div className="mb-4 h-[1px] w-16 bg-[#C9A96E]/50" />
                  <span className="text-xs text-[rgba(245,240,232,0.5)]">【明】黄成 著</span>
                  <span className="mt-1 text-xs text-[rgba(245,240,232,0.5)]">杨明 注</span>
                </div>
              </div>

              {/* Book info */}
              <div className="md:w-[70%]">
                <span className="mb-3 inline-block rounded-full bg-[#C41E3A]/10 px-3 py-1 text-xs font-medium text-[#C41E3A]">
                  核心典籍
                </span>
                <h3 className="mb-2 font-serif text-2xl font-semibold text-[#1A1A1A] md:text-3xl">
                  《髹饰录》
                </h3>
                <p className="mb-4 text-sm text-[rgba(26,26,26,0.5)]">
                  【明】黄成 著 / 杨明 注
                </p>
                <p className="mb-4 text-base leading-relaxed text-[rgba(26,26,26,0.75)]">
                  中国现存唯一一部古代漆工专著，成书于明代，系统总结了中国漆器的制造工艺、装饰技法和审美标准。全书分乾、坤两集，乾集讲制造方法，坤集讲装饰纹样。
                </p>
                <p className="mb-6 text-lg italic text-[#C41E3A]">
                  被誉为"漆艺界的《本草纲目》"
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#2C5F7C] transition-colors hover:underline"
                >
                  查看研究索引 <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </SectionReveal>

          {/* Search bar */}
          <SectionReveal delay={0.1}>
            <div className="relative mx-auto mb-10 max-w-[560px]">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[rgba(26,26,26,0.3)]" />
              <input
                type="text"
                placeholder="搜索文献、作者、关键词..."
                className="w-full rounded-full border-[1.5px] border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] py-3 pl-11 pr-5 text-base text-[#1A1A1A] outline-none transition-colors placeholder:text-[rgba(26,26,26,0.35)] focus:border-[#C41E3A]"
              />
            </div>
          </SectionReveal>

          {/* Literature categories */}
          <div className="grid gap-6 md:grid-cols-3">
            {/* Classical */}
            <SectionReveal delay={0.1}>
              <div className="rounded-[12px] border border-[rgba(26,26,26,0.08)] border-t-[3px] border-t-[#C41E3A] bg-[#F5F0E8] p-6 shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]">
                <ScrollText className="mb-4 h-6 w-6 text-[#C41E3A]" />
                <h4 className="mb-4 font-serif text-xl font-semibold text-[#1A1A1A]">
                  古典文献
                </h4>
                <ul className="mb-4 space-y-2 text-sm text-[rgba(26,26,26,0.7)]">
                  <li>《髹饰录》— 黄成（明）</li>
                  <li>《髹饰录解说》— 王世襄</li>
                  <li>《考工记》— 周代</li>
                  <li>《天工开物》— 宋应星（明）</li>
                </ul>
                <span className="text-xs text-[#7A8B6E]">4部典籍</span>
              </div>
            </SectionReveal>

            {/* Archaeological */}
            <SectionReveal delay={0.2}>
              <div className="rounded-[12px] border border-[rgba(26,26,26,0.08)] border-t-[3px] border-t-[#2C5F7C] bg-[#F5F0E8] p-6 shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]">
                <Shovel className="mb-4 h-6 w-6 text-[#2C5F7C]" />
                <h4 className="mb-4 font-serif text-xl font-semibold text-[#1A1A1A]">
                  考古报告
                </h4>
                <ul className="mb-4 space-y-2 text-sm text-[rgba(26,26,26,0.7)]">
                  <li>跨湖桥遗址发掘报告</li>
                  <li>河姆渡遗址考古报告</li>
                  <li>曾侯乙墓发掘报告</li>
                  <li>马王堆汉墓发掘报告</li>
                  <li>成都商业街船棺墓发掘报告</li>
                  <li>金沙遗址发掘报告</li>
                </ul>
                <span className="text-xs text-[#7A8B6E]">6部报告</span>
              </div>
            </SectionReveal>

            {/* Modern works */}
            <SectionReveal delay={0.3}>
              <div className="rounded-[12px] border border-[rgba(26,26,26,0.08)] border-t-[3px] border-t-[#C4A35A] bg-[#F5F0E8] p-6 shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]">
                <BookOpen className="mb-4 h-6 w-6 text-[#C4A35A]" />
                <h4 className="mb-4 font-serif text-xl font-semibold text-[#1A1A1A]">
                  现代学术著作
                </h4>
                <ul className="mb-4 space-y-2 text-sm text-[rgba(26,26,26,0.7)]">
                  <li>《中华早期漆器研究》— 洪石</li>
                  <li>《中国漆器史》— 沈福文</li>
                  <li>《中国漆艺美术史》— 乔十光</li>
                  <li>《漆器鉴赏》— 张荣</li>
                </ul>
                <span className="text-xs text-[#7A8B6E]">4部著作</span>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ============ SECTION 2: ACADEMIC LECTURES ============ */}
      <section
        id="lectures"
        className="bg-[#FAF7F0] px-6 py-16 md:py-24"
        style={{ paddingLeft: 'clamp(24px, 5vw, 80px)', paddingRight: 'clamp(24px, 5vw, 80px)' }}
      >
        <div className="mx-auto max-w-[1400px]">
          <SectionTitleBlock eyebrow="学术交流" title="学术讲座" />

          {/* Featured lecture */}
          <SectionReveal>
            <div className="mb-12 flex flex-col overflow-hidden rounded-[20px] bg-[#1A1A1A] shadow-xl md:flex-row">
              {/* Left: text */}
              <div className="p-8 md:w-[60%] md:p-12">
                <span className="mb-4 inline-block rounded-full bg-[#C41E3A] px-3 py-1 text-xs font-medium text-[#F5F0E8]">
                  即将开始
                </span>
                <h3 className="mb-3 font-serif text-2xl font-semibold text-[#F5F0E8] md:text-3xl">
                  长江流域漆艺考古新发现
                </h3>
                <p className="mb-2 text-base text-[rgba(245,240,232,0.6)]">
                  <User className="mr-1 inline h-4 w-4" />
                  主讲：张教授 · 湖北省考古研究所
                </p>
                <p className="mb-4 text-sm text-[#C9A96E]">
                  <Calendar className="mr-1 inline h-4 w-4" />
                  2025年7月15日 · 14:00
                </p>
                <p className="mb-6 text-base leading-relaxed text-[rgba(245,240,232,0.7)]">
                  本次讲座将介绍近年来长江流域漆器考古的重要新发现，包括跨湖桥、良渚、楚墓等遗址的最新研究成果。
                </p>
                <button className="rounded-lg bg-[#C41E3A] px-6 py-3 text-sm font-medium text-[#F5F0E8] transition-all hover:scale-[1.02] hover:bg-[#9A1830] hover:shadow-[0_4px_16px_rgba(196,30,58,0.3)] active:scale-[0.98]">
                  预约参加
                </button>
              </div>

              {/* Right: visual */}
              <div className="relative flex items-center justify-center bg-gradient-to-br from-[#2C5F7C]/20 to-[#1A1A1A] md:w-[40%]">
                <div className="flex flex-col items-center gap-4 p-10">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#2C5F7C]/20">
                    <Mic className="h-10 w-10 text-[#2C5F7C]" />
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 rounded-full bg-[#2C5F7C]/60"
                        animate={{ height: [12, 32, 12] }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          delay: i * 0.15,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[rgba(245,240,232,0.4)]">音频可视化预览</p>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Filter chips */}
          <div className="mb-6 flex flex-wrap gap-2">
            {['全部', '长江流域', '黄河流域', '成都漆艺', '研究方法'].map((f) => (
              <button
                key={f}
                onClick={() => setLectureFilter(f)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  lectureFilter === f
                    ? 'bg-[#1A1A1A] text-[#F5F0E8]'
                    : 'bg-[rgba(26,26,26,0.06)] text-[#1A1A1A] hover:bg-[rgba(196,30,58,0.1)] hover:text-[#C41E3A]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Lecture list */}
          <div className="space-y-4">
            {lectures
              .filter(
                (l) =>
                  lectureFilter === '全部' ||
                  (lectureFilter === '长江流域' && l.title.includes('长江')) ||
                  (lectureFilter === '黄河流域' && l.title.includes('黄河')) ||
                  (lectureFilter === '成都漆艺' && l.title.includes('成都')) ||
                  (lectureFilter === '研究方法' && l.title.includes('研究'))
              )
              .map((lecture, i) => (
                <motion.div
                  key={lecture.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: easeOutExpo }}
                  className="flex flex-col gap-4 rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] p-5 shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)] md:flex-row md:items-center"
                >
                  {/* Thumbnail */}
                  <div className="flex h-16 w-24 flex-shrink-0 items-center justify-center rounded-[12px] bg-[#1A1A1A] md:h-20 md:w-32">
                    {lecture.type === '回放' ? (
                      <Play className="h-6 w-6 text-[#C9A96E]" />
                    ) : (
                      <Video className="h-6 w-6 text-[#C41E3A]" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h4 className="mb-1 font-serif text-lg font-semibold text-[#1A1A1A]">
                      {lecture.title}
                    </h4>
                    <p className="mb-1 text-sm text-[rgba(26,26,26,0.6)]">
                      {lecture.speaker}
                    </p>
                    <span className="text-xs text-[#7A8B6E]">{lecture.date}</span>
                  </div>

                  {/* CTA */}
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#2C5F7C] transition-colors hover:underline"
                  >
                    {lecture.type === '回放' ? '观看回放' : '预约参加'}
                    <ChevronRight className="h-4 w-4" />
                  </a>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* ============ SECTION 3: CHENGDU RESEARCH ============ */}
      <section
        id="chengdu-research"
        className="bg-[#F5F5F0] px-6 py-16 md:py-24"
        style={{ paddingLeft: 'clamp(24px, 5vw, 80px)', paddingRight: 'clamp(24px, 5vw, 80px)' }}
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 text-center md:mb-14">
            <span className="mb-3 block text-xs font-medium tracking-[0.12em] text-[#C41E3A]">
              深度研究
            </span>
            <h2 className="mb-4 font-serif text-[clamp(32px,4vw,56px)] font-semibold leading-[1.2] tracking-[0.06em] text-[#1A1A1A]">
              成都漆艺专题
            </h2>
            <div className="mx-auto mb-4 h-[2px] w-12 bg-[#C9A96E]" />
          </div>

          {/* Research area cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {chengduResearchAreas.map((area, i) => {
              const Icon = area.icon
              return (
                <SectionReveal key={area.num} delay={i * 0.12}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] p-8 shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-300 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
                    style={{ borderTop: `3px solid ${area.color}` }}
                  >
                    <div className="mb-4 flex items-start justify-between">
                      <Icon className="h-6 w-6" style={{ color: area.color }} />
                      <span
                        className="font-serif text-5xl font-bold leading-none opacity-20"
                        style={{ color: area.color }}
                      >
                        {area.num}
                      </span>
                    </div>
                    <h3 className="mb-3 font-serif text-xl font-semibold text-[#1A1A1A] md:text-2xl">
                      {area.title}
                    </h3>
                    <p className="mb-5 text-base leading-relaxed text-[rgba(26,26,26,0.75)]">
                      {area.description}
                    </p>
                    <div className="space-y-2">
                      {area.documents.map((doc) => (
                        <a
                          key={doc}
                          href="#"
                          className="flex items-center gap-2 text-sm text-[#2C5F7C] transition-colors hover:underline"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          {doc}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                </SectionReveal>
              )
            })}
          </div>

          {/* Reference image */}
          <SectionReveal delay={0.3}>
            <div className="mt-12 overflow-hidden rounded-[12px]">
              <img
                src="/学术研究.jpg"
                alt="学术研究"
                className="h-48 w-full object-cover md:h-64"
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ============ SECTION 4: COMPARATIVE RESEARCH ============ */}
      <section
        id="comparative"
        className="bg-[#FAF7F0] px-6 py-16 md:py-24"
        style={{ paddingLeft: 'clamp(24px, 5vw, 80px)', paddingRight: 'clamp(24px, 5vw, 80px)' }}
      >
        <div className="mx-auto max-w-[1400px]">
          <SectionTitleBlock
            eyebrow="比较研究"
            title="两大流域漆艺比较"
            subtitle="长江与黄河，灵动与厚重，两种美学传统的对话与交融"
          />

          {/* Comparison visualization */}
          <div className="mb-12 flex min-h-[50vh] flex-col overflow-hidden rounded-[20px] border border-[rgba(26,26,26,0.08)] shadow-lg md:flex-row">
            {/* Left: Yangtze */}
            <SectionReveal className="flex-1 bg-[#2C5F7C]/8 p-8 md:p-12" delay={0}>
              <div className="h-full">
                <h3 className="mb-3 font-serif text-2xl font-semibold text-[#2C5F7C] md:text-3xl">
                  长江流域
                </h3>
                <p className="mb-6 text-lg italic text-[#2C5F7C]/80">
                  灵动 · 瑰丽 · 精巧 · 飘逸
                </p>
                <ul className="space-y-3">
                  {yangtzeTraits.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-base text-[rgba(26,26,26,0.8)]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#2C5F7C]" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>

            {/* Center divider */}
            <div className="relative flex items-center justify-center bg-[#F5F0E8] px-4 py-2 md:w-[80px] md:flex-col">
              <div className="hidden h-full w-[1px] bg-[rgba(26,26,26,0.1)] md:block" />
              <div className="my-2 h-[1px] w-16 bg-[rgba(26,26,26,0.1)] md:hidden" />
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.5 }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C41E3A] text-sm font-bold text-[#F5F0E8] shadow-lg md:absolute"
              >
                VS
              </motion.div>
            </div>

            {/* Right: Yellow River */}
            <SectionReveal className="flex-1 bg-[#C4A35A]/8 p-8 md:p-12" delay={0.1}>
              <div className="h-full">
                <h3 className="mb-3 font-serif text-2xl font-semibold text-[#C4A35A] md:text-3xl">
                  黄河流域
                </h3>
                <p className="mb-6 text-lg italic text-[#C4A35A]/80">
                  厚重 · 古朴 · 雄浑 · 深沉
                </p>
                <ul className="space-y-3">
                  {yellowTraits.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-base text-[rgba(26,26,26,0.8)]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#C4A35A]" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          </div>

          {/* Convergence callout */}
          <SectionReveal>
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="mx-auto mb-12 max-w-[640px] rounded-[20px] bg-gradient-to-r from-[#2C5F7C] to-[#C4A35A] p-8 text-center shadow-xl md:p-10"
            >
              <p className="mb-4 text-lg italic leading-relaxed text-[#F5F0E8]">
                在成都，两条流域的美学传统交汇融合——长江流域的灵动精巧与黄河流域的厚重古朴在此碰撞，形成了成都漆艺"精美华丽、富贵典雅"的独特风格。
              </p>
              <p className="text-xs text-[rgba(245,240,232,0.7)]">
                —— 成都：中国漆艺的交汇枢纽
              </p>
            </motion.div>
          </SectionReveal>

          {/* Research documents */}
          <div className="mx-auto max-w-[800px]">
            <h4 className="mb-6 text-center font-serif text-xl font-semibold text-[#1A1A1A]">
              比较研究文献
            </h4>
            <div className="space-y-3">
              {comparativeDocs.map((doc, i) => (
                <motion.div
                  key={doc}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: easeOutExpo }}
                  className="flex items-center gap-4 rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] px-5 py-4 shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
                >
                  <BookOpen className="h-5 w-5 flex-shrink-0 text-[#7A8B6E]" />
                  <span className="flex-1 text-base text-[#1A1A1A]">{doc}</span>
                  <span className="text-xs text-[#7A8B6E]">学术文献</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
