import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';
import { Waves, PenTool, MapPin, ArrowRight, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════ Data ═══════════════ */

const yangtzeNodes = [
  { x: 12, y: 30, name: '跨湖桥', dynasty: '距今约8200年', desc: '漆弓出土，大漆之源' },
  { x: 22, y: 22, name: '河姆渡', dynasty: '距今约7000年', desc: '朱漆木碗，最早的漆器' },
  { x: 35, y: 28, name: '良渚', dynasty: '新石器时代', desc: '髹漆工艺初成体系' },
  { x: 46, y: 48, name: '成都', dynasty: '自战国至今', desc: '漆器之枢，三雕一刻', isHub: true },
  { x: 58, y: 62, name: '荆州', dynasty: '春秋战国', desc: '楚式漆艺，瑰丽奇绝' },
  { x: 72, y: 55, name: '扬州', dynasty: '汉唐至今', desc: '剔红漆器，名扬天下' },
  { x: 88, y: 75, name: '福州', dynasty: '唐代至今', desc: '脱胎漆器，轻巧坚牢' },
];

const yellowRiverNodes = [
  { x: 18, y: 18, name: '天水', dynasty: '秦汉', desc: '雕填漆器，西北瑰宝' },
  { x: 32, y: 15, name: '西安', dynasty: '周秦汉唐', desc: '宫廷漆艺，礼仪之器' },
  { x: 44, y: 22, name: '平遥', dynasty: '明清', desc: '推光漆器，镜花水月' },
  { x: 56, y: 30, name: '新绛', dynasty: '宋元', desc: '云雕漆器，层层叠叠' },
  { x: 74, y: 35, name: '北京', dynasty: '元明清', desc: '皇家漆器，集大成者' },
];

const chengduWorks = [
  { src: '/chengdu-works-waterfall-01.jpg', caption: '朱红雕锡丝光凤纹宝盝盒', technique: '雕银丝光', tall: true },
  { src: '/chengdu-works-waterfall-02.jpg', caption: '雕花填彩漆盘', technique: '雕花填彩', tall: false },
  { src: '/chengdu-works-waterfall-03.jpg', caption: '雕漆隐花云气纹漆钫', technique: '雕漆隐花', tall: true },
  { src: '/chengdu-works-waterfall-04.jpg', caption: '拉刀针刻精微纹样', technique: '拉刀针刻', tall: false },
  { src: '/chengdu-works-waterfall-05.jpg', caption: '当代漆艺雕塑·生命', technique: '综合技艺', tall: true },
  { src: '/chengdu-works-waterfall-06.jpg', caption: '龙纹漆屏风', technique: '综合技艺', tall: false },
];

const newsItems = [
  { category: '产业', date: '2025.06', title: '成都漆器工艺厂2025年全面焕新：日均客流1500人', excerpt: '经过一年多的改造升级，成都漆器工艺厂于2025年初重新开放，融合展示、体验、文创销售等多功能于一体。' },
  { category: '传承', date: '2025.05', title: '李子柒访学成都漆器厂：传统工艺遇见千万流量', excerpt: '知名短视频创作者李子柒专程到访成都漆器工艺厂，向国家级非遗传承人学习三雕一刻技艺。' },
  { category: '展览', date: '2025.04', title: '江河髹韵特展在金沙遗址博物馆开幕', excerpt: '汇集长江与黄河流域百余件精品漆器，展现中国大漆文化七千年辉煌历程。' },
];

/* ═══════════════ Hero Section ═══════════════ */

function RiverNode({ node, color, index, progress }: {
  node: typeof yangtzeNodes[0];
  color: string;
  ringColor: string;
  index: number;
  progress: number;
}) {
  const threshold = 0.2 + (index / (yangtzeNodes.length - 1)) * 0.4;
  const isActive = progress >= threshold;
  const isHub = node.isHub;

  if (!isActive && !isHub) return null;

  const effectiveProgress = isHub
    ? Math.max(0, (progress - 0.4) / 0.3)
    : Math.min(1, (progress - threshold) / 0.08);

  if (effectiveProgress <= 0) return null;

  return (
    <div
      className="absolute flex flex-col items-center"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        transform: `translate(-50%, -50%) scale(${Math.min(1, effectiveProgress)})`,
        opacity: effectiveProgress,
        zIndex: isHub ? 20 : 10,
      }}
    >
      {isHub && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="absolute h-8 w-8 animate-pulse-ring rounded-full border-2 border-cinnabar" style={{ animationDelay: '0s' }} />
          <span className="absolute h-8 w-8 animate-pulse-ring rounded-full border-2 border-cinnabar" style={{ animationDelay: '0.6s' }} />
          <span className="absolute h-8 w-8 animate-pulse-ring rounded-full border-2 border-cinnabar" style={{ animationDelay: '1.2s' }} />
        </div>
      )}
      <div
        className="relative rounded-full"
        style={{
          width: isHub ? '32px' : '12px',
          height: isHub ? '32px' : '12px',
          backgroundColor: isHub ? '#C41E3A' : color,
          border: isHub ? '3px solid #C41E3A' : `2px solid ${color}`,
          boxShadow: isHub
            ? '0 0 20px rgba(196, 30, 58, 0.6), 0 0 40px rgba(196, 30, 58, 0.3)'
            : `0 0 8px ${color}80`,
        }}
      >
        {isHub && (
          <div className="absolute inset-1 rounded-full" style={{ backgroundColor: '#C41E3A' }} />
        )}
      </div>
      {isHub && effectiveProgress > 0.5 && (
        <div
          className="mt-3 whitespace-nowrap text-center"
          style={{
            opacity: Math.min(1, (effectiveProgress - 0.5) * 2),
            transform: `translateY(${Math.max(0, 10 - effectiveProgress * 10)}px)`,
            transition: 'all 0.3s ease-out',
          }}
        >
          <p className="font-serif text-h4 font-semibold text-cinnabar">成都漆器</p>
          <p className="text-body-sm text-rice-white/90">七千年大漆之枢</p>
          <div className="mx-auto mt-1 h-0.5 w-12 bg-gold" />
        </div>
      )}
      {!isHub && effectiveProgress > 0.8 && (
        <div
          className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-card bg-rice-white/95 px-3 py-2 shadow-lg"
          style={{
            opacity: Math.min(1, (effectiveProgress - 0.8) * 5),
            border: '1px solid var(--border-light)',
          }}
        >
          <p className="font-serif text-h4 font-semibold text-ink-black">{node.name}</p>
          <p className="text-caption text-sage-green">{node.dynasty}</p>
          <p className="text-body-sm text-ink-black/70">{node.desc}</p>
        </div>
      )}
    </div>
  );
}

