import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Clock,
  Hammer,
  Users,
  Sparkles,
  Image,
  Brush,
  Gem,
  Circle,
  BookOpen,
  ShoppingBag,
  Coffee,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  NAV ITEMS                                                          */
/* ------------------------------------------------------------------ */
const navItems = [
  { id: 'history', label: '千年溯源', icon: Clock },
  { id: 'techniques', label: '工艺体系', icon: Hammer },
  { id: 'masters', label: '传承人物', icon: Users },
  { id: 'contemporary', label: '当代新貌', icon: Sparkles },
  { id: 'gallery', label: '精品赏析', icon: Image },
];

/* ------------------------------------------------------------------ */
/*  TIMELINE DATA                                                      */
/* ------------------------------------------------------------------ */
const timelineData = [
  {
    era: '商周 · 漆艺发轫',
    date: '商周时期',
    text: '成都漆艺发轫于商周时期。三星堆祭祀坑出土的雕花木漆器碗残片，是四川地区发现的距今最早的漆器实物。',
    stat: '距今约3000+年',
    side: 'left' as const,
  },
  {
    era: '战国 · 名扬四海',
    date: '战国',
    text: '2000年在成都商业街发现的大型战国船棺合葬墓，出土漆器"历经数千年，但仍是光洁如新、亮可鉴人"。其制作技术和纹饰风格"早于湖北江陵一带所出战国中期及晚期的楚国漆器"。从战国时代起，四川因盛产漆和朱砂，成都成为著名的漆器制作中心。',
    stat: '成都漆器早于楚漆',
    side: 'right' as const,
  },
  {
    era: '汉代 · 鼎盛之巅',
    date: '汉代',
    text: '至汉代，成都漆器已具备明确细致的分工和严格的监督管理体系：素工（制胎）、髹工（初步涂漆）、上工（精细涂漆）、画工（绘制花纹）、洀工（磨光）、清工（修整清理）、造工（最终检验）。成都漆器多次作为国宝级"中国门面"赠与外国首脑。',
    stat: '7大工种 · 严密体系',
    side: 'left' as const,
  },
  {
    era: '唐宋 · 技艺融合',
    date: '唐宋',
    text: '唐代金银平脱工艺沿蜀道传入成都，在此生根发芽。宋代成都漆艺博采众长，与各地流派交流互鉴。',
    stat: '',
    side: 'right' as const,
  },
  {
    era: '明清至今 · 绵延不息',
    date: '明清 · 当代',
    text: '成都漆器工艺厂始建于1954年，承袭古蜀漆艺传统。2006年，成都漆艺列入第一批国家级非物质文化遗产名录。',
    stat: '',
    side: 'left' as const,
    cta: true,
  },
];

/* ------------------------------------------------------------------ */
/*  TECHNIQUE DATA                                                     */
/* ------------------------------------------------------------------ */
const techniquesData = [
  {
    num: '01',
    title: '雕银丝光',
    en: 'Silver Thread Engraving',
    desc: '成都漆器"三雕一刻"之首。以天然大漆为基底，辅以银片作为纹样主材。先在漆胎上贴银（锡）箔，再用雕刻工具戗花刻线，雕出图案。此技艺继承唐代金银平脱工艺，将戗镂技法与金银平脱融合，将漆与金属的结合推向新的高度。',
    chips: ['制胎', '批灰', '贴银箔', '戗花刻线', '罩漆', '打磨揩清'],
    accent: '#C41E3A',
    badge: '三雕一刻之首',
  },
  {
    num: '02',
    title: '雕花填彩',
    en: 'Carved Filled-Color',
    desc: '讲求用刀的轻重缓急、抑扬顿挫之变。以雕刀削刻掉厚度约0.5毫米的漆膜而不伤底灰，再用色漆嵌填数次直至平整，打磨揩清。作品色彩斑斓，图案跃然漆上。',
    chips: ['堆漆', '雕刻', '填彩', '打磨', '揩清'],
    accent: '#2C5F7C',
    detail: '0.5毫米精准控制',
  },
  {
    num: '03',
    title: '雕漆隐花',
    en: 'Hidden Flower Carving',
    desc: '工艺特点是"浑然一体"——在雕好的纹饰上髹金底漆，贴金银箔后再罩透明漆，而后打磨揩清。以金银箔与清漆呈现含蓄美，含蓄而内敛。"隐花"之妙在于光影变幻间，花痕若隐若现。',
    chips: ['雕纹', '髹金底漆', '贴金银箔', '罩透明漆', '打磨揩清'],
    accent: '#7A8B6E',
  },
  {
    num: '04',
    title: '拉刀针刻',
    en: 'Needle Engraving',
    desc: '源于汉代锥刻工艺，在已揩清的黑漆或色漆表面用针尖镌刻纹饰，依靠点的疏密排布和线的转折变化来组织画面，而后戗金或戗彩。以极为纤细的工具呈现更为精微的纹样。',
    chips: ['设计稿', '针刻', '戗金/戗彩', '修整'],
    accent: '#C9A96E',
  },
];

