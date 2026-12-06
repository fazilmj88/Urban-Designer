import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { RoutePath, SERVICES, ServiceCategory } from '../data/studioData';
import {
  CycleProgressBar,
  EASE_ARCHITECTURAL,
  NeoPillButton,
  NeoSplitLine,
  NeoSpotlightCard,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
  useLastScrollTimestampRef,
} from '../components/ScrollPrimitives';

interface ServicesPageProps {
  initialService?: ServiceCategory;
  onNavigate: (route: RoutePath, prefillService?: ServiceCategory) => void;
}

const SERVICE_SLIDE_MS = 3000;

function ServiceVisualStage({ serviceId }: { serviceId: string }) {
  if (serviceId === 'web-development') {
    return (
      <motion.div
        key="visual-web"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
        className="rounded-2xl bg-[#141414] border border-[#FFFFFF]/[0.12] p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#FFE15A]">
          <span>Enterprise Web Architecture</span>
          <span className="tabular-nums">99 / 100 Speed · &lt; 0.8s Load</span>
        </div>

        <div className="grid grid-cols-12 gap-3 min-h-[7.5rem]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.34, ease: EASE_ARCHITECTURAL }}
            className="col-span-7 origin-left rounded-xl bg-[#232326] border border-[#FFFFFF]/[0.1] p-3.5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-display font-semibold text-[#FFFFFF]">
                Custom React &amp; API Core
              </span>
              <span className="font-mono text-[10px] text-[#B8BCC8]">SSR + Edge</span>
            </div>
            <div className="space-y-2">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.36, delay: 0.08, ease: EASE_ARCHITECTURAL }}
                className="h-2 w-5/6 origin-left rounded-full bg-[#173FF5]"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.36, delay: 0.14, ease: EASE_ARCHITECTURAL }}
                className="h-2 w-3/5 origin-left rounded-full bg-[#FFE15A]/75"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.06, ease: EASE_ARCHITECTURAL }}
            className="col-span-5 rounded-xl bg-[#FFE15A] text-[#141414] p-3.5 flex flex-col justify-between"
          >
            <span className="font-mono text-[11px] font-bold uppercase text-[#173FF5]">
              Conversion Lift
            </span>
            <div className="flex items-baseline justify-between gap-1">
              <span className="font-display font-bold text-2xl text-[#173FF5] tabular-nums">3.4x</span>
              <span className="font-mono text-[10px] font-bold">0.6s FCP</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  if (serviceId === 'mobile-apps') {
    return (
      <motion.div
        key="visual-mobile"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
        className="rounded-2xl bg-[#141414] border border-[#FFFFFF]/[0.12] p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#FFE15A]">
          <span>iOS &amp; Android Front UI &amp; Motion</span>
          <span className="tabular-nums">60fps Gesture Engine</span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 min-h-[7.5rem]">
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
            className="w-full sm:w-32 h-32 rounded-2xl border border-[#173FF5] bg-[#232326] p-2.5 flex flex-col justify-between shrink-0"
          >
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-8 rounded-full bg-[#FFFFFF]/25" />
              <div className="h-1.5 w-4 rounded-full bg-[#FFE15A]" />
            </div>
            <div className="rounded-lg bg-[#173FF5] p-2 text-[10px] font-mono flex items-center justify-between text-[#FFFFFF]">
              <span>Front UI</span>
              <span className="text-[#FFE15A]">60fps</span>
            </div>
            <div className="h-3 rounded-md bg-[#FFE15A]" />
          </motion.div>

          <div className="flex-1 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#FFFFFF]">
              <span>Thumb-Zone UI &amp; Gesture Fluidity</span>
              <span className="font-mono text-[#FFE15A] tabular-nums">4.9 ★</span>
            </div>
            <div className="h-2.5 rounded-full bg-[#232326] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 0.96 }}
                transition={{ duration: 0.42, ease: EASE_ARCHITECTURAL }}
                className="h-full origin-left bg-gradient-to-r from-[#173FF5] to-[#FFE15A]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-lg bg-[#232326] border border-[#FFFFFF]/[0.1] px-3 py-2">
                <p className="text-[11px] font-bold text-[#FFFFFF]">Front-End Screens</p>
                <p className="text-[10px] text-[#B8BCC8]">Ergonomic card sheets</p>
              </div>
              <div className="rounded-lg bg-[#232326] border border-[#FFFFFF]/[0.1] px-3 py-2">
                <p className="text-[11px] font-bold text-[#FFFFFF]">Micro-Motion</p>
                <p className="text-[10px] text-[#B8BCC8]">Spring tap feedback</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  if (serviceId === 'ui-ux-design') {
    return (
      <motion.div
        key="visual-uiux"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
        className="rounded-2xl bg-[#141414] border border-[#FFFFFF]/[0.12] p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#FFE15A]">
          <span>End-to-End Product Design Craft</span>
          <span className="tabular-nums">+140% Usability Lift</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            {
              step: '01. Research',
              title: 'User Psychology',
              detail: 'Journey maps & friction audits',
              highlight: false,
            },
            {
              step: '02. Wireframe',
              title: 'Screen Hierarchy',
              detail: 'Structured flows & layouts',
              highlight: false,
            },
            {
              step: '03. Prototype',
              title: 'Interactive UI',
              detail: 'Clickable Figma validation',
              highlight: true,
            },
          ].map((node, i) => (
            <motion.div
              key={node.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: i * 0.06, ease: EASE_ARCHITECTURAL }}
              className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2 ${
                node.highlight
                  ? 'bg-[#FFE15A] border-[#FFE15A] text-[#141414]'
                  : 'bg-[#232326] border-[#FFFFFF]/[0.1] text-[#FFFFFF]'
              }`}
            >
              <span
                className={`font-mono text-[10px] font-bold ${
                  node.highlight ? 'text-[#173FF5]' : 'text-[#FFE15A]'
                }`}
              >
                {node.step}
              </span>
              <div>
                <p className="font-display font-bold text-xs">{node.title}</p>
                <p
                  className={`text-[11px] leading-snug ${
                    node.highlight ? 'text-[#141414]/80' : 'text-[#B8BCC8]'
                  }`}
                >
                  {node.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key="visual-interface"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
      className="rounded-2xl bg-[#141414] border border-[#FFFFFF]/[0.12] p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#FFE15A]">
        <span>Enterprise Brand &amp; Interface Architecture</span>
        <span className="tabular-nums">Multi-Surface Scale</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 min-h-[7.5rem]">
        <div className="sm:col-span-7 rounded-xl bg-[#232326] border border-[#FFFFFF]/[0.1] p-3.5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-xs text-[#FFFFFF]">
              Unified Digital Brand Identity
            </span>
            <span className="font-mono text-[10px] font-bold text-[#FFE15A]">Cross-Product</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {['Web Flagship', 'Client Portal', 'Mobile Suite'].map((surface) => (
              <div
                key={surface}
                className="rounded-lg bg-[#141414] border border-[#FFFFFF]/[0.1] p-2 text-center"
              >
                <p className="text-[10px] font-bold text-[#FFFFFF] leading-tight">{surface}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="sm:col-span-5 rounded-xl bg-[#173FF5] text-[#FFFFFF] p-3.5 flex flex-col justify-between">
          <span className="font-mono text-[10px] font-bold uppercase text-[#FFE15A]">
            Brand Governance
          </span>
          <div>
            <p className="font-display font-bold text-sm leading-snug">Zero Visual Drift</p>
            <p className="text-[11px] text-[#FFFFFF]/85 leading-snug mt-0.5">
              Cohesive layouts &amp; editorial hierarchy across every team.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesPage({ initialService, onNavigate }: ServicesPageProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHoveringDossier, setIsHoveringDossier] = useState(false);

  const selectorRef = useRef<HTMLDivElement>(null);
  const isSelectorInView = useInView(selectorRef, { amount: 0.25 });
  const lastScrollAtRef = useLastScrollTimestampRef();
  const isServiceTourActive = autoPlay && isSelectorInView && !isHoveringDossier;

  useEffect(() => {
    if (initialService) {
      const match = SERVICES.find((s) => s.title === initialService);
      if (match) setActiveId(match.id);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isServiceTourActive) return;
    let timerId: number;

    const scheduleNext = (delayMs: number) => {
      timerId = window.setTimeout(() => {
        const sinceScroll = performance.now() - lastScrollAtRef.current;
        if (sinceScroll < 380) {
          scheduleNext(380 - sinceScroll);
          return;
        }
        setActiveId((prevId) => {
          const currentIdx = SERVICES.findIndex((s) => s.id === prevId);
          const nextIdx = (currentIdx + 1) % SERVICES.length;
          return SERVICES[nextIdx].id;
        });
      }, delayMs);
    };

    scheduleNext(SERVICE_SLIDE_MS);
    return () => window.clearTimeout(timerId);
  }, [isServiceTourActive, activeId, lastScrollAtRef]);

  const activeService = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  return (
    <div className="bg-[#141414] text-[#FFFFFF] pt-[calc(var(--nav-h)+36px)] pb-24">
      <div className="neo-container space-y-14 sm:space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4 pb-8 border-b border-[#FFFFFF]/[0.1]">
          <p className="neo-eyebrow text-[#FFE15A]">Capabilities &amp; Approach</p>
          <h1
            className="font-display font-bold tracking-[-0.045em] leading-[0.98]"
            style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.8rem)', fontStretch: '110%' }}
          >
            <NeoSplitLine inView={false}>Design &amp; engineering built for</NeoSplitLine>
            <NeoSplitLine inView={false} delay={0.08}>
              <span className="text-[#FFE15A]">enterprise-grade scale.</span>
            </NeoSplitLine>
          </h1>
          <p className="neo-lead">
            Explore what we build, how our team executes, and what makes URBAN DESIGNERS distinct across all four disciplines.
          </p>
        </div>

        {/* Interactive Auto-Cycling Split Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Selector */}
          <div ref={selectorRef} className="lg:col-span-5">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
              {SERVICES.map((service) => {
                const isSelected = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className={`relative w-full text-left p-4 sm:p-5 rounded-[22px] border transition-colors duration-200 cursor-pointer overflow-hidden ${
                      isSelected
                        ? 'text-[#FFFFFF] border-[#173FF5]'
                        : 'bg-[#1b1b1c] text-[#FFFFFF] border-[#FFFFFF]/[0.1] hover:border-[#173FF5]/60'
                    }`}
                  >
                    {isSelected && (
                      <>
                        <motion.div
                          layoutId="services-active-panel"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-0 bg-[#173FF5] z-0"
                        />
                        <CycleProgressBar
                          active={isServiceTourActive}
                          durationMs={SERVICE_SLIDE_MS}
                          resetKey={service.id}
                          className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-[#FFE15A] z-10 will-change-transform"
                        />
                      </>
                    )}
                    <div className="relative z-10 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-[#FFE15A] font-bold">
                          {service.index}
                        </span>
                        <span className={`hidden sm:inline ${isSelected ? 'text-[#FFFFFF]/85' : 'text-[#B8BCC8]'}`}>
                          {service.timeline}
                        </span>
                      </div>
                      <h2 className="font-display font-semibold text-base sm:text-xl tracking-[-0.025em]">
                        {service.title}
                      </h2>
                      <p
                        className={`hidden sm:block text-sm leading-relaxed ${
                          isSelected ? 'text-[#FFFFFF]/85' : 'text-[#B8BCC8]'
                        }`}
                      >
                        {service.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Detailed Animated Dossier */}
          <div
            onMouseEnter={() => setIsHoveringDossier(true)}
            onMouseLeave={() => setIsHoveringDossier(false)}
            className="lg:col-span-7 bg-[#1b1b1c] rounded-[28px] border border-[#FFFFFF]/[0.14] p-5 sm:p-9 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
                className="space-y-6 sm:space-y-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#FFFFFF]/[0.1]">
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-semibold text-[#FFE15A] tabular-nums">
                      {activeService.index}
                    </span>
                    <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF] tracking-[-0.03em]">
                      {activeService.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FFE15A] text-[#141414] font-mono text-xs font-bold whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5 text-[#173FF5]" aria-hidden="true" />
                      {activeService.timeline}
                    </div>

                    <button
                      type="button"
                      onClick={() => setAutoPlay((prev) => !prev)}
                      aria-label={autoPlay ? 'Pause service slide tour' : 'Play service slide tour'}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#232326] border border-[#173FF5]/50 hover:bg-[#173FF5] text-[#FFFFFF] font-mono text-xs transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {autoPlay ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-[#FFE15A]" aria-hidden="true" />
                          <span className="hidden sm:inline">Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-[#FFE15A]" aria-hidden="true" />
                          <span className="hidden sm:inline">Auto-Play</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <ServiceVisualStage serviceId={activeService.id} />

                <div className="grid grid-cols-1 gap-3.5">
                  <div className="rounded-2xl bg-[#141414] border border-[#FFFFFF]/[0.1] p-4 sm:p-5 space-y-1.5">
                    <p className="font-mono text-[11px] font-bold text-[#FFE15A]">
                      01. WHAT WE ARE GOING TO DO
                    </p>
                    <p className="text-sm text-[#FFFFFF]/95 leading-relaxed">{activeService.whatWeDo}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="rounded-2xl bg-[#141414] border border-[#FFFFFF]/[0.1] p-4 sm:p-5 space-y-1.5">
                      <p className="font-mono text-[11px] font-bold text-[#FFE15A]">
                        02. HOW WE DO IT
                      </p>
                      <p className="text-xs sm:text-sm text-[#B8BCC8] leading-relaxed">
                        {activeService.howWeDoIt}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#232326] border border-[#173FF5]/55 p-4 sm:p-5 space-y-1.5">
                      <p className="font-mono text-[11px] font-bold text-[#FFE15A]">
                        03. WHAT MAKES US UNIQUE
                      </p>
                      <p className="text-xs sm:text-sm text-[#FFFFFF]/95 leading-relaxed">
                        {activeService.uniqueness}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-2">
                  <div className="space-y-3">
                    <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#B8BCC8]">
                      Key Deliverables
                    </h3>
                    <ul className="space-y-2.5">
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#FFFFFF]/95">
                          <CheckCircle2
                            className="w-4 h-4 text-[#FFE15A] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#B8BCC8]">
                      Measurable Impact
                    </h3>
                    <ul className="space-y-2.5">
                      {activeService.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#B8BCC8]">
                          <span className="font-mono text-xs font-bold text-[#FFE15A] mt-0.5 shrink-0">
                            —
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#FFFFFF]/[0.1] space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#8B90A0]">
                    Architecture &amp; Standards
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8BCC8]">
                    {activeService.stack.map((tool, index) => (
                      <span key={tool} className="inline-flex items-center gap-2">
                        <span className="font-medium text-[#FFFFFF]">{tool}</span>
                        {index < activeService.stack.length - 1 && (
                          <span className="text-[#FFE15A]" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4">
                  <NeoPillButton
                    label={`Request ${activeService.title}`}
                    variant="primary"
                    onClick={() => onNavigate('/contact', activeService.title)}
                  />

                  <button
                    type="button"
                    onClick={() => onNavigate('/work')}
                    className="font-mono text-xs text-[#FFE15A] hover:underline cursor-pointer text-center sm:text-left"
                  >
                    See example projects →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Side-by-Side Service Comparison */}
        <div className="space-y-8 pt-6 border-t border-[#FFFFFF]/[0.1]">
          <ScrollReveal>
            <div className="space-y-2">
              <p className="neo-eyebrow text-[#FFE15A]">Quick Comparison</p>
              <h2 className="neo-h2">
                Compare our services <span className="text-[#FFE15A]">&amp; timelines.</span>
              </h2>
            </div>
          </ScrollReveal>

          <StaggerGroup
            staggerDelay={0.09}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {SERVICES.map((service) => (
              <StaggerItem key={service.id} yOffset={24} className="h-full">
                <NeoSpotlightCard className="h-full p-6 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <span className="font-mono text-xs font-semibold text-[#FFE15A] tabular-nums">
                      {service.index}
                    </span>
                    <h3 className="font-display font-semibold text-xl text-[#FFFFFF]">
                      {service.title}
                    </h3>
                    <p className="font-mono text-xs text-[#B8BCC8] tabular-nums">
                      Timeline: {service.timeline}
                    </p>
                    <ul className="pt-4 border-t border-[#FFFFFF]/[0.1] space-y-2 text-xs text-[#B8BCC8]">
                      {service.deliverables.slice(0, 3).map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="text-[#FFE15A] font-bold">·</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', service.title)}
                    className="w-full py-2.5 px-4 rounded-full bg-[#232326] border border-[#173FF5]/55 hover:bg-[#173FF5] hover:text-[#FFFFFF] hover:border-[#173FF5] text-[#FFFFFF] font-display font-semibold text-xs transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Ask About {service.title}
                  </button>
                </NeoSpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </div>
  );
}