function HeroSection() {
  const containerRef = useRef<SVGSVGElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useGSAP(() => {
    if (!sectionRef.current || !containerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 0.8,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      },
    });

    // Phase 1: River lines draw (0→0.2)
    tl.fromTo(
      '#yangtze-path',
      { strokeDashoffset: 2000 },
      { strokeDashoffset: 0, ease: 'none' },
      0
    );
    tl.fromTo(
      '#yellow-river-path',
      { strokeDashoffset: 2000 },
      { strokeDashoffset: 0, ease: 'none' },
      0
    );

    // Phase 2-3: Tagline reveal (0.7→1.0)
    tl.fromTo(
      '#hero-tagline',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, ease: 'power2.out' },
      0.7
    );

    return () => { tl.kill(); };
  }, { scope: sectionRef });

  const riverOpacity = Math.min(1, progress / 0.15);
  const taglineOpacity = progress > 0.75 ? Math.min(1, (progress - 0.75) / 0.15) : 0;
  const taglineY = progress > 0.75 ? Math.max(0, 20 - (progress - 0.75) * 200) : 20;

  return (
    <section ref={sectionRef} className="relative h-[100dvh] w-full overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/hero-river-scroll.jpg)' }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-ink-black/30" />

      {/* SVG River paths */}
      <svg
        ref={containerRef}
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="riverBlueGlow">
            <feDropShadow dx="0" dy="0" stdDeviation="0.8" floodColor="#2C5F7C" floodOpacity="0.6" />
          </filter>
          <filter id="loessGoldGlow">
            <feDropShadow dx="0" dy="0" stdDeviation="0.8" floodColor="#C4A35A" floodOpacity="0.5" />
          </filter>
        </defs>
        <path
          id="yangtze-path"
          d="M 8 35 Q 20 25 35 30 Q 45 35 50 50 Q 55 60 72 55 Q 85 50 92 75"
          fill="none"
          stroke="#2C5F7C"
          strokeWidth="0.3"
          strokeLinecap="round"
          strokeDasharray="2000"
          strokeDashoffset="2000"
          filter="url(#riverBlueGlow)"
          style={{ opacity: riverOpacity }}
        />
        <path
          id="yellow-river-path"
          d="M 15 18 Q 25 15 35 22 Q 45 30 50 50 Q 55 65 72 35 Q 80 30 88 38"
          fill="none"
          stroke="#C4A35A"
          strokeWidth="0.3"
          strokeLinecap="round"
          strokeDasharray="2000"
          strokeDashoffset="2000"
          filter="url(#loessGoldGlow)"
          style={{ opacity: riverOpacity }}
        />
      </svg>

      {/* River nodes */}
      <div className="absolute inset-0">
        {yangtzeNodes.map((node, i) => (
          <RiverNode
            key={`yz-${node.name}`}
            node={node}
            color="#2C5F7C"
            ringColor="#4A8FAD"
            index={i}
            progress={progress}
          />
        ))}
        {yellowRiverNodes.map((node, i) => (
          <RiverNode
            key={`hr-${node.name}`}
            node={node}
            color="#C4A35A"
            ringColor="#D4B76A"
            index={i}
            progress={progress}
          />
        ))}
      </div>

      {/* Tagline */}
      <div
        id="hero-tagline"
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
        }}
      >
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, rgba(26,26,26,0.4) 100%)',
          }}
        />
        <h1
          className="font-serif text-hero-title font-bold text-rice-white"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
        >
          江河髹韵
        </h1>
        <div className="mt-6 flex flex-col gap-2">
          <p
            className="text-hero-sub font-medium text-rice-white"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
          >
            一江一河，七千载髹光流转
          </p>
          <p
            className="text-hero-sub font-medium text-rice-white"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)', animationDelay: '0.3s' }}
          >
            一器一城，三百代匠心不息
          </p>
        </div>
        <Link
          to="/heritage"
          className="mt-8 flex items-center gap-2 rounded-pill px-6 py-3 text-body font-medium text-rice-white transition-all duration-300 hover:scale-105"
          style={{
            backgroundColor: 'rgba(196, 30, 58, 0.85)',
            border: '1px solid rgba(245, 240, 232, 0.3)',
            textDecoration: 'none',
          }}
        >
          探索大漆文化
          <ChevronRight size={18} />
        </Link>
      </div>

      {/* Bottom gradient transition */}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{
          background: 'linear-gradient(to top, rgba(245, 240, 232, 0.95) 0%, rgba(245, 240, 232, 0.3) 50%, transparent 100%)',
        }}
      />
    </section>
  );
}