/* ------------------------------------------------------------------ */
/*  PROCESS STEPS                                                      */
/* ------------------------------------------------------------------ */
const processSteps = [
  { label: '制漆', desc: '采集天然漆液，炼制涂布用漆' },
  { label: '制胎', desc: '以木、金属、陶瓷等为胎' },
  { label: '批灰', desc: '在胎体上涂刮灰泥' },
  { label: '裱布', desc: '裱贴苎麻布增强韧性' },
  { label: '三灰三磨', desc: '反复涂灰、打磨至平整' },
  { label: '髹漆', desc: '逐层涂漆，阴干打磨' },
  { label: '装饰', desc: '雕刻、填彩、隐花等' },
  { label: '打磨', desc: '细磨至漆面光洁' },
  { label: '揩清', desc: '最后推光，呈现光泽' },
];

/* ------------------------------------------------------------------ */
/*  MASTERS DATA                                                       */
/* ------------------------------------------------------------------ */
const mastersData = [
  {
    name: '宋西平',
    id: '01-0172',
    born: '1951年',
    specialties: ['雕漆隐花', '雕银丝光'],
    works: ['朱红雕锡丝光凤纹宝盝盒', '雕漆隐花云气纹漆钫'],
    note: '国家图书馆"中国记忆"项目已完成宋西平影像资料和口述史访问',
    portrait: '/宋西平大师.jpg',
  },
  {
    name: '尹利萍',
    id: '01-0173',
    born: '1953年',
    specialties: ['雕银丝光', '漆塑'],
    works: ['生命（漆塑）', '牡丹宝相瑞叶花瓶'],
    note: '国家图书馆"中国记忆"项目已完成尹利萍影像资料和口述史访问',
    portrait: '/尹利萍大师.jpg',
  },
];

const otherMasters = [
  { name: '卿玉蓉', title: '四川省代表性传承人', specialty: '擅长传统漆艺技法传承' },
  { name: '邹小屏', title: '四川省工艺美术大师', specialty: '漆器设计与创作' },
  { name: '及更多传承人', title: '省市级传承人', specialty: '成都漆艺传承梯队' },
];

/* ------------------------------------------------------------------ */
/*  EXPERIENCE DATA                                                    */
/* ------------------------------------------------------------------ */
const experiences = [
  { name: '雕银丝光熊猫书签', icon: Brush, desc: '体验银箔贴附与刻线工艺' },
  { name: '雕漆首饰体验', icon: Gem, desc: '亲手制作雕漆饰品' },
  { name: '螺钿漆筷打磨', icon: Sparkles, desc: '学习螺钿镶嵌与打磨' },
  { name: '漆珠打磨', icon: Circle, desc: '打磨漆珠至温润光泽' },
  { name: '漆艺研学', icon: BookOpen, desc: '系统学习漆艺知识' },
  { name: '文创零售', icon: ShoppingBag, desc: '选购漆器文创产品' },
  { name: '日咖夜酒', icon: Coffee, desc: '咖啡馆×酒吧复合体验' },
];

/* ------------------------------------------------------------------ */
/*  GALLERY DATA                                                       */
/* ------------------------------------------------------------------ */
const galleryData = [
  { img: '/chengdu-works-waterfall-01.jpg', title: '朱红雕锡丝光凤纹宝盝盒', technique: '雕银丝光', artist: '宋西平' },
  { img: '/chengdu-works-waterfall-02.jpg', title: '雕花填彩漆盘', technique: '雕花填彩', artist: '尹利萍' },
  { img: '/chengdu-works-waterfall-03.jpg', title: '雕漆隐花云气纹漆钫', technique: '雕漆隐花', artist: '宋西平' },
  { img: '/chengdu-works-waterfall-04.jpg', title: '拉刀针刻精微纹样', technique: '拉刀针刻', artist: '传统工艺' },
  { img: '/chengdu-works-waterfall-05.jpg', title: '当代漆艺·生命', technique: '漆塑', artist: '尹利萍' },
  { img: '/chengdu-works-waterfall-06.jpg', title: '龙纹漆屏风', technique: '综合技艺', artist: '成都漆器厂' },
];

