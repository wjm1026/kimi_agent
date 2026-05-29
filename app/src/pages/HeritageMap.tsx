import { useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Mountain,
  Waves,
  Merge,
  Trophy,
  Lightbulb,
  Key,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
interface TimelineItem {
  title: string;
  location: string;
  date: string;
  body: string;
  treasure?: string;
  image?: string;
  connection?: { type: 'lightbulb' | 'key'; text: string };
  isDiamond?: boolean;
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const yangtzeItems: TimelineItem[] = [
  {
    title: '大漆曙光',
    location: '浙江·跨湖桥·河姆渡',
    date: '约8300年前',
    body: '跨湖桥漆弓（约8200年前）与河姆渡朱漆木碗（约7000年前）标志着中国漆器文明的黎明。长江下游的先人们克服生漆之毒烈，为世界留下了最早的漆器实物。',
    image: '/跨湖桥漆弓.jpg',
    treasure: '镇点之宝：跨湖桥漆弓',
  },
  {
    title: '良渚瑰宝',
    location: '浙江·良渚',
    date: '约5300年前',
    body: '良渚文化漆器种类丰富，总数超100件。新出现以漆为黏合剂的玉石镶嵌工艺，领先于其他地区。',
    image: '/河姆渡朱漆木碗.jpg',
    treasure: '良渚嵌玉漆器',
    connection: { type: 'lightbulb', text: '玉石镶嵌为后世成都"嵌玉片漆木器"工艺前身' },
  },
  {
    title: '楚漆华章',
    location: '湖北·荆州·随州',
    date: '战国·约2400年前',
    body: '楚国漆器瑰丽奇巧，曾侯乙墓出土2000多件漆器。虎座鸟架鼓成为楚地标志，猪形酒具盒展现生活情趣。',
    image: '/虎座鸟架鼓.jpg',
    treasure: '虎座鸟架鼓、猪形酒具盒',
    connection: { type: 'lightbulb', text: '成都商业街船棺漆器早于江陵楚漆，蜀楚交流密切' },
  },
  {
    title: '秦汉鼎盛',
    location: '湖南·长沙 / 江苏·扬州',
    date: '汉代·约2100年前',
    body: '马王堆汉墓漆器轰动世界，多件器身可见"成市草"铭文，证明由成都官府作坊所制——这是成都漆器远销长江中下游的关键考古证据。',
    image: '/马王堆云纹漆钫.jpg',
    treasure: "马王堆云纹漆钫（'成市草'铭文）",
    connection: { type: 'key', text: '关键证据：成都漆器远销长江中下游！' },
  },
  {
    title: '徽州髹韵',
    location: '安徽·黄山',
    date: '宋至明清',
    body: '徽州漆器髹饰技艺列入国家级非遗，以犀皮漆闻名。甘而可成功复原菠萝漆技艺，再现千年光彩。',
    image: '/福州脱胎漆器.jpg',
    treasure: '甘而可菠萝漆作品',
    connection: { type: 'lightbulb', text: '长江中下游与上游技艺的传承对话' },
  },
  {
    title: '福州脱胎',
    location: '福建·福州',
    date: '清至今',
    body: '福州脱胎漆器，中国四大漆器之一。郭沫若赞"天下谅无双，人间疑独绝"。其"脱胎"技法以轻巧坚韧闻名于世。',
    image: '/福州脱胎漆器.jpg',
    treasure: '福州脱胎漆器精品',
    connection: { type: 'lightbulb', text: '与成都漆器并称"中国四大漆器"' },
  },
];

const yellowRiverItems: TimelineItem[] = [
  {
    title: '源起之地',
    location: '青海·三江源',
    date: '文明起点',
    body: '黄河发源于巴颜喀拉山，中华文明的重要摇篮。这里是黄河流域漆器文化的象征性起点。',
    isDiamond: true,
  },
  {
    title: '天水雕填',
    location: '甘肃·天水',
    date: '周秦至近现代',
    body: '天水雕填漆器，黄河流域漆艺重镇。关中—天水区域是中华文明重要源头，周秦汉唐留下丰富漆文化遗存。',
    image: '/天水雕填漆器.jpg',
    treasure: '天水雕填漆器',
    connection: { type: 'lightbulb', text: '蜀道北线连接成都与关中，技艺交流通道' },
  },
  {
    title: '关中漆脉',
    location: '陕西·西安·凤翔',
    date: '周秦汉唐',
    body: '关中、宝鸡、天水一线有悠久漆器生产历史。唐代金银平脱工艺在此成熟，后经蜀道传入成都。',
    treasure: '唐代金银平脱铜镜',
    connection: { type: 'key', text: "唐金银平脱传至成都发展为'雕银丝光'" },
  },
  {
    title: '平遥推光',
    location: '山西·平遥',
    date: '唐至今·4200年',
    body: "中国四大漆器之一，以手掌推光和描金彩绘技艺著称。2006年列入首批国家级非遗。山西被尊称为'漆文化的故乡'。",
    image: '/平遥推光漆器.jpg',
    treasure: '平遥推光漆器',
    connection: { type: 'lightbulb', text: '与成都漆器并列四大漆器' },
  },
  {
    title: '绛州剔犀',
    location: '山西·新绛',
    date: '唐至今',
    body: '绛州剔犀，国家级非遗，唯一保护单位为黄河云雕工艺厂。层层漆色交替堆叠后雕刻，断面呈现云纹图案。',
    treasure: '剔犀云纹漆器',
    connection: { type: 'lightbulb', text: '黄河流域雕刻传统与成都雕漆的呼应' },
  },
  {
    title: '野王紵器',
    location: '河南·沁阳',
    date: '汉至今',
    body: '野王紵器制作技艺，汉代夹纻胎工艺的珍贵传承。夹纻胎技术以麻布层层裱糊成型，轻盈而坚固。',
    treasure: '野王紵器',
    connection: { type: 'lightbulb', text: '夹纻胎技术南北共通' },
  },
  {
    title: '北京雕漆',
    location: '北京',
    date: '元明清',
    body: '北京雕漆（剔红），皇家气派，国家级非遗。以层层堆漆后深雕见长，色泽纯正，构图严谨。',
    treasure: '元代剔红圆盒',
    connection: { type: 'lightbulb', text: '与成都漆艺各擅胜场' },
  },
];

type TabId = 'yangtze' | 'yellow' | 'chengdu';

const tabs: { id: TabId; label: string; icon: typeof Mountain; color: string; colorLight: string }[] = [
  { id: 'yangtze', label: '长江轴线', icon: Mountain, color: '#2C5F7C', colorLight: '#4A8FAD' },
  { id: 'yellow', label: '黄河轴线', icon: Waves, color: '#C4A35A', colorLight: '#D4B76A' },
  { id: 'chengdu', label: '交汇枢纽', icon: Merge, color: '#C41E3A', colorLight: '#9A1830' },
];

/* ------------------------------------------------------------------ */
/*  AnimatedMiniRivers — isolated GSAP component                     */
/* ------------------------------------------------------------------ */
function AnimatedMiniRivers() {
  const blueRef = useRef<SVGPathElement>(null);
  const goldRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    if (blueRef.current) {
      gsap.to(blueRef.current, {
        strokeDashoffset: -40,
        duration: 4,
        ease: 'none',
        repeat: -1,
      });
    }
    if (goldRef.current) {
      gsap.to(goldRef.current, {
        strokeDashoffset: -40,
        duration: 4,
        ease: 'none',
        repeat: -1,
        delay: 0.5,
      });
    }
  });

  return (
    <svg width="280" height="40" viewBox="0 0 280 40" className="mx-auto">
      <path
        ref={blueRef}
        d="M 0 12 Q 70 0, 140 12 T 280 12"
        fill="none"
        stroke="#2C5F7C"
        strokeWidth="2"
        strokeDasharray="8 6"
      />
      <path
        ref={goldRef}
        d="M 0 28 Q 70 40, 140 28 T 280 28"
        fill="none"
        stroke="#C4A35A"
        strokeWidth="2"
        strokeDasharray="8 6"
      />
      <circle cx="270" cy="12" r="3" fill="#2C5F7C" opacity="0.8" />
      <circle cx="270" cy="28" r="3" fill="#C4A35A" opacity="0.8" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  TimelineCard                                                       */
/* ------------------------------------------------------------------ */
function TimelineCard({
  item,
  accentColor,
}: {
  item: TimelineItem;
  accentColor: string;
}) {
  return (
    <div className="bg-[#F5F0E8] border border-[rgba(26,26,26,0.08)] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(26,26,26,0.04)] hover:shadow-[0_8px_32px_rgba(26,26,26,0.08)] hover:-translate-y-1 transition-all duration-350 max-w-[440px]">
      {item.image && (
        <div className="w-full h-[200px] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-5">
        <h3
          className="text-[clamp(24px,2.5vw,36px)] leading-[1.3] tracking-[0.04em] text-[#1A1A1A] font-semibold mb-1"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          {item.title}
        </h3>
        <p className="text-[12px] uppercase tracking-[0.12em] text-[#7A8B6E] mb-3">
          {item.location}
        </p>
        <p className="text-[14px] leading-[1.7] tracking-[0.02em] text-[rgba(26,26,26,0.75)] mb-3">
          {item.body}
        </p>
        {item.treasure && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[rgba(201,169,110,0.15)] text-[#C9A96E] text-[12px] font-medium tracking-[0.02em] mb-3">
            <Trophy size={13} />
            {item.treasure}
          </div>
        )}
        {item.connection && (
          <div
            className="mt-3 p-3 rounded-[8px] text-[13px] leading-[1.6] flex items-start gap-2"
            style={{
              backgroundColor:
                item.connection.type === 'key'
                  ? 'rgba(196,30,58,0.08)'
                  : `${accentColor}15`,
              color: item.connection.type === 'key' ? '#C41E3A' : accentColor,
            }}
          >
            {item.connection.type === 'key' ? (
              <Key size={14} className="shrink-0 mt-0.5" />
            ) : (
              <Lightbulb size={14} className="shrink-0 mt-0.5" />
            )}
            <span>{item.connection.text}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  TimelineSection — scroll-animated timeline (GSAP only)           */
/* ------------------------------------------------------------------ */
function TimelineSection({
  items,
  lineColor,
}: {
  items: TimelineItem[];
  lineColor: string;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
            delay: i % 2 === 0 ? 0 : 0.1,
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef} className="relative">
      {/* Vertical timeline line — desktop left side */}
      <div
        className="hidden lg:block absolute left-[8px] top-0 bottom-0 w-[3px]"
        style={{ backgroundColor: lineColor }}
      />
      {/* Mobile centered */}
      <div
        className="lg:hidden absolute left-[15px] top-0 bottom-0 w-[3px]"
        style={{ backgroundColor: lineColor }}
      />

      <div className="space-y-12 lg:space-y-16">
        {items.map((item, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div
              key={i}
              ref={(el) => { itemRefs.current[i] = el; }}
              className={`relative flex flex-col lg:flex-row items-start gap-6 ${
                isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Node marker */}
              <div className="absolute left-0 lg:left-0 top-1 z-[2]">
                {item.isDiamond ? (
                  <div
                    className="w-5 h-5 rotate-45"
                    style={{ backgroundColor: lineColor }}
                  />
                ) : (
                  <div
                    className="w-5 h-5 rounded-full border-4 border-[#F5F0E8]"
                    style={{ backgroundColor: lineColor }}
                  />
                )}
              </div>

              {/* Date label */}
              <div
                className={`ml-10 lg:ml-0 lg:w-[120px] shrink-0 ${
                  isLeft ? 'lg:text-right lg:pr-8' : 'lg:text-left lg:pl-8'
                }`}
              >
                <span
                  className="text-[14px] font-medium"
                  style={{ color: lineColor, fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {item.date}
                </span>
              </div>

              {/* Card */}
              <div className="ml-10 lg:ml-0 flex-1">
                <TimelineCard item={item} accentColor={lineColor} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ConvergenceOrb — pulsing rings (CSS animation only)              */
/* ------------------------------------------------------------------ */
function ConvergenceOrb() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Pulsing rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="absolute w-[200px] h-[200px] rounded-full border-2 border-[#C41E3A] animate-ping"
          style={{ animationDuration: '2.5s', animationIterationCount: 'infinite' }}
        />
        <div
          className="absolute w-[200px] h-[200px] rounded-full border border-[#C9A96E] animate-ping"
          style={{ animationDuration: '2.5s', animationDelay: '0.8s', animationIterationCount: 'infinite' }}
        />
        <div
          className="absolute w-[200px] h-[200px] rounded-full border border-[#2C5F7C] animate-ping"
          style={{ animationDuration: '2.5s', animationDelay: '1.6s', animationIterationCount: 'infinite', opacity: 0.3 }}
        />
      </div>
      {/* Main orb */}
      <div
        className="relative w-[200px] h-[200px] rounded-full"
        style={{
          background: 'radial-gradient(circle, #C41E3A 0%, #9A1830 70%)',
          boxShadow: '0 0 60px rgba(196, 30, 58, 0.4)',
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main HeritageMap page                                              */
/* ------------------------------------------------------------------ */
export default function HeritageMap() {
  const [activeTab, setActiveTab] = useState<TabId>('yangtze');
  const pageRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubRef = useRef<HTMLParagraphElement>(null);

  const setActiveTabCb = useCallback((tab: TabId) => setActiveTab(tab), []);

  /* ---- Hero animations ---- */
  useGSAP(
    () => {
      if (heroTitleRef.current) {
        const chars = heroTitleRef.current.querySelectorAll('.hero-char');
        gsap.fromTo(
          chars,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, stagger: 0.03, duration: 0.8, ease: 'expo.out' }
        );
      }
      if (heroSubRef.current) {
        gsap.fromTo(
          heroSubRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.5, ease: 'expo.out' }
        );
      }
    },
    { scope: pageRef }
  );

  const heroTitle = '双线串珠';

  const currentTab = tabs.find((t) => t.id === activeTab)!;

  return (
    <div ref={pageRef} className="w-full">
      {/* ==================== HERO ==================== */}
      <section className="relative w-full min-h-[45vh] bg-[#1A1A1A] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'url(/hero-river-scroll.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: 'url(/ink-wash-overlay.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 text-center px-6 py-16">
          <p className="text-[12px] uppercase tracking-[0.15em] text-[#7A8B6E] mb-4">
            江河文脉
          </p>
          <h1
            ref={heroTitleRef}
            className="text-[clamp(48px,6vw,96px)] leading-[1.1] tracking-[0.08em] text-[#F5F0E8] font-bold mb-6"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            {heroTitle.split('').map((ch, i) => (
              <span key={i} className="hero-char inline-block">
                {ch}
              </span>
            ))}
          </h1>
          <p
            ref={heroSubRef}
            className="text-[clamp(18px,2vw,28px)] leading-[1.6] tracking-[0.12em] text-[rgba(245,240,232,0.7)] max-w-[600px] mx-auto opacity-0"
          >
            从长江源头到黄河入海口，沿两条母亲河顺流而下，串联沿途漆器产地，构建一张大漆文化水系图
          </p>
          <div className="mt-8">
            <AnimatedMiniRivers />
          </div>
        </div>
      </section>

      {/* ==================== TAB BAR ==================== */}
      <div
        className="sticky top-0 z-40 h-14 border-b border-[rgba(26,26,26,0.08)] flex items-center justify-center gap-2 sm:gap-8"
        style={{
          background: 'rgba(245, 240, 232, 0.95)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTabCb(tab.id)}
              className="relative flex items-center gap-2 px-4 py-2 text-[15px] tracking-[0.02em] transition-all duration-250"
              style={{
                color: isActive ? tab.color : 'rgba(26, 26, 26, 0.6)',
                fontWeight: isActive ? 500 : 400,
              }}
            >
              <Icon size={20} />
              <span className="hidden sm:inline">{tab.label}</span>
              {isActive && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  style={{ backgroundColor: tab.color }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ==================== TAB CONTENT ==================== */}
      <div className="w-full bg-[#F5F0E8]" style={{ padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)' }}>
        <div className="max-w-[1400px] mx-auto">
          {/* ====== Yangtze Tab ====== */}
          {activeTab === 'yangtze' && (
            <div>
              <div className="text-center mb-12">
                <h2
                  className="text-[clamp(32px,4vw,56px)] leading-[1.2] tracking-[0.06em] font-semibold mb-3"
                  style={{ color: currentTab.color, fontFamily: "'Noto Serif SC', serif" }}
                >
                  长江流域
                </h2>
                <p className="text-[clamp(18px,2vw,28px)] leading-[1.6] tracking-[0.12em] text-[rgba(26,26,26,0.6)] mb-4">
                  跨越八千年的美学史诗
                </p>
                <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.6)] italic max-w-[560px] mx-auto">
                  从新石器时代的跨湖桥到秦汉的马王堆，长江流域书写着中国漆器最完整的发展序列
                </p>
              </div>
              <TimelineSection items={yangtzeItems} lineColor="#2C5F7C" />
            </div>
          )}

          {/* ====== Yellow River Tab ====== */}
          {activeTab === 'yellow' && (
            <div>
              <div className="text-center mb-12">
                <h2
                  className="text-[clamp(32px,4vw,56px)] leading-[1.2] tracking-[0.06em] font-semibold mb-3"
                  style={{ color: currentTab.color, fontFamily: "'Noto Serif SC', serif" }}
                >
                  黄河流域
                </h2>
                <p className="text-[clamp(18px,2vw,28px)] leading-[1.6] tracking-[0.12em] text-[rgba(26,26,26,0.6)] mb-4">
                  黄土高原上的漆文化故乡
                </p>
                <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.6)] italic max-w-[560px] mx-auto">
                  山西凭借黄河的恩赐，被尊称为"漆文化的故乡"。关中—天水区域，周秦汉唐留下了丰富的漆文化遗存。
                </p>
              </div>
              <TimelineSection items={yellowRiverItems} lineColor="#C4A35A" />
            </div>
          )}

          {/* ====== Chengdu Hub Tab ====== */}
          {activeTab === 'chengdu' && <ChengduHubSection />}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ChengduHubSection — separated to avoid mixing GSAP & React state  */
/* ------------------------------------------------------------------ */
function ChengduHubSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: i * 0.15,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef}>
      {/* Section header */}
      <div className="text-center mb-12">
        <h2
          className="text-[clamp(48px,6vw,96px)] leading-[1.1] tracking-[0.08em] text-[#C41E3A] font-bold"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          交汇枢纽
        </h2>
        <p className="text-[clamp(24px,2.5vw,36px)] leading-[1.3] tracking-[0.04em] text-[#1A1A1A] font-semibold mt-4 mb-6">
          成都——两条文化线路的交汇点
        </p>
        {/* Converging lines */}
        <svg width="200" height="40" viewBox="0 0 200 40" className="mx-auto">
          <line x1="0" y1="35" x2="100" y2="20" stroke="#2C5F7C" strokeWidth="2" />
          <line x1="200" y1="35" x2="100" y2="20" stroke="#C4A35A" strokeWidth="2" />
          <circle cx="100" cy="20" r="6" fill="#C41E3A" />
        </svg>
      </div>

      {/* Convergence orb */}
      <div className="flex flex-col items-center mb-16">
        <ConvergenceOrb />
        <p
          className="mt-8 text-[clamp(24px,2.5vw,36px)] text-[#C41E3A] font-semibold tracking-[0.04em]"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          成都漆器·七千年大漆之枢
        </p>
      </div>

      {/* Three connection threads */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
        {/* Thread 1 — Yangtze */}
        <div
          ref={(el) => { cardRefs.current[0] = el; }}
          className="bg-[#F5F0E8] border border-[rgba(26,26,26,0.08)] rounded-[12px] overflow-hidden relative"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2C5F7C]" />
          <div className="p-6 pl-7">
            <div className="flex items-center gap-2 mb-3">
              <Waves size={18} className="text-[#2C5F7C]" />
              <h4 className="text-[clamp(18px,1.8vw,24px)] text-[#1A1A1A] font-semibold tracking-[0.03em]">
                顺流而下的漆器之路
              </h4>
            </div>
            <p className="text-[16px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.75)] mb-4">
              成都漆器沿长江水道东传——考古实证：长沙马王堆汉墓出土漆器器身可见"成市草"戳记，表明由成都官府作坊所制。成都商业街船棺漆器"早于湖北江陵一带所出战国中期及晚期的楚国漆器"，证实成都漆艺对长江中下游的辐射影响。
            </p>
            <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[#2C5F7C] italic">
              "成市草"——成都制造的千年印记
            </p>
          </div>
        </div>

        {/* Thread 2 — Yellow River */}
        <div
          ref={(el) => { cardRefs.current[1] = el; }}
          className="bg-[#F5F0E8] border border-[rgba(26,26,26,0.08)] rounded-[12px] overflow-hidden relative"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C4A35A]" />
          <div className="p-6 pl-7">
            <div className="flex items-center gap-2 mb-3">
              <Mountain size={18} className="text-[#C4A35A]" />
              <h4 className="text-[clamp(18px,1.8vw,24px)] text-[#1A1A1A] font-semibold tracking-[0.03em]">
                蜀道北通的技艺之桥
              </h4>
            </div>
            <p className="text-[16px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.75)] mb-4">
              四川盛产生漆和朱砂，为成都漆艺的发展提供了得天独厚的条件。蜀道连接成都与关中，唐代金银平脱工艺沿此路线传入成都，并在成都发展为独具特色的"雕银丝光"技艺。
            </p>
            <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[#C4A35A] italic">
              雕银丝光——将漆与金属的结合推向新高度
            </p>
          </div>
        </div>

        {/* Thread 3 — Hub itself */}
        <div
          ref={(el) => { cardRefs.current[2] = el; }}
          className="bg-[#F5F0E8] border border-[rgba(26,26,26,0.08)] rounded-[12px] overflow-hidden relative"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C41E3A]" />
          <div className="p-6 pl-7">
            <div className="flex items-center gap-2 mb-3">
              <Merge size={18} className="text-[#C41E3A]" />
              <h4 className="text-[clamp(18px,1.8vw,24px)] text-[#1A1A1A] font-semibold tracking-[0.03em]">
                中国漆艺最早的发源地之一
              </h4>
            </div>
            <p className="text-[16px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.75)] mb-4">
              成都漆艺发轫于商周，发展于战国，兴盛于汉代，经三国、历唐宋、跨明清，绵延至今。金沙遗址出土的漆器残片跨越三千余年仍旧纹饰斑斓；三星堆祭祀坑出土的雕花木漆器碗残片是四川地区最早的漆器实物。
            </p>
            <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[#C41E3A] italic">
              "历经数千年，但仍是光洁如新、亮可鉴人"
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA band */}
      <div className="w-full bg-[#C41E3A] rounded-[12px] py-10 px-6 text-center">
        <h3
          className="text-[clamp(24px,2.5vw,36px)] leading-[1.3] tracking-[0.04em] text-[#F5F0E8] font-semibold mb-6"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          穿越八千年的江河对话，成都正在最中心
        </h3>
        <a
          href="#/chengdu-art"
          className="inline-block px-7 py-3 border-[1.5px] border-[#F5F0E8] text-[#F5F0E8] rounded-[8px] text-[16px] tracking-[0.04em] font-medium hover:bg-[#F5F0E8] hover:text-[#1A1A1A] transition-all duration-300"
        >
          进入成都髹艺专题 →
        </a>
      </div>
    </div>
  );
}