/* ═══════════════ Entry Cards Section ═══════════════ */

const entryCards = [
  {
    title: '江河文脉',
    subtitle: '双线地图 · 顺流而下',
    cta: '开启溯源之旅',
    image: '/entry-card-heritage.jpg',
    overlay: 'rgba(44, 95, 124, 0.85)',
    icon: <Waves size={24} className="text-rice-white" />,
    link: '/heritage',
    featured: false,
  },
  {
    title: '成都髹艺',
    subtitle: '三雕一刻 · 匠心传承',
    cta: '探索成都漆艺',
    image: '/entry-card-chengdu.jpg',
    overlay: 'rgba(196, 30, 58, 0.85)',
    icon: <PenTool size={24} className="text-rice-white" />,
    link: '/chengdu-art',
    featured: true,
  },
  {
    title: '流域漆苑',
    subtitle: '沿河探索 · 产地巡礼',
    cta: '浏览流域漆苑',
    image: '/entry-card-basin.jpg',
    overlay: 'rgba(26, 26, 26, 0.85)',
    icon: <MapPin size={24} className="text-rice-white" />,
    link: '/basin-galleries',
    featured: false,
  },
];

function EntryCardsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll('.entry-card');
    gsap.fromTo(
      cards,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative noise-overlay w-full"
      style={{
        backgroundColor: '#F5F0E8',
        padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)',
      }}
    >
      <div className="mx-auto max-w-content">
        {/* Section title */}
        <div className="mb-space-2xl text-center">
          <p className="mb-4 text-caption font-medium uppercase tracking-[0.12em] text-sage-green">
            探索大漆世界
          </p>
          <h2 className="font-serif text-h2 font-semibold text-ink-black">
            三条路径，通往七千年髹光
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-12 bg-gold" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          {entryCards.map((card) => (
            <Link
              key={card.title}
              to={card.link}
              className="group entry-card relative block overflow-hidden rounded-card-lg no-underline"
              style={{
                height: 'clamp(360px, 40vw, 480px)',
                transform: card.featured ? 'translateY(-8px)' : 'none',
                boxShadow: card.featured
                  ? '0 0 0 2px #C9A96E, 0 8px 32px rgba(26, 26, 26, 0.12)'
                  : '0 4px 16px rgba(26, 26, 26, 0.08)',
              }}
            >
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.04]"
                style={{ backgroundImage: `url(${card.image})` }}
              />

              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, ${card.overlay} 0%, transparent 60%)`,
                }}
              />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="mb-3">{card.icon}</div>
                <h3 className="font-serif text-h3 font-semibold text-rice-white">
                  {card.title}
                </h3>
                <p className="mt-1 text-body-sm text-rice-white/80">{card.subtitle}</p>
                <span
                  className="mt-4 inline-flex items-center gap-2 rounded-btn border border-rice-white/50 px-4 py-2 text-body font-medium text-rice-white transition-all duration-300 group-hover:bg-rice-white group-hover:text-ink-black"
                >
                  {card.cta}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ Waterfall Gallery Section ═══════════════ */

function WaterfallSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll('.gallery-item');
    gsap.fromTo(
      items,
      { scale: 0.95, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{
        backgroundColor: '#FAF7F0',
        padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)',
      }}
    >
      <div className="mx-auto max-w-content">
        {/* Section title */}
        <div className="mb-space-2xl">
          <p className="mb-4 text-caption font-medium uppercase tracking-[0.12em] text-sage-green">
            成都漆器精选
          </p>
          <h2 className="font-serif text-h2 font-semibold text-ink-black">枢轴之光</h2>
          <div className="mt-4 h-0.5 w-12 bg-gold" />
          <p className="mt-4 max-w-[640px] text-body-lg text-ink-black/70">
            成都漆器以其精美华丽、富贵典雅闻名于世。以下作品代表了成都漆艺的最高水准——
          </p>
          <Link
            to="/chengdu-art"
            className="mt-4 inline-flex items-center gap-2 font-medium text-cinnabar no-underline transition-all hover:gap-3"
          >
            查看全部作品
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-5">
          {/* Left column (40%) */}
          <div className="flex flex-col gap-space-md md:col-span-2">
            {chengduWorks.filter((_, i) => i % 2 === 0).map((work, i) => (
              <div
                key={work.caption}
                className={`gallery-item group relative overflow-hidden rounded-card ${i === 1 ? 'h-[260px]' : 'h-[380px]'}`}
              >
                <img
                  src={work.src}
                  alt={work.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink-black/50 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <h4 className="px-4 text-center font-serif text-h4 font-semibold text-rice-white">
                    {work.caption}
                  </h4>
                  <span
                    className="mt-2 rounded-pill px-3 py-1 text-caption font-medium"
                    style={{ backgroundColor: 'rgba(201, 169, 110, 0.2)', color: '#C9A96E' }}
                  >
                    {work.technique}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right column (60%) */}
          <div className="flex flex-col gap-space-md md:col-span-3 md:mt-12">
            {chengduWorks.filter((_, i) => i % 2 === 1).map((work, i) => (
              <div
                key={work.caption}
                className={`gallery-item group relative overflow-hidden rounded-card ${i === 1 ? 'h-[380px]' : 'h-[260px]'}`}
              >
                <img
                  src={work.src}
                  alt={work.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink-black/50 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <h4 className="px-4 text-center font-serif text-h4 font-semibold text-rice-white">
                    {work.caption}
                  </h4>
                  <span
                    className="mt-2 rounded-pill px-3 py-1 text-caption font-medium"
                    style={{ backgroundColor: 'rgba(201, 169, 110, 0.2)', color: '#C9A96E' }}
                  >
                    {work.technique}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ News Section ═══════════════ */

function NewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll('.news-card');
    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, { scope: sectionRef });

  const categoryColors: Record<string, string> = {
    '展览': '#2C5F7C',
    '传承': '#C41E3A',
    '学术': '#7A8B6E',
    '产业': '#C4A35A',
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{
        backgroundColor: '#F5F0E8',
        padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)',
      }}
    >
      <div className="mx-auto max-w-content">
        {/* Section title */}
        <div className="mb-space-2xl text-center">
          <p className="mb-4 text-caption font-medium uppercase tracking-[0.12em] text-sage-green">
            漆艺动态
          </p>
          <h2 className="font-serif text-h2 font-semibold text-ink-black">最新资讯</h2>
          <div className="mx-auto mt-4 h-0.5 w-12 bg-gold" />
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          {newsItems.map((news) => (
            <article
              key={news.title}
              className="news-card card-standard flex flex-col gap-4 p-6"
            >
              <div className="flex items-center gap-3">
                <span
                  className="rounded-pill px-3 py-1 text-caption font-medium text-rice-white"
                  style={{ backgroundColor: categoryColors[news.category] || '#7A8B6E' }}
                >
                  {news.category}
                </span>
                <span className="text-caption text-ink-black/50">{news.date}</span>
              </div>
              <h4
                className="font-serif text-h4 font-semibold text-ink-black transition-colors duration-200 hover:text-cinnabar line-clamp-2 cursor-pointer"
              >
                {news.title}
              </h4>
              <p className="text-body-sm leading-relaxed text-ink-black/65 line-clamp-3">
                {news.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 text-body-sm font-medium text-cinnabar cursor-pointer">
                阅读全文
                <ChevronRight size={14} />
              </span>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-space-2xl text-center">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 font-medium text-ink-black/70 no-underline transition-all hover:text-cinnabar hover:gap-3"
          >
            查看更多资讯
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ Home Page ═══════════════ */

export default function Home() {
  return (
    <div>
      <HeroSection />
      <EntryCardsSection />
      <WaterfallSection />
      <NewsSection />
    </div>
  );
}