/* ------------------------------------------------------------------ */
/*  HELPER: smooth scroll to section                                   */
/* ------------------------------------------------------------------ */
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */
export default function ChengduArt() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState('history');
  const [processHover, setProcessHover] = useState<number | null>(null);

  /* ---- IntersectionObserver for active nav ---- */
  useEffect(() => {
    const sectionIds = navItems.map((n) => n.id);
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* ---- GSAP animations ---- */
  useGSAP(
    () => {
      /* Hero entrance */
      gsap.from('.hero-left', {
        x: -50,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
      });
      gsap.from('.hero-right', {
        scale: 0.95,
        opacity: 0,
        duration: 0.9,
        delay: 0.1,
        ease: 'expo.out',
      });

      /* Timeline items */
      gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((item, i) => {
        gsap.from(item, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
          },
          delay: i * 0.08,
        });
      });

      /* Technique cards */
      gsap.utils.toArray<HTMLElement>('.tech-card').forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          scale: 0.97,
          opacity: 0,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          delay: i * 0.12,
        });
      });

      /* Process nodes */
      gsap.utils.toArray<HTMLElement>('.process-node').forEach((node, i) => {
        gsap.from(node, {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
          },
          delay: i * 0.08,
        });
      });

      /* Master cards */
      gsap.utils.toArray<HTMLElement>('.master-card').forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          delay: i * 0.15,
        });
      });

      /* Experience cards */
      gsap.utils.toArray<HTMLElement>('.exp-card').forEach((card, i) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
          },
          delay: i * 0.08,
        });
      });

      /* Gallery cards */
      gsap.utils.toArray<HTMLElement>('.gallery-card').forEach((card, i) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          delay: i * 0.08,
        });
      });

      /* Featured story columns */
      gsap.from('.contemporary-img', {
        x: -60,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.contemporary-featured',
          start: 'top 80%',
        },
      });
      gsap.from('.contemporary-text', {
        x: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.contemporary-featured',
          start: 'top 80%',
        },
      });

      /* 360 viewer */
      gsap.from('.viewer-360', {
        opacity: 0,
        duration: 0.6,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.viewer-360',
          start: 'top 80%',
        },
      });
    },
    { scope: containerRef }
  );

  /* ---- Section title block helper ---- */
  const SectionTitle = useCallback(
    ({
      eyebrow,
      title,
      subtitle,
      dark = false,
      eyebrowColor = 'text-[#7A8B6E]',
    }: {
      eyebrow: string;
      title: string;
      subtitle?: string;
      dark?: boolean;
      eyebrowColor?: string;
    }) => (
      <div className="mb-[40px]">
        <span
          className={`text-[12px] font-medium tracking-[0.12em] uppercase ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
        <h2
          className={`mt-2 font-['Noto_Serif_SC',serif] font-semibold leading-[1.2] tracking-[0.06em] text-[clamp(32px,4vw,56px)] ${
            dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'
          }`}
        >
          {title}
        </h2>
        <div className="mt-4 h-[2px] w-[48px] bg-[#C9A96E]" />
        {subtitle && (
          <p
            className={`mt-4 max-w-[640px] text-[18px] leading-[1.8] tracking-[0.02em] ${
              dark ? 'text-[rgba(245,240,232,0.6)]' : 'text-[rgba(26,26,26,0.6)]'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    ),
    []
  );

  return (
    <div ref={containerRef} className="min-h-[100dvh] bg-[#F5F0E8]">
      {/* ============================================================ */}
      {/*  HERO SECTION                                                */}
      {/* ============================================================ */}
      <section className="relative min-h-[55vh] overflow-hidden bg-[#FAF7F0]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'url(/noise-texture.png)' }}
        />
        <div className="relative mx-auto flex max-w-[1400px] flex-col items-center gap-[40px] px-[clamp(24px,5vw,80px)] py-[clamp(48px,8vh,128px)] md:flex-row">
          {/* Left */}
          <div className="hero-left flex-1">
            <span className="text-[12px] font-medium tracking-[0.15em] text-[#C41E3A]">
              成都髹艺
            </span>
            <h1 className="mt-3 font-['Noto_Serif_SC',serif] text-[clamp(48px,6vw,96px)] font-bold leading-[1.1] tracking-[0.08em] text-[#1A1A1A]">
              中国漆艺之都
            </h1>
            <p className="mt-4 text-[clamp(14px,2vw,20px)] leading-[1.6] tracking-[0.04em] text-[rgba(26,26,26,0.5)]">
              发轫于商周，发展于战国，兴盛于汉唐，绵延三千余年
            </p>
            <div className="mt-6 h-[2px] w-[80px] bg-[#C9A96E]" />
            <div className="mt-6 flex flex-wrap gap-3">
              {['国家级非遗', '中国四大漆器', '三雕一刻'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[rgba(196,30,58,0.1)] px-4 py-1.5 text-[12px] font-medium tracking-[0.05em] text-[#C41E3A]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <button
              onClick={() => scrollToSection('techniques')}
              className="mt-8 inline-flex items-center gap-2 rounded-[8px] bg-[#C41E3A] px-7 py-3 text-[15px] font-medium tracking-[0.04em] text-[#F5F0E8] shadow-[0_4px_16px_rgba(196,30,58,0.3)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#9A1830] active:scale-[0.98]"
            >
              探索工艺体系 <ArrowRight size={16} />
            </button>
          </div>

          {/* Right */}
          <div className="hero-right flex-1">
            <div className="overflow-hidden rounded-[20px] shadow-[0_16px_48px_rgba(26,26,26,0.12)]">
              <img
                src="/三雕一刻全景.jpg"
                alt="三雕一刻全景"
                className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  MOBILE HORIZONTAL NAV (visible below md)                    */}
      {/* ============================================================ */}
      <div className="sticky top-0 z-40 overflow-x-auto border-b border-[rgba(26,26,26,0.08)] bg-[rgba(245,240,232,0.95)] backdrop-blur-md md:hidden">
        <div className="flex gap-2 px-6 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[13px] transition-all ${
                  activeSection === item.id
                    ? 'bg-[#C41E3A] text-[#F5F0E8]'
                    : 'bg-[rgba(26,26,26,0.06)] text-[rgba(26,26,26,0.6)]'
                }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/*  MAIN CONTENT AREA with sticky left nav                        */}
      {/* ============================================================ */}
      <div className="relative mx-auto max-w-[1400px]">
        {/* ---- Desktop Sticky Nav ---- */}
        <nav className="hidden md:block">
          <div className="fixed left-0 top-[64px] z-30 h-[calc(100dvh-64px)] w-[200px] border-r border-[rgba(26,26,26,0.08)] bg-[rgba(245,240,232,0.92)] backdrop-blur-lg">
            <div className="flex flex-col gap-1 px-4 py-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-left text-[14px] transition-all duration-200 ${
                      isActive
                        ? 'border-l-[3px] border-[#C41E3A] font-medium text-[#C41E3A]'
                        : 'border-l-[3px] border-transparent text-[rgba(26,26,26,0.5)] hover:text-[#1A1A1A]'
                    }`}
                  >
                    <Icon
                      size={16}
                      className={isActive ? 'text-[#C41E3A]' : 'text-[rgba(26,26,26,0.35)]'}
                    />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* ---- Content ---- */}
        <div className="md:ml-[200px]">

          {/* ======================================================== */}
          {/*  SECTION: 千年溯源                                        */}
          {/* ======================================================== */}
          <section
            id="history"
            className="px-[clamp(24px,5vw,80px)] py-[clamp(48px,8vh,128px)]"
          >
            <SectionTitle
              eyebrow="历史溯源"
              title="千年溯源"
              subtitle="从三星堆到金沙，从战国船棺到汉代官造，成都漆艺走过了三千余年的辉煌历程"
            />

            {/* Timeline */}
            <div className="relative mx-auto max-w-[900px]">
              {/* Central line */}
              <div className="absolute left-4 top-0 h-full w-[2px] bg-[#C41E3A] md:left-1/2 md:-translate-x-1/2" />

              {timelineData.map((item, idx) => {
                const isLeft = item.side === 'left';
                return (
                  <div
                    key={idx}
                    className={`timeline-item relative mb-[48px] flex flex-col gap-4 pl-12 md:flex-row md:items-start md:pl-0 ${
                      isLeft ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Dot */}
                    <div className="absolute left-2 top-2 z-10 h-[12px] w-[12px] rounded-full border-2 border-[#C41E3A] bg-[#F5F0E8] md:left-1/2 md:-translate-x-1/2" />

                    {/* Date label */}
                    <div className={`flex-1 md:text-center ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                      <span className="font-['JetBrains_Mono',monospace] text-[13px] font-medium tracking-[0.06em] text-[#C41E3A]">
                        {item.date}
                      </span>
                    </div>

                    {/* Card */}
                    <div
                      className={`flex-1 rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] p-6 shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-350 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)] ${
                        isLeft ? 'md:mr-12 md:text-right' : 'md:ml-12'
                      }`}
                    >
                      <h3 className="font-['Noto_Serif_SC',serif] text-[20px] font-semibold tracking-[0.04em] text-[#1A1A1A]">
                        {item.era}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.75)]">
                        {item.text}
                      </p>
                      {item.stat && (
                        <p className="mt-3 font-['Noto_Serif_SC',serif] text-[18px] font-semibold text-[#C41E3A]">
                          {item.stat}
                        </p>
                      )}
                      {item.cta && (
                        <button
                          onClick={() => scrollToSection('contemporary')}
                          className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium text-[#C41E3A] transition-colors hover:text-[#9A1830]"
                        >
                          了解当代新貌 <ChevronRight size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Timeline end dot */}
              <div className="absolute bottom-0 left-2 z-10 h-[16px] w-[16px] rounded-full bg-[#C41E3A] md:left-1/2 md:-translate-x-1/2" />
            </div>
          </section>

          {/* ======================================================== */}
          {/*  SECTION: 工艺体系 · 三雕一刻                               */}
          {/* ======================================================== */}
          <section
            id="techniques"
            className="bg-[#FAF7F0] px-[clamp(24px,5vw,80px)] py-[clamp(48px,8vh,128px)]"
          >
            <SectionTitle
              eyebrow="四大绝技"
              title="三雕一刻"
              subtitle="成都漆艺最具代表性的装饰工艺，区别于其他地区漆艺的重要特色"
              eyebrowColor="text-[#C41E3A]"
            />

            {/* 2×2 Technique Cards */}
            <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2">
              {techniquesData.map((tech) => (
                <div
                  key={tech.num}
                  className="tech-card group relative overflow-hidden rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-350 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
                >
                  {/* Top accent border */}
                  <div
                    className="h-[3px] w-full"
                    style={{ backgroundColor: tech.accent }}
                  />

                  {/* Number */}
                  <span className="absolute right-4 top-6 font-['Playfair_Display',serif] text-[48px] font-semibold leading-none text-[#C9A96E] opacity-40">
                    {tech.num}
                  </span>

                  {/* Content */}
                  <div className="p-6 pt-4 md:p-8">
                    {tech.badge && (
                      <span className="mb-2 inline-block rounded-full bg-[#C41E3A] px-3 py-1 text-[11px] font-medium tracking-[0.05em] text-[#F5F0E8]">
                        {tech.badge}
                      </span>
                    )}
                    <h3 className="font-['Noto_Serif_SC',serif] text-[clamp(20px,2.5vw,28px)] font-semibold tracking-[0.04em] text-[#1A1A1A]">
                      {tech.title}
                    </h3>
                    <p className="mt-1 font-['Playfair_Display',serif] text-[12px] uppercase tracking-[0.08em] text-[rgba(26,26,26,0.4)]">
                      {tech.en}
                    </p>
                    <p className="mt-4 text-[15px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.75)]">
                      {tech.desc}
                      {tech.detail && (
                        <span className="ml-1 font-medium text-[#C41E3A]">
                          {tech.detail}
                        </span>
                      )}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {tech.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full bg-[rgba(26,26,26,0.06)] px-3 py-1 text-[12px] font-medium tracking-[0.03em] text-[#1A1A1A] transition-colors hover:bg-[rgba(196,30,58,0.1)] hover:text-[#C41E3A]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Full Process Overview */}
            <div className="mt-[80px]">
              <h3 className="font-['Noto_Serif_SC',serif] text-[clamp(22px,2.5vw,32px)] font-semibold tracking-[0.04em] text-[#1A1A1A]">
                制作工序全览
              </h3>
              <p className="mt-4 max-w-[800px] text-[16px] leading-[1.8] text-[rgba(26,26,26,0.6)]">
                成都漆艺制作通常需经数十道工序，历时数月甚至数年。一般要历经制漆→制胎→批灰→裱布→三灰三磨→髹漆→装饰→打磨→揩清等步骤。
              </p>
              <p className="mt-3 text-[15px] italic leading-[1.7] text-[rgba(26,26,26,0.5)]">
                胎体材料广泛，包括木材、丝绸、苎麻、金属、琉璃、陶瓷、皮革等——有"万物皆可髹"之说。
              </p>

              {/* Process flow diagram */}
              <div className="relative mt-12 overflow-x-auto">
                <div className="flex min-w-[800px] items-center justify-between px-2">
                  {processSteps.map((step, i) => (
                    <div key={step.label} className="relative flex items-center">
                      <div
                        className="process-node group relative flex cursor-default flex-col items-center"
                        onMouseEnter={() => setProcessHover(i)}
                        onMouseLeave={() => setProcessHover(null)}
                      >
                        <div className="flex h-[48px] w-[48px] items-center justify-center rounded-full border-2 border-[#C41E3A] bg-[#F5F0E8] text-[13px] font-semibold text-[#C41E3A] transition-all duration-300 group-hover:bg-[#C41E3A] group-hover:text-[#F5F0E8]">
                          {i + 1}
                        </div>
                        <span className="mt-2 text-[13px] font-medium tracking-[0.04em] text-[#1A1A1A]">
                          {step.label}
                        </span>
                        {/* Tooltip */}
                        {processHover === i && (
                          <div className="absolute -top-14 left-1/2 z-20 w-[140px] -translate-x-1/2 rounded-lg bg-[#1A1A1A] px-3 py-2 text-center text-[11px] leading-[1.5] text-[#F5F0E8] shadow-lg">
                            {step.desc}
                            <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#1A1A1A]" />
                          </div>
                        )}
                      </div>
                      {i < processSteps.length - 1 && (
                        <div className="mx-2 h-[2px] w-[40px] bg-[#C41E3A] opacity-30 md:mx-4 md:w-[60px]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/*  SECTION: 传承人物                                          */}
          {/* ======================================================== */}
          <section
            id="masters"
            className="px-[clamp(24px,5vw,80px)] py-[clamp(48px,8vh,128px)]"
          >
            <SectionTitle
              eyebrow="匠心传承"
              title="传承人物"
              subtitle="薪火相传，匠心守艺——国家级非遗传承人用一生守护成都漆艺"
            />

            {/* Master cards grid */}
            <div className="grid grid-cols-1 gap-[40px] md:grid-cols-2">
              {mastersData.map((master) => (
                <div
                  key={master.id}
                  className="master-card overflow-hidden rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-350 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
                >
                  {/* Portrait */}
                  <div className="h-[280px] w-full overflow-hidden">
                    <img
                      src={master.portrait}
                      alt={master.name}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-['Noto_Serif_SC',serif] text-[24px] font-semibold tracking-[0.04em] text-[#1A1A1A]">
                      {master.name}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[rgba(196,30,58,0.1)] px-3 py-1 text-[11px] font-medium tracking-[0.04em] text-[#C41E3A]">
                        国家级非遗传承人
                      </span>
                      <span className="font-['JetBrains_Mono',monospace] text-[12px] text-[rgba(26,26,26,0.5)]">
                        No. {master.id}
                      </span>
                    </div>

                    <p className="mt-2 text-[13px] text-[rgba(26,26,26,0.5)]">
                      {master.born}生
                    </p>

                    <div className="my-4 h-[1px] w-full bg-[rgba(26,26,26,0.08)]" />

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-2">
                      {master.specialties.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-[rgba(26,26,26,0.06)] px-3 py-1 text-[12px] font-medium text-[#1A1A1A]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {/* Works */}
                    <div className="mt-4">
                      <p className="mb-2 text-[12px] font-medium tracking-[0.06em] text-[rgba(26,26,26,0.5)]">
                        代表作品
                      </p>
                      {master.works.map((w) => (
                        <p
                          key={w}
                          className="flex items-center gap-2 text-[14px] leading-[1.8] text-[rgba(26,26,26,0.7)]"
                        >
                          <span className="h-[4px] w-[4px] rounded-full bg-[#C9A96E]" />
                          {w}
                        </p>
                      ))}
                    </div>

                    {/* Note */}
                    <p className="mt-4 text-[12px] leading-[1.6] text-[#7A8B6E]">
                      {master.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Other masters */}
            <div className="mt-[40px] grid grid-cols-1 gap-4 sm:grid-cols-3">
              {otherMasters.map((m) => (
                <div
                  key={m.name}
                  className="rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[rgba(26,26,26,0.02)] p-5 transition-all duration-300 hover:shadow-[0_4px_16px_rgba(26,26,26,0.06)]"
                >
                  <h4 className="font-['Noto_Serif_SC',serif] text-[16px] font-semibold text-[#1A1A1A]">
                    {m.name}
                  </h4>
                  <span className="mt-1 inline-block rounded-full bg-[rgba(122,139,110,0.15)] px-3 py-0.5 text-[11px] text-[#7A8B6E]">
                    {m.title}
                  </span>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[rgba(26,26,26,0.5)]">
                    {m.specialty}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ======================================================== */}
          {/*  SECTION: 当代新貌 (DARK BG)                                */}
          {/* ======================================================== */}
          <section
            id="contemporary"
            className="bg-[#1A1A1A] px-[clamp(24px,5vw,80px)] py-[clamp(48px,8vh,128px)]"
          >
            <SectionTitle
              eyebrow="与时俱进"
              title="当代新貌"
              dark
              eyebrowColor="text-[#7A8B6E]"
            />

            {/* Featured story */}
            <div className="contemporary-featured flex flex-col gap-[40px] lg:flex-row">
              {/* Left - Image */}
              <div className="contemporary-img flex-[55]">
                <div className="overflow-hidden rounded-[20px] shadow-[0_16px_48px_rgba(0,0,0,0.3)]">
                  <img
                    src="/成都漆器厂.jpg"
                    alt="成都漆器工艺厂"
                    className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Right - Text */}
              <div className="contemporary-text flex-[45]">
                <h3 className="font-['Noto_Serif_SC',serif] text-[clamp(20px,2.5vw,28px)] font-semibold tracking-[0.04em] text-[#F5F0E8]">
                  成都漆器工艺厂——老厂焕新
                </h3>
                <p className="mt-2 text-[15px] leading-[1.7] text-[rgba(245,240,232,0.5)]">
                  始建于1954年，曾是轻工部漆器重点企业
                </p>
                <div className="mt-6 space-y-4">
                  <p className="text-[15px] leading-[1.8] text-[rgba(245,240,232,0.75)]">
                    2023年因建筑老化启动更新改造，2025年2月引入咖啡馆、小酒馆等年轻化业态。2025年10月茶馆正式入驻后，日均客流量达1500人，国庆期间漆器产品销量同比增长超50%。
                  </p>
                  <p className="text-[15px] leading-[1.8] text-[rgba(245,240,232,0.75)]">
                    李子柒曾来此学艺，让这座隐藏在巷子里的老厂重回公众视野。
                  </p>
                </div>

                {/* Stats */}
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {[
                    { num: '1954', label: '建厂年份' },
                    { num: '1500+', label: '日均客流' },
                    { num: '50%+', label: '销量增长' },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="font-['Playfair_Display',serif] text-[clamp(24px,3vw,32px)] font-semibold text-[#C9A96E]">
                        {s.num}
                      </div>
                      <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[rgba(245,240,232,0.5)]">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Experience offerings */}
            <div className="mt-[80px]">
              <h3 className="mb-8 font-['Noto_Serif_SC',serif] text-[clamp(20px,2.5vw,28px)] font-semibold tracking-[0.04em] text-[#F5F0E8]">
                体验项目
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {experiences.map((exp) => {
                  const Icon = exp.icon;
                  return (
                    <div
                      key={exp.name}
                      className="exp-card rounded-[12px] border border-[rgba(245,240,232,0.12)] bg-[rgba(245,240,232,0.05)] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-[rgba(245,240,232,0.08)]"
                    >
                      <Icon size={32} className="text-[#C9A96E]" />
                      <h4 className="mt-3 font-['Noto_Serif_SC',serif] text-[16px] font-semibold text-[#F5F0E8]">
                        {exp.name}
                      </h4>
                      <p className="mt-1 text-[13px] leading-[1.6] text-[rgba(245,240,232,0.5)]">
                        {exp.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
              <button className="mt-8 inline-flex items-center gap-2 rounded-[8px] bg-[#C41E3A] px-7 py-3 text-[15px] font-medium tracking-[0.04em] text-[#F5F0E8] shadow-[0_4px_16px_rgba(196,30,58,0.3)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#9A1830] active:scale-[0.98]">
                预约体验 <ArrowRight size={16} />
              </button>
            </div>

            {/* Tagline */}
            <div className="mt-[64px] rounded-[12px] border border-[rgba(245,240,232,0.12)] bg-[rgba(245,240,232,0.04)] p-6 text-center">
              <p className="text-[14px] font-medium tracking-[0.06em] text-[rgba(245,240,232,0.6)]">
                漆艺传承 + 日咖夜酒 + 研学体验 + 文创零售
              </p>
            </div>
          </section>

          {/* ======================================================== */}
          {/*  SECTION: 精品赏析 · 360° Gallery                            */}
          {/* ======================================================== */}
          <section
            id="gallery"
            className="bg-[#FAF7F0] px-[clamp(24px,5vw,80px)] py-[clamp(48px,8vh,128px)]"
          >
            <SectionTitle
              eyebrow="精品赏析"
              title="360°数字展厅"
              subtitle="沉浸式欣赏成都漆器代表作品"
            />

            {/* 360° Viewer Placeholder */}
            <div className="viewer-360 relative mb-[64px] flex h-[40vh] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-[#1A1A1A] md:h-[60vh]">
              {/* Rotating ring */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <svg
                  width="200"
                  height="200"
                  viewBox="0 0 200 200"
                  className="animate-[spin_20s_linear_infinite]"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#C9A96E"
                    strokeWidth="1"
                    strokeDasharray="8 8"
                    opacity="0.5"
                  />
                </svg>
              </div>
              <h3 className="font-['Noto_Serif_SC',serif] text-[clamp(24px,3vw,36px)] font-semibold text-[#F5F0E8]">
                360° 互动展厅
              </h3>
              <p className="mt-3 text-[15px] text-[rgba(245,240,232,0.5)]">
                拖动旋转 · 缩放细节 · 沉浸式观赏
              </p>
              <button className="mt-6 inline-flex items-center gap-2 rounded-[8px] border-[1.5px] border-[#F5F0E8] bg-transparent px-7 py-3 text-[15px] font-medium tracking-[0.04em] text-[#F5F0E8] transition-all duration-300 hover:bg-[#F5F0E8] hover:text-[#1A1A1A]">
                进入展厅 <ArrowRight size={16} />
              </button>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-3">
              {galleryData.map((item) => (
                <div
                  key={item.title}
                  className="gallery-card group overflow-hidden rounded-[12px] border border-[rgba(26,26,26,0.08)] bg-[#F5F0E8] shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-all duration-350 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
                >
                  <div className="h-[300px] w-full overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-['Noto_Serif_SC',serif] text-[16px] font-semibold tracking-[0.03em] text-[#1A1A1A]">
                      {item.title}
                    </h4>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className="rounded-full px-3 py-0.5 text-[11px] font-medium"
                        style={{
                          backgroundColor:
                            item.technique === '雕银丝光'
                              ? 'rgba(196,30,58,0.1)'
                              : item.technique === '雕花填彩'
                                ? 'rgba(44,95,124,0.1)'
                                : item.technique === '雕漆隐花'
                                  ? 'rgba(122,139,110,0.15)'
                                  : item.technique === '拉刀针刻'
                                    ? 'rgba(201,169,110,0.15)'
                                    : 'rgba(26,26,26,0.06)',
                          color:
                            item.technique === '雕银丝光'
                              ? '#C41E3A'
                              : item.technique === '雕花填彩'
                                ? '#2C5F7C'
                                : item.technique === '雕漆隐花'
                                  ? '#7A8B6E'
                                  : item.technique === '拉刀针刻'
                                    ? '#C9A96E'
                                    : '#1A1A1A',
                        }}
                      >
                        {item.technique}
                      </span>
                      <span className="text-[12px] text-[rgba(26,26,26,0.5)]">
                        {item.artist}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* ============================================================ */}
      {/*  SCROLL TO TOP BUTTON                                         */}
      {/* ============================================================ */}
      <ScrollToTop />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SCROLL TO TOP COMPONENT                                            */
/* ------------------------------------------------------------------ */
function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-6 z-50 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#C41E3A] text-[#F5F0E8] shadow-[0_4px_16px_rgba(196,30,58,0.3)] transition-all duration-300 hover:scale-110 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
      aria-label="回到顶部"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  );
}
