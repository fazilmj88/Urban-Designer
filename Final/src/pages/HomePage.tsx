import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Globe2,
  KeyRound,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  animate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  BRAND,
  CaseStudy,
  CLIENT_STORIES,
  MARQUEE_ITEMS,
  PROCESS_STAGES,
  RoutePath,
  ServiceCategory,
  SERVICES,
  STUDIO_FAQS,
  STUDIO_METRICS,
  STUDIO_PACKAGES,
  TESTIMONIALS,
} from '../data/studioData';
import HeroLightningStage from '../components/HeroLightningStage';
import WorkCorridor from '../components/WorkCorridor';
import BentoWhySection from '../components/BentoWhySection';
import {
  EASE_ARCHITECTURAL,
  NeoPillButton,
  NeoSplitLine,
  NeoSpotlightCard,
  ScrollReveal,
  ScrollVelocityMarquee,
} from '../components/ScrollPrimitives';

interface HomePageProps {
  heroReady: boolean;
  onNavigate: (route: RoutePath, prefillService?: ServiceCategory) => void;
  onSelectProject: (project: CaseStudy) => void;
}

const STATEMENT_WORDS =
  'Most agencies hand you a slow template and call it a launch. Everything we build at URBAN DESIGNERS is'.split(
    ' '
  );
const STATEMENT_EM_WORDS = 'designed from scratch, built to perform.'.split(' ');

const SERVICE_OPTIONS: ServiceCategory[] = [
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'Interface Design',
];

