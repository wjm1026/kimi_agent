import { useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Gem,
  Brush,
  Building,
  Utensils,
  Heart,
  Wine,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Minus,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  FAQ data                                                          */
/* ------------------------------------------------------------------ */
const faqData = [
  {
    q: '大漆会让人过敏吗？',
    a: '生漆中含有漆酚，可能引起接触性皮炎（俗称"漆疮"）。但过敏症状通常在使用初期出现，经过脱敏处理或佩戴防护装备可以有效避免。成品漆器已完全固化，不会引起过敏。',
  },
  {
    q: '大漆需要多久才能干燥？',
    a: '大漆的干燥不是水分蒸发，而是漆酚在特定温湿度条件下的氧化聚合反应。理想条件为温度20–30°C、相对湿度70–80%，每层需12–24小时。一件复杂作品可能需要数月甚至数年。',
  },
  {
    q: '为什么大漆作品这么贵？',
    a: '"百里千刀一斤漆"——采漆极为艰辛。加上数十道制作工序、漫长的制作周期、精湛的手工技艺，以及国家级非遗传承人的稀缺性，共同决定了大漆艺术品的珍贵价值。',
  },
  {
    q: '大漆器和化学漆器如何辨别？',
    a: '看：大漆有温润的通透感和层次感；闻：大漆有独特的酸香味（非刺鼻化学味）；触：大漆表面光滑温润有厚度；时间：大漆越用越亮，化学漆会逐渐老化。',
  },
  {
    q: '如何保养漆器？',
    a: '避免长时间阳光直射；避免骤冷骤热；清洁时用柔软湿布轻擦，避免硬物刮擦；适当使用可保持漆膜光泽。大漆具有优异的可修复性，损伤后可请专业漆工修复。',
  },
];

/* ------------------------------------------------------------------ */
/*  Isolated FAQ accordion (Framer Motion only — no GSAP mixed in)    */
/* ------------------------------------------------------------------ */
function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = useCallback((i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  }, []);

  return (
    <div className="w-full">
      {faqData.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            delay: i * 0.06,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
          }}
          className="border-b border-[rgba(26,26,26,0.08)]"
        >
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between py-4 text-left group"
          >
            <span className="text-[clamp(18px,1.8vw,24px)] font-semibold text-[#1A1A1A] tracking-[0.03em] pr-4">
              {item.q}
            </span>
            <motion.span
              animate={{ rotate: openIndex === i ? 180 : 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
              className="shrink-0 text-[rgba(26,26,26,0.4)] group-hover:text-[#C41E3A] transition-colors"
            >
              <ChevronDown size={20} />
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
                className="overflow-hidden"
              >
                <p className="pb-5 text-[16px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.75)]">
                  {item.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Knowledge page                                               */
/* ------------------------------------------------------------------ */
export default function Knowledge() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubRef = useRef<HTMLParagraphElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const timelineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const setSectionRef = useCallback(
    (el: HTMLElement | null, index: number) => {
      sectionRefs.current[index] = el;
    },
    []
  );

  useGSAP(
    () => {
      if (!pageRef.current) return;

      /* ---- Hero title animation ---- */
      if (heroTitleRef.current) {
        const chars = heroTitleRef.current.querySelectorAll('.hero-char');
        gsap.fromTo(
          chars,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.03,
            duration: 0.8,
            ease: 'expo.out',
          }
        );
      }

      /* ---- Hero subtitle ---- */
      if (heroSubRef.current) {
        gsap.fromTo(
          heroSubRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.5, ease: 'expo.out' }
        );
      }

      /* ---- Section reveal animations ---- */
      const sections = sectionRefs.current.filter(Boolean);
      sections.forEach((section) => {
        const leftEls = section!.querySelectorAll('.reveal-left');
        const rightEls = section!.querySelectorAll('.reveal-right');
        const upEls = section!.querySelectorAll('.reveal-up');
        const scaleEls = section!.querySelectorAll('.reveal-scale');

        if (leftEls.length) {
          gsap.fromTo(
            leftEls,
            { opacity: 0, x: -40 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: 'expo.out',
              stagger: 0.1,
              scrollTrigger: { trigger: section!, start: 'top 85%', once: true },
            }
          );
        }
        if (rightEls.length) {
          gsap.fromTo(
            rightEls,
            { opacity: 0, x: 40 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              delay: 0.15,
              ease: 'expo.out',
              stagger: 0.1,
              scrollTrigger: { trigger: section!, start: 'top 85%', once: true },
            }
          );
        }
        if (upEls.length) {
          gsap.fromTo(
            upEls,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'expo.out',
              stagger: 0.08,
              scrollTrigger: { trigger: section!, start: 'top 85%', once: true },
            }
          );
        }
        if (scaleEls.length) {
          gsap.fromTo(
            scaleEls,
            { opacity: 0, scale: 0.95 },
            {
              opacity: 1,
              scale: 1,
              duration: 1,
              ease: 'expo.out',
              scrollTrigger: { trigger: section!, start: 'top 85%', once: true },
            }
          );
        }
      });

      /* ---- Timeline nodes stagger ---- */
      const timelineEls = timelineRefs.current.filter(Boolean);
      timelineEls.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            delay: i * 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: el!.parentElement!,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      /* ---- Use cards stagger ---- */
      const cardEls = cardsRef.current.filter(Boolean);
      cardEls.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.08,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: el!.parentElement!,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    },
    { scope: pageRef }
  );

  const heroTitle = '漆·自然之赠';

  return (
    <div ref={pageRef} className="w-full">
      {/* ==================== HERO ==================== */}
      <section className="relative w-full min-h-[50vh] bg-[#1A1A1A] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: 'url(/ink-wash-overlay.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 text-center px-6 py-20">
          <p className="text-[12px] uppercase tracking-[0.15em] text-[#7A8B6E] mb-4">
            大漆知识
          </p>
          <h1
            ref={heroTitleRef}
            className="text-[clamp(48px,6vw,96px)] leading-[1.1] tracking-[0.08em] text-[#F5F0E8] font-bold mb-6"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            {heroTitle.split('').map((ch, i) =>
              ch === '·' ? (
                <span key={i} className="hero-char inline-block">
                  ·
                </span>
              ) : (
                <span key={i} className="hero-char inline-block">
                  {ch}
                </span>
              )
            )}
          </h1>
          <p
            ref={heroSubRef}
            className="text-[clamp(18px,2vw,28px)] leading-[1.6] tracking-[0.12em] text-[rgba(245,240,232,0.7)] max-w-[560px] mx-auto opacity-0"
          >
            七千年来，中国人从大地上的一棵树出发，创造了一个关于美的世界
          </p>
          <div className="w-20 h-[2px] bg-[#C9A96E] mx-auto mt-8" />
        </div>
      </section>

      {/* ==================== 什么是大漆 ==================== */}
      <section
        ref={(el) => setSectionRef(el, 0)}
        className="w-full bg-[#F5F0E8]"
        style={{ padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)' }}
      >
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
          {/* Left column — text */}
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#7A8B6E] mb-3 reveal-left">
              基础知识
            </p>
            <h2
              className="text-[clamp(32px,4vw,56px)] leading-[1.2] tracking-[0.06em] text-[#1A1A1A] font-semibold mb-4 reveal-left"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              什么是大漆
            </h2>
            <div className="w-12 h-[2px] bg-[#C9A96E] mb-6 reveal-left" />
            <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.8)] mb-4 reveal-left">
              大漆，又称天然漆、生漆、国漆，是从漆树（学名：
              <em>Toxicodendron vernicifluum</em>
              ）上采割的一种天然树脂涂料。中国是世界上最早发现并使用大漆的国家。
            </p>
            <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.8)] mb-8 reveal-left">
              大漆的主要成分是漆酚（urushiol），含量约40%–70%。漆酚在空气中氧化聚合后会形成坚硬、光滑、耐腐蚀的漆膜。这一特性使大漆成为最古老、最耐久的天然涂料之一。
            </p>
            {/* Key facts grid */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { num: '7000+', label: '年使用历史' },
                { num: '40-70%', label: '漆酚含量' },
                { num: '100+', label: '涂刷次数' },
                { num: '∞', label: '可修复性' },
              ].map((fact, i) => (
                <div key={i} className="reveal-up">
                  <span
                    className="text-[clamp(24px,2.5vw,36px)] text-[#C9A96E] font-semibold"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {fact.num}
                  </span>
                  <p className="text-[14px] leading-[1.7] tracking-[0.02em] text-[rgba(26,26,26,0.7)] mt-1">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* Right column — image */}
          <div className="reveal-right">
            <img
              src="/割漆场景.jpg"
              alt="割漆场景"
              className="w-full rounded-[20px] shadow-[0_12px_40px_rgba(26,26,26,0.12)] object-cover"
              style={{ aspectRatio: '4/3' }}
            />
          </div>
        </div>
      </section>

      {/* ==================== 漆树与河流 ==================== */}
      <section
        ref={(el) => setSectionRef(el, 1)}
        className="w-full"
        style={{
          padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)',
          background:
            'linear-gradient(180deg, rgba(44,95,124,0.05) 0%, #FAF7F0 10%, #FAF7F0 90%, rgba(196,163,90,0.05) 100%)',
        }}
      >
        <div className="max-w-[1400px] mx-auto">
          {/* Section title */}
          <div className="text-center mb-12 reveal-up">
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#2C5F7C] mb-3">
              地理基因
            </p>
            <h2
              className="text-[clamp(32px,4vw,56px)] leading-[1.2] tracking-[0.06em] text-[#1A1A1A] font-semibold mb-4"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              漆树与河流
            </h2>
            <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.75)] max-w-[680px] mx-auto">
              温暖湿润的长江流域是漆树的主要产区，黄河流域亦盛产生漆——这一地理基因决定了中国大漆文化沿水而生的基本格局
            </p>
          </div>

          {/* Map image */}
          <div className="reveal-scale mb-12 flex justify-center">
            <img
              src="/漆树地图.jpg"
              alt="漆树分布地图"
              className="w-full lg:w-[80%] rounded-[20px] shadow-[0_16px_48px_rgba(26,26,26,0.1)] object-cover"
              style={{ aspectRatio: '3/2' }}
            />
          </div>

          {/* River basin cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Yangtze Basin */}
            <div className="reveal-left bg-[rgba(44,95,124,0.06)] border-[1.5px] border-[rgba(44,95,124,0.15)] rounded-[12px] overflow-hidden relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2C5F7C]" />
              <div className="p-6 pl-7">
                <h3
                  className="text-[clamp(24px,2.5vw,36px)] leading-[1.3] tracking-[0.04em] text-[#2C5F7C] font-semibold mb-3"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  长江流域
                </h3>
                <p className="text-[16px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.75)] mb-4">
                  温暖湿润的气候使长江流域成为中国漆树的主要产区。四川、湖北、陕西南部等地盛产优质生漆。其中毛坝漆被誉为"国漆之宝"，产于湖北恩施毛坝镇。
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['四川·成都', '湖北·恩施', '陕西·安康', '重庆'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[12px] font-medium tracking-[0.05em] bg-[rgba(26,26,26,0.06)] text-[#1A1A1A] hover:bg-[rgba(196,30,58,0.1)] hover:text-[#C41E3A] transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[#2C5F7C] font-medium">
                  产量占全国约60%
                </p>
              </div>
            </div>

            {/* Yellow River Basin */}
            <div className="reveal-right bg-[rgba(196,163,90,0.06)] border-[1.5px] border-[rgba(196,163,90,0.15)] rounded-[12px] overflow-hidden relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C4A35A]" />
              <div className="p-6 pl-7">
                <h3
                  className="text-[clamp(24px,2.5vw,36px)] leading-[1.3] tracking-[0.04em] text-[#C4A35A] font-semibold mb-3"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  黄河流域
                </h3>
                <p className="text-[16px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.75)] mb-4">
                  山西、甘肃、陕西北部等黄河流域地区同样盛产生漆。山西被尊称为"漆文化的故乡"，太行、吕梁和汾水谷地的天然漆林历四千余年默默奉献。
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['山西·平遥', '甘肃·天水', '陕西·凤翔', '河南·沁阳'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-[12px] font-medium tracking-[0.05em] bg-[rgba(26,26,26,0.06)] text-[#1A1A1A] hover:bg-[rgba(196,30,58,0.1)] hover:text-[#C41E3A] transition-colors"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
                <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[#C4A35A] font-medium">
                  平遥推光漆器距今4200年
                </p>
              </div>
            </div>
          </div>

          {/* Historical note */}
          <div className="mt-10 text-center max-w-[640px] mx-auto reveal-up">
            <p className="text-[18px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.6)] italic">
              至迟在西周晚期，人工种植漆树已成为重要的经济作物。战国哲学大家庄子就曾做过管理漆园的官吏——"漆园吏"。
            </p>
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#7A8B6E] mt-2">
              ——《史记》
            </p>
          </div>
        </div>
      </section>

      {/* ==================== 割漆与制漆 ==================== */}
      <section
        ref={(el) => setSectionRef(el, 2)}
        className="w-full bg-[#FAF7F0]"
        style={{ padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)' }}
      >
        <div className="max-w-[1400px] mx-auto">
          {/* Section title */}
          <div className="mb-10 reveal-left">
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#7A8B6E] mb-3">
              工艺流程
            </p>
            <h2
              className="text-[clamp(32px,4vw,56px)] leading-[1.2] tracking-[0.06em] text-[#1A1A1A] font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              百里千刀一斤漆
            </h2>
          </div>

          {/* Harvesting image */}
          <div className="reveal-scale mb-10">
            <img
              src="/割漆场景.jpg"
              alt="割漆场景"
              className="w-full rounded-[20px] object-cover"
              style={{ aspectRatio: '16/9', maxHeight: '400px' }}
            />
          </div>

          {/* Quote */}
          <div className="text-center mb-10 reveal-up">
            <p
              className="text-[clamp(24px,3vw,40px)] text-[#C41E3A] italic font-semibold tracking-[0.04em]"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              "百里千刀一斤漆"
            </p>
            <p className="text-[14px] leading-[1.7] tracking-[0.02em] text-[rgba(26,26,26,0.6)] mt-2 max-w-[480px] mx-auto">
              行百里路，割千刀口，方得一斤生漆——形容采漆之艰辛
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Horizontal connecting line — desktop */}
            <div className="hidden lg:block absolute top-5 left-[10%] right-[10%] h-[2px] bg-[#C9A96E]" />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4">
              {[
                { step: '1', title: '选树', desc: '选用生长8年以上的健康漆树，以阳坡、土质肥沃处为佳' },
                { step: '2', title: '开路', desc: '在树干上开辟螺旋形割路，每棵树可开若干条路' },
                { step: '3', title: '采割', desc: '用特制刀具在割路两侧交错割出V形或月牙形裂口，让漆液自然流出' },
                { step: '4', title: '收集', desc: '漆液沿割路下流，用贝壳或竹筒承接收集' },
                { step: '5', title: '精制', desc: '收集的生漆经滤杂、脱水、搅拌、晒制等工序精制成各种用漆' },
              ].map((item, i) => (
                <div
                  key={i}
                  ref={(el) => { timelineRefs.current[i] = el; }}
                  className="flex lg:flex-col items-center lg:text-center gap-4 lg:gap-0 group"
                >
                  {/* Node */}
                  <div className="shrink-0 w-10 h-10 rounded-full border-2 border-[#C9A96E] bg-[#FAF7F0] flex items-center justify-center group-hover:bg-[#C9A96E] transition-colors duration-300 z-[1]">
                    <span
                      className="text-[14px] text-[#C9A96E] group-hover:text-[#FAF7F0] transition-colors"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {item.step}
                    </span>
                  </div>
                  {/* Content */}
                  <div className="lg:mt-4">
                    <h4 className="text-[clamp(18px,1.8vw,24px)] text-[#1A1A1A] font-semibold tracking-[0.03em] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[14px] leading-[1.7] tracking-[0.02em] text-[rgba(26,26,26,0.65)] lg:max-w-[160px] lg:mx-auto">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 大漆与化学漆 ==================== */}
      <section
        ref={(el) => setSectionRef(el, 3)}
        className="w-full bg-[#F5F0E8]"
        style={{ padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)' }}
      >
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12 reveal-up">
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#7A8B6E] mb-3">
              对比认知
            </p>
            <h2
              className="text-[clamp(32px,4vw,56px)] leading-[1.2] tracking-[0.06em] text-[#1A1A1A] font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              大漆与化学漆的区别
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 relative">
            {/* Left — Natural Lacquer */}
            <div className="reveal-left">
              <div className="bg-[#C41E3A] text-[#F5F0E8] py-3 px-6 rounded-t-[12px]">
                <span className="text-[18px] font-medium tracking-[0.04em]">
                  天然大漆
                </span>
              </div>
              <div className="bg-[rgba(245,240,232,0.5)] border border-t-0 border-[rgba(26,26,26,0.08)] rounded-b-[12px] p-6">
                {[
                  { text: '取自漆树天然树脂', icon: 'check' },
                  { text: '越用越亮，千年不腐', icon: 'check' },
                  { text: '零VOC排放，可再生', icon: 'check' },
                  { text: '需数月甚至数年干燥', icon: 'neutral' },
                  { text: '可能引起接触性过敏', icon: 'warn' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 border-b border-[rgba(26,26,26,0.06)] last:border-0">
                    {item.icon === 'check' && (
                      <CheckCircle2 size={18} className="text-[#7A8B6E] shrink-0 mt-0.5" />
                    )}
                    {item.icon === 'neutral' && (
                      <Minus size={18} className="text-[#C9A96E] shrink-0 mt-0.5" />
                    )}
                    {item.icon === 'warn' && (
                      <AlertTriangle size={18} className="text-[#C9A96E] shrink-0 mt-0.5" />
                    )}
                    <span className="text-[16px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.8)]">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* VS Circle */}
            <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 reveal-scale">
              <div className="w-12 h-12 rounded-full border-2 border-[#C9A96E] bg-[#F5F0E8] flex items-center justify-center">
                <span
                  className="text-[16px] text-[#C9A96E] font-semibold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  VS
                </span>
              </div>
            </div>

            {/* Divider line */}
            <div className="hidden lg:block absolute left-1/2 top-[60px] bottom-0 w-[1px] bg-[rgba(26,26,26,0.08)]" />

            {/* Right — Chemical Lacquer */}
            <div className="reveal-right mt-8 lg:mt-0 lg:pl-8">
              <div className="bg-[rgba(26,26,26,0.7)] text-[#F5F0E8] py-3 px-6 rounded-t-[12px]">
                <span className="text-[18px] font-medium tracking-[0.04em]">
                  化学合成漆
                </span>
              </div>
              <div className="bg-[rgba(245,240,232,0.5)] border border-t-0 border-[rgba(26,26,26,0.08)] rounded-b-[12px] p-6">
                {[
                  { text: '石油化工合成', icon: 'cross' },
                  { text: '易老化、剥落', icon: 'cross' },
                  { text: '含VOC，污染环境', icon: 'cross' },
                  { text: '数小时快速干燥', icon: 'neutral' },
                  { text: '长期释放有害物质', icon: 'warn' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 border-b border-[rgba(26,26,26,0.06)] last:border-0">
                    {item.icon === 'cross' && (
                      <XCircle size={18} className="text-[#C41E3A] shrink-0 mt-0.5" />
                    )}
                    {item.icon === 'neutral' && (
                      <Minus size={18} className="text-[#C9A96E] shrink-0 mt-0.5" />
                    )}
                    {item.icon === 'warn' && (
                      <AlertTriangle size={18} className="text-[#C9A96E] shrink-0 mt-0.5" />
                    )}
                    <span className="text-[16px] leading-[1.8] tracking-[0.02em] text-[rgba(26,26,26,0.8)]">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 大漆的用途 ==================== */}
      <section
        ref={(el) => setSectionRef(el, 4)}
        className="w-full bg-[#1A1A1A]"
        style={{ padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)' }}
      >
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-12 reveal-up">
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#7A8B6E] mb-3">
              应用领域
            </p>
            <h2
              className="text-[clamp(32px,4vw,56px)] leading-[1.2] tracking-[0.06em] text-[#F5F0E8] font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              大漆的万千用途
            </h2>
            <div className="w-12 h-[2px] bg-[#C9A96E] mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Wine,
                title: '漆器工艺',
                desc: '食器、酒器、礼器、家具、文房用品——大漆最传统的应用领域',
              },
              {
                icon: Gem,
                title: '首饰装饰',
                desc: '漆珠、漆耳环、漆手镯、漆画屏风，将大漆之美佩于身、陈于室',
              },
              {
                icon: Brush,
                title: '漆画艺术',
                desc: '以漆为媒的独立画种，兼具绘画性与工艺性，现代漆画已成重要艺术门类',
              },
              {
                icon: Building,
                title: '建筑涂料',
                desc: '传统建筑中的大漆涂装，寺庙、宫殿的漆饰，以及现代大漆涂料的研发',
              },
              {
                icon: Utensils,
                title: '日用器物',
                desc: '漆筷、漆碗、漆盘、漆盒——大漆融入日常生活的方方面面',
              },
              {
                icon: Heart,
                title: '医药保健',
                desc: '生漆入药有活血化瘀之效，漆树树脂在传统中医中有悠久应用历史',
              },
            ].map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div
                  key={i}
                  ref={(el) => { cardsRef.current[i] = el; }}
                  className="bg-[rgba(245,240,232,0.05)] border border-[rgba(245,240,232,0.12)] rounded-[12px] p-6 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(245,240,232,0.06)] transition-all duration-350"
                >
                  <div className="w-12 h-12 rounded-full border-[1.5px] border-[#C9A96E] flex items-center justify-center mb-4">
                    <Icon size={20} className="text-[#C9A96E]" />
                  </div>
                  <h4 className="text-[clamp(18px,1.8vw,24px)] text-[#F5F0E8] font-semibold tracking-[0.03em] mb-2">
                    {cat.title}
                  </h4>
                  <p className="text-[14px] leading-[1.7] tracking-[0.02em] text-[rgba(245,240,232,0.6)]">
                    {cat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 常见问题 ==================== */}
      <section
        className="w-full bg-[#FAF7F0]"
        style={{ padding: 'clamp(48px, 8vh, 128px) clamp(24px, 5vw, 80px)' }}
      >
        <div className="max-w-[800px] mx-auto">
          <div className="text-center mb-10">
            <h2
              className="text-[clamp(32px,4vw,56px)] leading-[1.2] tracking-[0.06em] text-[#1A1A1A] font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              常见问题
            </h2>
            <div className="w-12 h-[2px] bg-[#C9A96E] mx-auto mt-4" />
          </div>
          <FAQAccordion />
        </div>
      </section>
    </div>
  );
}
