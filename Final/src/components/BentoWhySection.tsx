import { useEffect, useRef, useState } from 'react';
import { Check, Mail, MessageCircle, Phone, Search } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { BENTO_SEARCH_QUERIES, BRAND, CASE_STUDIES, RoutePath } from '../data/studioData';
import ResilientImage from './ResilientImage';
import {
  AnimatedMetricValue,
  EASE_ARCHITECTURAL,
  NeoSplitLine,
  NeoSpotlightCard,
} from './ScrollPrimitives';

const NAV_DEMO_ITEMS = ['Home', 'Work', 'Services', 'Contact'];
const OWNERSHIP_ITEMS = ['Source code', 'Design files', 'Domain & assets', 'Zero lock-in'];

export default function BentoWhySection({
  onNavigate,
}: {
  onNavigate: (route: RoutePath) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const isLive = useInView(sectionRef, { once: true, amount: 0.15 });

  // Live typed search query animation
  const [typedQuery, setTypedQuery] = useState(BENTO_SEARCH_QUERIES[0]);
  useEffect(() => {
    let queryIdx = 0;
    let charIdx = BENTO_SEARCH_QUERIES[0].length;
    let deleting = true;
    let timeoutId: number;

    const tick = () => {
      const current = BENTO_SEARCH_QUERIES[queryIdx];
      if (!deleting) {
        charIdx++;
        setTypedQuery(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 1400);
          return;
        }
        timeoutId = window.setTimeout(tick, 65);
      } else {
        charIdx--;
        setTypedQuery(current.slice(0, Math.max(0, charIdx)));
        if (charIdx <= 0) {
          deleting = false;
          queryIdx = (queryIdx + 1) % BENTO_SEARCH_QUERIES.length;
          timeoutId = window.setTimeout(tick, 320);
          return;
        }
        timeoutId = window.setTimeout(tick, 36);
      }
    };

    timeoutId = window.setTimeout(tick, 1500);
    return () => window.clearTimeout(timeoutId);
  }, []);

  // Auto-cycling mini nav pill
  const [activeNavIdx, setActiveNavIdx] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveNavIdx((prev) => (prev + 1) % NAV_DEMO_ITEMS.length);
    }, 1700);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="py-[var(--sec)] border-t border-[#FFFFFF]/[0.1]"
    >
      <div className="neo-container space-y-12 sm:space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="neo-eyebrow text-[#FFE15A]">Why URBAN DESIGNERS</p>
          <h2 className="neo-h2">
            <NeoSplitLine>Crafted for clarity.</NeoSplitLine>
            <NeoSplitLine delay={0.08}>
              <span className="text-[#FFE15A]">Engineered for speed.</span>
            </NeoSplitLine>
          </h2>
          <p className="neo-lead">
            Every website and mobile app we build unites intentional brand design with sub-0.8s performance so customers trust you immediately.
          </p>
        </div>

        {/* 12-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 auto-rows-[minmax(280px,auto)] gap-4">
          {/* 1. Designed for you (7 cols x 2 rows) */}
          <NeoSpotlightCard className="group lg:col-span-7 lg:row-span-2 p-7 sm:p-9 flex flex-col justify-between min-h-[420px] lg:min-h-[600px]">
            <div className="space-y-2.5 max-w-md relative z-10">
              <p className="neo-eyebrow text-[#FFE15A]">01 · Bespoke Craft</p>
              <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-[#FFFFFF]">
                Designed for you
              </h3>
              <p className="text-sm sm:text-base text-[#B8BCC8] leading-relaxed">
                Zero recycled templates. Each layout, typography scale, and interaction is tailored to your customers.
              </p>
            </div>

            {/* 3 Fanned Project Previews */}
            <div className="relative h-[230px] sm:h-[310px] mt-8 flex items-end justify-center overflow-hidden">
              {CASE_STUDIES.slice(0, 3).map((study, idx) => {
                const fanClasses =
                  idx === 0
                    ? 'z-10 -translate-x-[36%] -rotate-[13deg] group-hover:-rotate-[18deg] group-hover:-translate-x-[42%]'
                    : idx === 2
                    ? 'z-10 translate-x-[36%] rotate-[13deg] group-hover:rotate-[18deg] group-hover:translate-x-[42%]'
                    : 'z-20 translate-x-0 rotate-0 group-hover:-translate-y-2';

                return (
                  <div
                    key={study.id}
                    className={`absolute bottom-0 w-[56%] sm:w-[46%] transition-transform duration-500 ${fanClasses}`}
                    style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                  >
                    <motion.div
                      initial={{ y: '48%', opacity: 0 }}
                      animate={
                        isLive
                          ? { y: idx === 1 ? '0%' : '8%', opacity: 1 }
                          : { y: '48%', opacity: 0 }
                      }
                      transition={{
                        duration: 0.9,
                        delay: 0.1 + idx * 0.1,
                        ease: EASE_ARCHITECTURAL,
                      }}
                      className="rounded-t-2xl overflow-hidden border border-[#FFFFFF]/[0.18] bg-[#232326] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                    >
                      <div className="h-5 px-2.5 bg-[#1b1b1c] border-b border-[#FFFFFF]/[0.1] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]/25" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]/25" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]/25" />
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <ResilientImage
                          src={study.image}
                          alt={study.imageAlt}
                          loading="eager"
                          className="w-full h-full object-cover"
                          fallbackTitle={study.shortName}
                        />
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </NeoSpotlightCard>

          {/* 2. Ready for search (5 cols) */}
          <NeoSpotlightCard className="lg:col-span-5 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <h3 className="font-display font-semibold text-2xl tracking-[-0.03em] text-[#FFFFFF]">
                Ready for search
              </h3>
              <p className="text-sm text-[#B8BCC8] leading-relaxed">
                Clean semantic markup, fast Core Web Vitals, and structured SEO foundations built in from day one.
              </p>
            </div>

            <div className="h-14 px-5 rounded-full bg-[#232326] border border-[#173FF5]/40 flex items-center gap-3">
              <Search className="w-4 h-4 text-[#FFE15A] shrink-0" aria-hidden="true" />
              <span className="text-sm font-mono text-[#FFFFFF] truncate">
                {typedQuery}
                <span className="neo-caret text-[#FFE15A] ml-0.5">|</span>
              </span>
            </div>
          </NeoSpotlightCard>

          {/* 3. Easy to navigate (5 cols) */}
          <NeoSpotlightCard className="lg:col-span-5 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <h3 className="font-display font-semibold text-2xl tracking-[-0.03em] text-[#FFFFFF]">
                Easy to navigate
              </h3>
              <p className="text-sm text-[#B8BCC8] leading-relaxed">
                Customers find what they need quickly on both phones and desktops, without getting lost or confused.
              </p>
            </div>

            <div className="p-1.5 rounded-full bg-[#232326] border border-[#FFFFFF]/[0.12] flex items-center justify-between gap-1">
              {NAV_DEMO_ITEMS.map((item, idx) => {
                const active = activeNavIdx === idx;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setActiveNavIdx(idx)}
                    className={`relative flex-1 py-2 rounded-full text-xs font-display font-semibold transition-colors cursor-pointer ${
                      active ? 'text-[#FFFFFF]' : 'text-[#B8BCC8] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="bento-mini-nav"
                        transition={{ duration: 0.65, ease: EASE_ARCHITECTURAL }}
                        className="absolute inset-0 rounded-full bg-[#173FF5]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item}</span>
                  </button>
                );
              })}
            </div>
          </NeoSpotlightCard>

          {/* 4. Built for enquiries (4 cols) */}
          <NeoSpotlightCard className="lg:col-span-4 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center gap-4 pt-1">
              <a
                href={`tel:+91${BRAND.phones[0].raw}`}
                aria-label="Call URBAN DESIGNERS"
                className="relative neo-ring-pulse w-14 h-14 rounded-full bg-[#232326] border border-[#173FF5]/55 text-[#FFE15A] flex items-center justify-center hover:bg-[#173FF5] hover:text-[#FFFFFF] transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
                  'Hello URBAN DESIGNERS, I would like to discuss a project.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp URBAN DESIGNERS"
                className="relative neo-ring-pulse neo-ring-delay-1 w-14 h-14 rounded-full bg-[#232326] border border-[#173FF5]/55 text-[#FFE15A] flex items-center justify-center hover:bg-[#173FF5] hover:text-[#FFFFFF] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email URBAN DESIGNERS"
                className="relative neo-ring-pulse neo-ring-delay-2 w-14 h-14 rounded-full bg-[#232326] border border-[#173FF5]/55 text-[#FFE15A] flex items-center justify-center hover:bg-[#173FF5] hover:text-[#FFFFFF] transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-semibold text-2xl tracking-[-0.03em] text-[#FFFFFF]">
                Built for enquiries
              </h3>
              <p className="text-sm text-[#B8BCC8] leading-relaxed">
                Calls, WhatsApp, email, and project forms are woven cleanly into every screen to turn visits into leads.
              </p>
            </div>
          </NeoSpotlightCard>

          {/* 5. Solid Brand Yellow Tile with Royal Blue Accent (4 cols) */}
          <div
            onClick={() => onNavigate('/studio')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('/studio');
              }
            }}
            className="lg:col-span-4 rounded-[28px] bg-[#FFE15A] text-[#141414] p-7 sm:p-8 flex flex-col justify-between gap-4 cursor-pointer hover:scale-[1.01] transition-transform duration-300"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold tracking-[0.08em] uppercase text-[#173FF5]">
                Proven Impact
              </span>
              <span className="font-mono text-xs font-semibold text-[#141414]/80">
                &lt; 0.8s Load · 3.4x Leads
              </span>
            </div>

            <div className="font-display font-bold tracking-[-0.055em] leading-[0.88] text-[#173FF5] tabular-nums" style={{ fontSize: 'clamp(4.75rem, 9.5vw, 8.2rem)' }}>
              <AnimatedMetricValue value="98%" duration={1.8} />
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-semibold text-xl tracking-[-0.03em] text-[#141414]">
                Client satisfaction
              </h3>
              <p className="text-sm text-[#141414]/80 leading-snug">
                4+ flagship builds &amp; long-term partnerships across 6 industries.
              </p>
            </div>
          </div>

          {/* 6. You own it (4 cols) */}
          <NeoSpotlightCard className="lg:col-span-4 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <h3 className="font-display font-semibold text-2xl tracking-[-0.03em] text-[#FFFFFF]">
                You own it
              </h3>
              <p className="text-sm text-[#B8BCC8] leading-relaxed">
                Complete handoff of code, Figma files, and brand assets with zero vendor lock-in.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {OWNERSHIP_ITEMS.map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isLive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.15 + idx * 0.08,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className="px-3 py-2.5 rounded-xl bg-[#232326] border border-[#FFFFFF]/[0.1] flex items-center gap-2"
                >
                  <span className="w-5 h-5 rounded-full bg-[#173FF5] text-[#FFFFFF] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-[#FFFFFF] truncate">{item}</span>
                </motion.div>
              ))}
            </div>
          </NeoSpotlightCard>
        </div>
      </div>
    </section>
  );
}