export default function HomePage({ heroReady, onNavigate, onSelectProject }: HomePageProps) {
  const prefersReduced = useReducedMotion();

  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!heroReady || prefersReduced || !heroTitleRef.current) return;
    const el = heroTitleRef.current;
    const controls = animate(86, 112, {
      duration: 1.65,
      ease: EASE_ARCHITECTURAL,
      onUpdate: (v) => {
        el.style.fontStretch = `${v}%`;
      },
    });
    return () => controls.stop();
  }, [heroReady, prefersReduced]);

  // Hero scroll parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroCopyY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroCopyOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.12]);
  const heroArtY = useTransform(heroScroll, [0, 1], ['0%', '-10%']);
  const heroArtScale = useTransform(heroScroll, [0, 1], [1, 1.04]);

  // Statement word-by-word scrubbed scroll reveal
  const statementRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const { scrollYProgress: statementScroll } = useScroll({
    target: statementRef,
    offset: ['start 84%', 'end 48%'],
  });

  useMotionValueEvent(statementScroll, 'change', (v) => {
    if (prefersReduced) return;
    const total = STATEMENT_WORDS.length + STATEMENT_EM_WORDS.length;
    wordRefs.current.forEach((el, idx) => {
      if (!el) return;
      const start = (idx / total) * 0.82;
      const end = start + 0.18;
      const t = Math.max(0, Math.min(1, (v - start) / (end - start)));
      el.style.opacity = `${0.14 + t * 0.86}`;
    });
  });

  // Process sticky rail + reversible active steps
  const processListRef = useRef<HTMLDivElement>(null);
  const processStepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeSteps, setActiveSteps] = useState<boolean[]>([false, false, false]);

  const { scrollYProgress: processScroll } = useScroll({
    target: processListRef,
    offset: ['start 62%', 'end 62%'],
  });
  const processSparkTop = useTransform(processScroll, [0, 1], ['0%', '100%']);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => {
      const triggerY = window.innerHeight * 0.62;
      const next = processStepRefs.current.map((el) => {
        if (!el) return false;
        return el.getBoundingClientRect().top <= triggerY;
      });
      setActiveSteps((prev) =>
        prev.every((v, i) => v === next[i]) ? prev : next
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Expandable Service Rows (#disciplines)
  const [openServices, setOpenServices] = useState<Record<string, boolean>>({});
  const toggleServiceRow = (id: string) => {
    setOpenServices((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Live 24h clocks (India / Gulf / UK)
  const [clocks, setClocks] = useState({ india: '--:--', gulf: '--:--', uk: '--:--' });
  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      const fmt = (tz: string) =>
        new Intl.DateTimeFormat('en-GB', {
          timeZone: tz,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
      setClocks({
        india: fmt('Asia/Kolkata'),
        gulf: fmt('Asia/Dubai'),
        uk: fmt('Europe/London'),
      });
    };
    updateClocks();
    const id = window.setInterval(updateClocks, 15000);
    return () => window.clearInterval(id);
  }, []);

  // Single-open FAQ Accordion
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // Enquire Yellow Panel scrubbed clip-path
  const enquireRef = useRef<HTMLElement>(null);
  const { scrollYProgress: enquireScroll } = useScroll({
    target: enquireRef,
    offset: ['start 95%', 'start 32%'],
  });
  const enquireClip = useTransform(enquireScroll, (v) => {
    const insetX = (1 - v) * 7.5;
    const radius = 72 - v * 36;
    return `inset(0% ${insetX.toFixed(2)}% 0% ${insetX.toFixed(2)}% round ${radius.toFixed(0)}px)`;
  });

  // Enquire Form state wired to /api/contact
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceCategory>('Web Development');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccessId, setFormSuccessId] = useState<string | null>(null);

  const handleEnquireSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim() || `Interested in ${service} for ${company || trimmedName}.`;

    if (trimmedName.length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setFormError('Please add a brief note about your project (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: phone.trim(),
          company: company.trim(),
          service,
          budget: 'Let’s Discuss',
          message: trimmedMessage,
          website,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setFormError(data.error || 'Could not send right now. Try WhatsApp instead.');
        return;
      }
      setFormSuccessId(data.referenceId);
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setFormError('Connection interrupted. Message us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#141414] text-[#FFFFFF]">
      {/* 1. HERO SECTION */}
      <section
        id="top"
        ref={heroSectionRef}
        className="relative min-h-[100svh] pt-[calc(var(--nav-h)+28px)] pb-14 lg:pb-20 flex items-center overflow-x-clip"
      >
        <div className="neo-container">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_clamp(240px,28vw,420px)] gap-8 lg:gap-12 items-center">
            {/* Left Copy Stack */}
            <motion.div
              style={prefersReduced ? undefined : { y: heroCopyY, opacity: heroCopyOpacity }}
              className="space-y-6 sm:space-y-7 order-2 lg:order-1 will-change-transform"
            >
              {/* Eyebrow Pill */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.9, delay: 0.12, ease: EASE_ARCHITECTURAL }}
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-[#173FF5]/55 bg-[#173FF5]/15"
              >
                <span className="w-2 h-2 rounded-full bg-[#FFE15A] shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.1em] uppercase text-[#FFFFFF]">
                  {BRAND.tagline} · Websites &amp; Mobile Apps
                </span>
              </motion.div>

              {/* Monumental H1 with Masked Lines & Brand-Yellow Highlight */}
              <h1
                ref={heroTitleRef}
                className="font-display font-bold tracking-[-0.046em] leading-[0.98] text-[#FFFFFF]"
                style={{
                  fontSize: 'clamp(2.55rem, 6.4vw, 5.75rem)',
                  fontStretch: prefersReduced ? '112%' : '86%',
                }}
              >
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={prefersReduced ? false : { y: '108%' }}
                    animate={heroReady ? { y: '0%' } : { y: '108%' }}
                    transition={{ duration: 1.15, delay: 0.06, ease: EASE_ARCHITECTURAL }}
                  >
                    Modern websites &amp; apps.
                  </motion.span>
                </span>
                <span className="block overflow-hidden mt-1">
                  <motion.span
                    className="block text-[#FFE15A]"
                    initial={prefersReduced ? false : { y: '108%' }}
                    animate={heroReady ? { y: '0%' } : { y: '108%' }}
                    transition={{ duration: 1.15, delay: 0.18, ease: EASE_ARCHITECTURAL }}
                  >
                    Built for growing brands.
                  </motion.span>
                </span>
              </h1>

              {/* Lead Subheadline */}
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.95, delay: 0.28, ease: EASE_ARCHITECTURAL }}
                className="text-base sm:text-[19px] text-[#B8BCC8] leading-[1.55] max-w-[38em]"
              >
                URBAN DESIGNERS designs and builds fast websites, iOS &amp; Android mobile apps, and clear customer journeys that turn visits into enquiries.
              </motion.p>

              {/* Dual Brand Pill CTAs */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.95, delay: 0.38, ease: EASE_ARCHITECTURAL }}
                className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
              >
                <NeoPillButton
                  label="Start a project"
                  variant="primary"
                  onClick={() => onNavigate('/contact')}
                />
                <NeoPillButton
                  label="See our work"
                  variant="ghost"
                  onClick={() => onNavigate('/work')}
                />
              </motion.div>
            </motion.div>

            {/* Right Column: Animated Original URBAN DESIGNERS Logo */}
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { y: heroArtY, scale: heroArtScale }
              }
              className="order-1 lg:order-2 flex justify-start lg:justify-center will-change-transform"
            >
              <HeroLightningStage ready={heroReady} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CLIENT & DISCIPLINE MARQUEE STRIP */}
      <section
        aria-label="Featured projects and disciplines"
        className="border-y border-[#FFFFFF]/[0.1] bg-[#1b1b1c]/45 py-7"
      >
        <div className="neo-container grid grid-cols-1 md:grid-cols-[max-content_minmax(0,1fr)] items-center gap-5 md:gap-10">
          <p className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#FFE15A]">
            A few we&apos;ve designed &amp; built
          </p>

          <div
            className="min-w-0 overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
              maskImage:
                'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
            }}
          >
            <ScrollVelocityMarquee baseSpeed={3.2}>
              {[0, 1, 2].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup > 0}
                  className="flex items-center gap-10 px-5 font-display font-semibold text-base sm:text-lg tracking-[-0.02em] text-[#FFFFFF]"
                >
                  {MARQUEE_ITEMS.map((item, idx) => (
                    <span
                      key={`${dup}-${item}`}
                      className="opacity-70 hover:opacity-100 transition-opacity duration-300 flex items-center gap-10"
                    >
                      <span>{item}</span>
                      <span
                        className={`text-xs ${idx % 2 === 0 ? 'text-[#FFE15A]' : 'text-[#173FF5]'}`}
                        aria-hidden="true"
                      >
                        ●
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </ScrollVelocityMarquee>
          </div>
        </div>
      </section>

      {/* 3. STATEMENT SECTION (Word-by-Word Scrubbed Scroll Reveal) */}
      <section
        ref={statementRef}
        className="pt-[clamp(96px,15vw,230px)] pb-[clamp(72px,10vw,150px)]"
      >
        <div className="neo-container">
          <p
            className="font-display font-semibold tracking-[-0.036em] leading-[1.09] max-w-[21em]"
            style={{
              fontSize: 'clamp(1.75rem, 4.1vw, 3.9rem)',
              fontStretch: '108%',
            }}
          >
            {STATEMENT_WORDS.map((word, idx) => (
              <span
                key={`w-${idx}`}
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                style={{ opacity: prefersReduced ? 1 : 0.14 }}
                className="inline-block mr-[0.26em] text-[#FFFFFF] transition-opacity duration-75"
              >
                {word}
              </span>
            ))}
            <em className="not-italic">
              {STATEMENT_EM_WORDS.map((word, idx) => {
                const globalIdx = STATEMENT_WORDS.length + idx;
                return (
                  <span
                    key={`em-${idx}`}
                    ref={(el) => {
                      wordRefs.current[globalIdx] = el;
                    }}
                    style={{ opacity: prefersReduced ? 1 : 0.14 }}
                    className="inline-block mr-[0.26em] text-[#FFE15A] transition-opacity duration-75"
                  >
                    {word}
                  </span>
                );
              })}
            </em>
          </p>
        </div>
      </section>

      {/* 4. 3D CORRIDOR WORK SHOWCASE */}
      <WorkCorridor onSelectProject={onSelectProject} onNavigate={onNavigate} />

      {/* 5. STICKY 3-STEP PROCESS SECTION WITH SCRUBBED RAIL & SPARK */}
      <section id="how" className="py-[var(--sec)] border-t border-[#FFFFFF]/[0.1]">
        <div className="neo-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-[clamp(40px,7vw,120px)] items-start">
          {/* Left Sticky Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-[calc(var(--nav-h)+56px)] space-y-5">
            <p className="neo-eyebrow text-[#FFE15A]">Our Process · {BRAND.tagline}</p>
            <h2 className="neo-h2">
              <NeoSplitLine>Three clear steps.</NeoSplitLine>
              <NeoSplitLine delay={0.08}>
                <span className="text-[#FFE15A]">No surprises.</span>
              </NeoSplitLine>
            </h2>
            <p className="neo-lead">
              We follow a focused workflow—from understanding your customers to launching a fast, reliable website or mobile app.
            </p>
            <div className="pt-2">
              <NeoPillButton
                label="Explore our studio"
                variant="ghost"
                onClick={() => onNavigate('/studio')}
              />
            </div>
          </div>

          {/* Right Vertical Rail + 3 Reversible Steps */}
          <div ref={processListRef} className="lg:col-span-7 relative pl-8 sm:pl-12">
            {/* 2px Vertical Track */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#FFFFFF]/[0.14] rounded-full"
            >
              <motion.div
                style={{ scaleY: prefersReduced ? 1 : processScroll }}
                className="w-full h-full bg-gradient-to-b from-[#173FF5] to-[#FFE15A] origin-top rounded-full shadow-[0_0_14px_rgba(23,63,245,0.55)]"
              />
              {!prefersReduced && (
                <motion.div
                  style={{ top: processSparkTop }}
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#FFE15A] border-2 border-[#173FF5] shadow-[0_0_16px_rgba(255,225,90,0.75)]"
                />
              )}
            </div>

            <div className="space-y-16 sm:space-y-24">
              {PROCESS_STAGES.map((stage, idx) => {
                const isOn = prefersReduced || activeSteps[idx];
                return (
                  <div
                    key={stage.index}
                    ref={(el) => {
                      processStepRefs.current[idx] = el;
                    }}
                    className={`space-y-3 transition-all duration-700 ${
                      isOn ? 'opacity-100' : 'opacity-[0.28]'
                    }`}
                    style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                  >
                    <p className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.08em] text-[#FFE15A] tabular-nums">
                      {stage.index.replace('.', '')} / {stage.word.toUpperCase()}
                    </p>
                    <h3
                      className="font-display font-semibold tracking-[-0.05em] leading-[0.95] text-[#FFFFFF] transition-all duration-700"
                      style={{
                        fontSize: 'clamp(2.5rem, 6vw, 6rem)',
                        fontStretch: isOn ? '112%' : '92%',
                      }}
                    >
                      {stage.word}
                    </h3>
                    <p className="font-display font-semibold text-lg sm:text-xl text-[#FFFFFF]/95 pt-1">
                      {stage.title}
                    </p>
                    <p className="text-sm sm:text-base text-[#B8BCC8] leading-relaxed max-w-xl">
                      {stage.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY URBAN DESIGNERS — 12-COLUMN BENTO GRID */}
      <BentoWhySection onNavigate={onNavigate} />

      {/* 7. PACKAGES + DASHED STUDIO BANNER */}
      <section id="packages" className="py-[var(--sec)] border-t border-[#FFFFFF]/[0.1]">
        <div className="neo-container space-y-12 sm:space-y-14">
          <div className="max-w-3xl space-y-4">
            <p className="neo-eyebrow text-[#FFE15A]">Packages · Transparent Scope</p>
            <h2 className="neo-h2">
              <NeoSplitLine>Pick the pace that</NeoSplitLine>
              <NeoSplitLine delay={0.08}>
                <span className="text-[#FFE15A]">fits your build.</span>
              </NeoSplitLine>
            </h2>
            <p className="neo-lead">
              Projects start at ₹35,000 for focused sprints, with weekly progress previews and full ownership from day one.
            </p>
          </div>

          {/* 3-Column Tier Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch lg:pt-5">
            {STUDIO_PACKAGES.map((pkg) => {
              const isRec = Boolean(pkg.recommended);
              return (
                <div
                  key={pkg.name}
                  className={`rounded-[28px] border p-7 sm:p-9 flex flex-col justify-between gap-7 transition-all duration-300 ${
                    isRec
                      ? 'lg:-my-[18px] border-[#173FF5] bg-gradient-to-b from-[#173FF5]/[0.24] via-[#1b1b1c] to-[#1b1b1c] shadow-[0_24px_70px_rgba(23,63,245,0.22)]'
                      : 'border-[#FFFFFF]/[0.1] bg-[#1b1b1c] hover:border-[#173FF5]/60'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-medium tracking-[0.1em] uppercase text-[#B8BCC8]">
                        {pkg.tierLabel}
                      </span>
                      {isRec ? (
                        <span className="px-3 py-1 rounded-full bg-[#FFE15A] text-[#141414] font-mono text-[10px] font-bold tracking-[0.08em] uppercase">
                          Recommended
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] font-semibold text-[#FFE15A]">
                          {pkg.timeline}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      <h3
                        className="font-display font-semibold tracking-[-0.04em] text-[#FFFFFF]"
                        style={{ fontSize: 'clamp(2rem, 2.7vw, 2.6rem)', lineHeight: 1.05 }}
                      >
                        {pkg.name}
                      </h3>
                      <p className="text-sm text-[#B8BCC8] leading-relaxed">{pkg.description}</p>
                    </div>

                    <div className="border-t border-[#FFFFFF]/[0.1] pt-5 space-y-3">
                      <p className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-[#8B90A0]">
                        Best for
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {pkg.bestFor.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full border border-[#FFFFFF]/[0.14] bg-[#232326] text-xs text-[#FFFFFF]/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-[#FFFFFF]/95">
                          <Check
                            className="w-4 h-4 text-[#FFE15A] mt-0.5 shrink-0 stroke-[2.5]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <NeoPillButton
                    label="Start a project"
                    variant={isRec ? 'primary' : 'ghost'}
                    fullWidth
                    onClick={() => onNavigate('/contact', pkg.serviceCategory)}
                  />
                </div>
              );
            })}
          </div>

          <p className="font-mono text-xs text-[#8B90A0]">
            Flexible milestone payments · Instalments available · Weekly preview builds
          </p>

          {/* Dashed-Border Studio Capabilities Banner */}
          <div className="rounded-[28px] border border-dashed border-[#173FF5]/55 bg-[#1b1b1c]/65 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="neo-eyebrow text-[#FFE15A]">Full Capabilities Dossier</p>
              <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-[#FFFFFF]">
                Need an in-depth look at our tech stack &amp; process?
              </h3>
              <p className="text-sm sm:text-base text-[#B8BCC8]">
                Explore every deliverable across Web Development, Mobile Apps, UI/UX Design, and Enterprise Interface Systems.
              </p>
            </div>
            <NeoPillButton
              label="Explore all services"
              variant="ghost"
              onClick={() => onNavigate('/services')}
            />
          </div>
        </div>
      </section>

      {/* 8. SERVICE DISCIPLINES EXPANDABLE ROWS */}
      <section id="disciplines" className="py-[var(--sec)] border-t border-[#FFFFFF]/[0.1]">
        <div className="neo-container space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="neo-eyebrow text-[#FFE15A]">What We Build · Core Disciplines</p>
            <h2 className="neo-h2">
              <NeoSplitLine>Four focused crafts.</NeoSplitLine>
              <NeoSplitLine delay={0.08}>
                <span className="text-[#FFE15A]">Built under one roof.</span>
              </NeoSplitLine>
            </h2>
            <p className="neo-lead">
              Click any discipline to inspect deliverables, outcomes, and timelines—or jump straight to a custom proposal.
            </p>
          </div>

          <div className="border-t border-[#FFFFFF]/[0.16]">
            {SERVICES.map((srv) => {
              const isOpen = Boolean(openServices[srv.id]);
              return (
                <div
                  key={srv.id}
                  className="border-b border-[#FFFFFF]/[0.16] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleServiceRow(srv.id)}
                    aria-expanded={isOpen}
                    className="group w-full py-7 sm:py-9 grid grid-cols-1 md:grid-cols-[1.15fr_1.5fr_auto] items-center gap-4 md:gap-8 text-left cursor-pointer"
                  >
                    <span
                      className={`font-display font-semibold tracking-[-0.04em] leading-none transition-all duration-300 ${
                        isOpen
                          ? 'text-[#FFE15A] md:translate-x-[14px]'
                          : 'text-[#FFFFFF] group-hover:text-[#FFE15A] group-hover:md:translate-x-[14px]'
                      }`}
                      style={{ fontSize: 'clamp(1.85rem, 3.9vw, 3.6rem)' }}
                    >
                      {srv.title}
                    </span>

                    <span className="text-sm sm:text-base text-[#B8BCC8] leading-relaxed">
                      {srv.shortDesc}
                    </span>

                    <span
                      className={`justify-self-start md:justify-self-end inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full font-mono text-[11px] font-medium tracking-[0.08em] uppercase border transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#173FF5] text-[#FFFFFF] border-[#173FF5]'
                          : 'bg-transparent text-[#FFFFFF] border-[#173FF5]/55 group-hover:bg-[#173FF5] group-hover:text-[#FFFFFF] group-hover:border-[#173FF5]'
                      }`}
                    >
                      <span>What&apos;s included</span>
                      <Plus
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isOpen ? 'rotate-[135deg]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {/* Smooth CSS Grid Accordion */}
                  <div className={`neo-accordion-body ${isOpen ? 'is-open' : ''}`}>
                    <div className="neo-accordion-inner">
                      <div className="pb-9 pt-2 grid grid-cols-1 md:grid-cols-[1.15fr_1.5fr_auto] gap-6 md:gap-8">
                        <div className="space-y-2">
                          <p className="font-mono text-xs text-[#FFE15A]">
                            TIMELINE: {srv.timeline}
                          </p>
                          <p className="text-xs font-mono text-[#8B90A0]">
                            {srv.stack.join(' · ')}
                          </p>
                        </div>

                        <div className="space-y-5">
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#FFFFFF]/95">
                            {srv.deliverables.map((d) => (
                              <li key={d} className="flex items-start gap-2.5">
                                <span className="text-[#FFE15A] font-bold">—</span>
                                <span>{d}</span>
                              </li>
                            ))}
                            {srv.outcomes.slice(0, 2).map((o) => (
                              <li key={o} className="flex items-start gap-2.5 text-[#B8BCC8]">
                                <span className="text-[#173FF5] font-bold">—</span>
                                <span>{o}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap items-center gap-5 pt-1">
                            <button
                              type="button"
                              onClick={() => onNavigate('/contact', srv.title)}
                              className="inline-flex items-center gap-1.5 font-display font-semibold text-sm text-[#FFE15A] hover:underline cursor-pointer"
                            >
                              <span>Request proposal for {srv.title}</span>
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onNavigate('/services', srv.title)}
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#B8BCC8] hover:text-[#FFFFFF] cursor-pointer"
                            >
                              Full discipline brief →
                            </button>
                          </div>
                        </div>

                        <div className="hidden md:block" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CLIENT STORIES & WORKING WITH US FROM ANYWHERE (LIVE CLOCKS) */}
      <section className="py-[var(--sec)] border-t border-[#FFFFFF]/[0.1]">
        <div className="neo-container space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Heading + Live 24h Clocks + Studio Metrics */}
            <div className="lg:col-span-5 space-y-7">
              <div className="space-y-4">
                <p className="neo-eyebrow text-[#FFE15A]">Global Collaboration · {BRAND.location}</p>
                <h2 className="neo-h2">
                  <NeoSplitLine>Working with us</NeoSplitLine>
                  <NeoSplitLine delay={0.08}>
                    <span className="text-[#FFE15A]">from anywhere</span>
                  </NeoSplitLine>
                </h2>
                <p className="text-sm sm:text-base text-[#B8BCC8] leading-relaxed">
                  Based in Chennai and partnering with founders across India, the Gulf, and the UK with daily overlap and clear weekly milestones.
                </p>
              </div>

              {/* 3-Column Live 24h Clock Strip */}
              <div className="grid grid-cols-3 rounded-[14px] border border-[#173FF5]/45 bg-[#1b1b1c] divide-x divide-[#FFFFFF]/[0.1] overflow-hidden">
                {[
                  { label: 'India', time: clocks.india },
                  { label: 'Gulf', time: clocks.gulf },
                  { label: 'UK', time: clocks.uk },
                ].map((c) => (
                  <div key={c.label} className="p-4 space-y-1">
                    <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#FFE15A]">
                      {c.label}
                    </p>
                    <p className="font-mono text-lg sm:text-xl font-semibold text-[#FFFFFF] tabular-nums">
                      {c.time}
                    </p>
                  </div>
                ))}
              </div>

              {/* Compact Metrics Row */}
              <div className="grid grid-cols-2 gap-3">
                {STUDIO_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[14px] border border-[#FFFFFF]/[0.1] bg-[#1b1b1c] p-4 space-y-1"
                  >
                    <p className="font-display font-bold text-2xl text-[#FFE15A] tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-xs font-medium text-[#FFFFFF]">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: 2x2 Grid of Real Client Stories & Guarantees */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {[
                {
                  icon: MessageCircle,
                  title: 'Async & WhatsApp native',
                  desc: 'Direct communication over email and WhatsApp with weekly preview links—zero unnecessary meetings.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Sign-off at every stage',
                  desc: 'You inspect wireframes, clickable designs, and live staging builds before anything launches.',
                },
                {
                  icon: Globe2,
                  title: `${CLIENT_STORIES[0].company} (Chennai)`,
                  desc: `Built ${CLIENT_STORIES[0].company} for ${CLIENT_STORIES[0].client}: photography and event booking management unified in one platform.`,
                },
                {
                  icon: KeyRound,
                  title: CLIENT_STORIES[1].company,
                  desc: `Engineered for ${CLIENT_STORIES[1].client}: employee attendance, working hours, and daily HR operations in one portal.`,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal
                    key={item.title}
                    yOffset={20}
                    className="pt-6 border-t border-[#173FF5]/40 space-y-3"
                  >
                    <Icon className="w-7 h-7 text-[#FFE15A]" strokeWidth={1.7} aria-hidden="true" />
                    <h3 className="font-display font-semibold text-lg text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#B8BCC8] leading-relaxed">{item.desc}</p>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Client Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TESTIMONIALS.map((t) => (
              <NeoSpotlightCard key={t.author} className="p-7 sm:p-9 flex flex-col justify-between gap-6">
                <p className="text-base sm:text-lg text-[#FFFFFF] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-5 border-t border-[#FFFFFF]/[0.1] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-display font-semibold text-sm text-[#FFFFFF]">
                      {t.author}
                    </p>
                    <p className="text-xs text-[#B8BCC8]">
                      {t.role} · {t.company}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#FFE15A] text-[#141414] font-mono text-[11px] font-bold tabular-nums">
                    {t.outcome}
                  </span>
                </div>
              </NeoSpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section id="faq" className="py-[var(--sec)] border-t border-[#FFFFFF]/[0.1]">
        <div className="neo-container space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="neo-eyebrow text-[#FFE15A]">FAQ · Straight Answers</p>
            <h2 className="neo-h2">
              Your questions, <span className="text-[#FFE15A]">answered clearly.</span>
            </h2>
          </div>

          <div className="border-t border-[#FFFFFF]/[0.14]">
            {STUDIO_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="border-b border-[#FFFFFF]/[0.14]">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="group w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="font-display font-semibold text-lg sm:text-2xl tracking-[-0.025em] text-[#FFFFFF] group-hover:text-[#FFE15A] transition-colors">
                      {faq.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`w-[46px] h-[46px] rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#173FF5] border-[#173FF5] text-[#FFFFFF]'
                          : 'bg-transparent border-[#FFFFFF]/[0.18] text-[#FFFFFF] group-hover:border-[#173FF5] group-hover:bg-[#173FF5]'
                      }`}
                    >
                      <Plus
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-[135deg]' : ''
                        }`}
                      />
                    </span>
                  </button>

                  <div className={`neo-accordion-body ${isOpen ? 'is-open' : ''}`}>
                    <div className="neo-accordion-inner">
                      <p className="pb-7 text-sm sm:text-base text-[#B8BCC8] leading-relaxed max-w-3xl">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. ENQUIRE FULL-BLEED BRAND YELLOW PANEL WITH ROYAL BLUE & DARK FORM */}
      <section id="enquire" ref={enquireRef} className="relative z-10 pb-8">
        <motion.div
          style={{
            clipPath: prefersReduced ? undefined : enquireClip,
          }}
          className="bg-[#FFE15A] text-[#141414] rounded-[36px] will-change-[clip-path]"
        >
          <div className="neo-container py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-12 lg:gap-16 items-center">
            {/* Left Copy & Brand Signature */}
            <div className="space-y-6">
              <h2
                className="font-display font-bold tracking-[-0.045em] leading-[0.96] text-[#141414]"
                style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.7rem)' }}
              >
                Your business deserves a{' '}
                <span className="text-[#173FF5]">better website.</span>
              </h2>

              <p className="text-base sm:text-lg text-[#141414]/85 leading-relaxed max-w-lg">
                Tell us what you are building, and we&apos;ll send back a clear plan and quote within 24 hours—starting at ₹35,000.
              </p>

              <div className="pt-2 space-y-1 font-mono text-xs">
                <p className="font-bold text-[#173FF5]">{BRAND.name}</p>
                <p className="text-[#141414]/80">{BRAND.tagline}</p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#141414]">
                <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-1.5 hover:text-[#173FF5] hover:underline">
                  <Mail className="w-3.5 h-3.5 text-[#173FF5]" aria-hidden="true" />
                  {BRAND.email}
                </a>
                {BRAND.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:+91${p.raw}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#173FF5] hover:underline tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#173FF5]" aria-hidden="true" />
                    {p.display}
                  </a>
                ))}
              </div>

              <div className="pt-1">
                <a
                  href={`https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
                    'Hello URBAN DESIGNERS, I would like to discuss a new project.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display font-semibold text-sm sm:text-base text-[#173FF5] pb-1 border-b border-[#173FF5]/50 hover:border-[#173FF5] transition-colors"
                >
                  <span>Prefer WhatsApp? We&apos;re one message away</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Elevated Dark Form Card */}
            <div className="rounded-[28px] bg-[#141414] text-[#FFFFFF] p-6 sm:p-8 shadow-[0_40px_80px_rgba(20,20,20,0.3)] border border-[#173FF5]/30">
              {formSuccessId ? (
                <div className="py-8 space-y-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#173FF5]/20 text-[#FFE15A] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#FFE15A]">REF: {formSuccessId}</p>
                    <h3 className="font-display font-semibold text-2xl">
                      Brief received. We&apos;ll reply within 24 hours.
                    </h3>
                    <p className="text-sm text-[#B8BCC8]">
                      Your inquiry was logged for {BRAND.email}. Want an immediate response? Ping us directly on WhatsApp.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`https://wa.me/${BRAND.phones[0].wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFE15A] text-[#141414] font-display font-semibold text-sm"
                    >
                      <MessageCircle className="w-4 h-4 text-[#173FF5]" aria-hidden="true" />
                      WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => setFormSuccessId(null)}
                      className="px-4 py-2.5 text-sm font-mono text-[#B8BCC8] hover:text-[#FFFFFF] cursor-pointer"
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEnquireSubmit} className="space-y-4" noValidate>
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="home-website">Website</label>
                    <input
                      id="home-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-red-500/15 border border-red-400/40 text-red-200 text-xs font-mono"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="enq-name"
                        className="block font-mono text-[10px] tracking-[0.1em] uppercase text-[#B8BCC8]"
                      >
                        Your name
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#1b1b1c] border border-[#FFFFFF]/[0.14] text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="enq-company"
                        className="block font-mono text-[10px] tracking-[0.1em] uppercase text-[#B8BCC8]"
                      >
                        Business name
                      </label>
                      <input
                        id="enq-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company or studio"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#1b1b1c] border border-[#FFFFFF]/[0.14] text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="enq-email"
                        className="block font-mono text-[10px] tracking-[0.1em] uppercase text-[#B8BCC8]"
                      >
                        Email
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@business.com"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#1b1b1c] border border-[#FFFFFF]/[0.14] text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="enq-phone"
                        className="block font-mono text-[10px] tracking-[0.1em] uppercase text-[#B8BCC8]"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#1b1b1c] border border-[#FFFFFF]/[0.14] text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none tabular-nums transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="enq-service"
                      className="block font-mono text-[10px] tracking-[0.1em] uppercase text-[#B8BCC8]"
                    >
                      Service needed
                    </label>
                    <select
                      id="enq-service"
                      value={service}
                      onChange={(e) => setService(e.target.value as ServiceCategory)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#1b1b1c] border border-[#FFFFFF]/[0.14] text-sm text-[#FFFFFF] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none transition-all"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#141414] text-[#FFFFFF]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="enq-message"
                      className="block font-mono text-[10px] tracking-[0.1em] uppercase text-[#B8BCC8]"
                    >
                      Project brief
                    </label>
                    <textarea
                      id="enq-message"
                      rows={2}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What are you building and when would you like to launch?"
                      className="w-full p-3.5 rounded-xl bg-[#1b1b1c] border border-[#FFFFFF]/[0.14] text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none resize-none transition-all"
                    />
                  </div>

                  <NeoPillButton
                    type="submit"
                    label={submitting ? 'Sending...' : 'Start a project'}
                    variant="primary"
                    fullWidth
                    disabled={submitting}
                  />

                  <p className="text-center font-mono text-[11px] text-[#8B90A0]">
                    No spam. Direct to {BRAND.email}.
                  </p>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
