import { MouseEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { CASE_STUDIES, CaseStudy, CLIENT_STORIES, RoutePath } from '../data/studioData';
import ResilientImage from './ResilientImage';
import { NeoPillButton, NeoSplitLine } from './ScrollPrimitives';

interface CorridorProject {
  id: string;
  name: string;
  domain: string;
  tagLabel: string;
  image: string;
  imageAlt: string;
  caseStudy: CaseStudy;
}

interface WorkCorridorProps {
  onSelectProject: (project: CaseStudy) => void;
  onNavigate: (route: RoutePath) => void;
}

export default function WorkCorridor({ onSelectProject, onNavigate }: WorkCorridorProps) {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  const [isMobilePortrait, setIsMobilePortrait] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const smoothCursorX = useSpring(cursorX, { stiffness: 360, damping: 28 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 360, damping: 28 });

  useEffect(() => {
    const check = () => {
      setIsMobilePortrait(window.innerWidth < 900 && window.innerHeight >= window.innerWidth);
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const corridorProjects: CorridorProject[] = useMemo(() => {
    const studies: CorridorProject[] = CASE_STUDIES.map((cs) => ({
      id: cs.id,
      name: cs.shortName,
      domain: cs.domain,
      tagLabel: cs.tagLabel,
      image: cs.image,
      imageAlt: cs.imageAlt,
      caseStudy: cs,
    }));

    const stories: CorridorProject[] = CLIENT_STORIES.map((story) => ({
      id: story.id,
      name: story.company,
      domain: story.domain,
      tagLabel: story.tagLabel,
      image: story.image,
      imageAlt: `${story.company} digital platform`,
      caseStudy: {
        id: story.id,
        title: `${story.company} Platform`,
        shortName: story.company,
        domain: story.domain,
        tagLabel: story.tagLabel,
        client: story.client,
        category: 'Web Development',
        disciplines: ['Web Development', 'Interface Design'],
        year: '2026',
        metric: '100%',
        metricLabel: 'Custom Operations Portal',
        summary: story.summary,
        image: story.image,
        imageAlt: `${story.company} platform preview`,
        challenge: `${story.company} needed one unified digital platform to streamline client bookings and team operations without manual spreadsheets.`,
        solution: story.platform.join('. ') + '.',
        deliverables: story.platform,
        results: [
          { label: 'Client Owner', value: story.client },
          { label: 'Workflow Speed', value: '3x Faster' },
          { label: 'Status', value: 'Live in Production' },
        ],
      },
    }));

    return [...studies, ...stories];
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const updateCorridor = (progress: number) => {
    if (prefersReduced) return;
    const total = corridorProjects.length;
    const lead = isMobilePortrait ? 1350 : 1950;
    const gap = isMobilePortrait ? 620 : 760;
    const maxCam = lead + (total - 1) * gap;
    const camZ = progress * maxCam;

    if (headRef.current) {
      const headZ = camZ * 0.55;
      const headOpacity = Math.max(0, 1 - camZ / 520);
      headRef.current.style.transform = `translate3d(0, 0, ${Math.min(headZ, 460)}px)`;
      headRef.current.style.opacity = `${headOpacity}`;
      headRef.current.style.pointerEvents = headOpacity < 0.08 ? 'none' : 'auto';
    }

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const baseZ = -(lead + idx * gap);
      const relZ = baseZ + camZ; // Negative = far in fog, 0 = focal plane, Positive = passing camera
      const side = idx % 2 === 0 ? -1 : 1;

      // Fade in smoothly out of fog, fade out after passing camera
      const farFade = isMobilePortrait ? -1550 : -1800;
      let opacity = 1;
      if (relZ < farFade) {
        opacity = 0;
      } else if (relZ < -520) {
        opacity = (relZ - farFade) / (Math.abs(farFade) - 520);
      } else if (relZ > 240) {
        opacity = Math.max(0, 1 - (relZ - 240) / 480);
      }

      // Hold / door-swing past camera
      const isLast = idx === total - 1;
      const swingProgress = !isLast && relZ > 60 ? Math.min(1, (relZ - 60) / 560) : 0;

      let xPercent = 0;
      let yPercent = 0;
      let rotY = 0;

      if (isMobilePortrait) {
        xPercent = (isLast && relZ > -120 ? 0 : side * 1.2) + side * swingProgress * 45;
        yPercent = -relZ * 0.038;
        rotY = side * (-5 + swingProgress * 20);
      } else {
        const baseX = side * 24;
        xPercent = baseX + side * swingProgress * 54;
        yPercent = 0;
        rotY = side * (-16 + swingProgress * 32);
      }

      const maxScale = isMobilePortrait ? 0.86 : 1.18;
      const scale = Math.max(0.45, Math.min(maxScale, 1 + relZ / 1600));
      const brightness = Math.max(0.32, Math.min(1, 1 + relZ / 2100));

      el.style.opacity = `${Math.max(0, Math.min(1, opacity))}`;
      el.style.transform = `translate3d(${xPercent}vw, ${yPercent}vh, ${relZ}px) rotateY(${rotY}deg) scale(${scale})`;
      el.style.filter = `brightness(${brightness})`;
      el.style.zIndex = `${Math.round(50 + relZ / 50)}`;
      el.style.pointerEvents = opacity > 0.28 && relZ > -900 && relZ < 320 ? 'auto' : 'none';
    });
  };

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    updateCorridor(v);
  });

  useEffect(() => {
    updateCorridor(scrollYProgress.get());
  }, [isMobilePortrait, prefersReduced]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isMobilePortrait || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    stageRef.current.style.perspectiveOrigin = `${44 + (px - 50) * 0.14}% ${46 + (py - 50) * 0.14}%`;
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  if (prefersReduced) {
    return (
      <section id="work" className="py-24 border-t border-[#FFFFFF]/[0.1]">
        <div className="neo-container space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="neo-eyebrow text-[#FFE15A]">Selected Work</p>
              <h2 className="neo-h2">Built to be remembered.</h2>
            </div>
            <NeoPillButton label="See all work" variant="ghost" onClick={() => onNavigate('/work')} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {corridorProjects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectProject(proj.caseStudy)}
                className="text-left rounded-[24px] bg-[#1b1b1c] border border-[#FFFFFF]/[0.1] p-4 hover:border-[#173FF5] transition-colors cursor-pointer"
              >
                <div className="rounded-xl overflow-hidden bg-[#232326] border border-[#FFFFFF]/[0.1]">
                  <div className="h-8 px-3 flex items-center justify-between border-b border-[#FFFFFF]/[0.1]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                    </div>
                    <span className="text-[11px] font-mono text-[#B8BCC8] bg-[#141414]/60 px-3 py-0.5 rounded-full">
                      {proj.domain}
                    </span>
                    <span className="w-8" />
                  </div>
                  <div className="aspect-video overflow-hidden">
                    <ResilientImage
                      src={proj.image}
                      alt={proj.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={proj.name}
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
                  <span className="font-display font-bold text-2xl text-[#FFFFFF]">{proj.name}</span>
                  <span className="font-mono text-xs text-[#FFE15A]">{proj.tagLabel}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative"
      style={{ height: isMobilePortrait ? '3600px' : '5000px' }}
    >
      {/* Floating Cursor Pill */}
      {!isMobilePortrait && hoveredId && (
        <motion.div
          aria-hidden="true"
          style={{
            left: smoothCursorX,
            top: smoothCursorY,
          }}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.7, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed z-[120] -translate-x-1/2 -translate-y-1/2 pointer-events-none h-11 px-5 rounded-full bg-[#FFE15A] text-[#141414] border border-[#173FF5]/35 font-display font-semibold text-sm flex items-center gap-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.45)] whitespace-nowrap"
        >
          <span>View project</span>
          <ArrowUpRight className="w-4 h-4 text-[#173FF5]" />
        </motion.div>
      )}

      {/* Sticky 3D Camera Stage */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMove}
        onMouseLeave={() => setHoveredId(null)}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center"
        style={{
          perspective: isMobilePortrait ? '780px' : '1100px',
          perspectiveOrigin: '50% 48%',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Ambient Center Fog Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 50% at 50% 52%, rgba(23, 63, 245, 0.14), rgba(255, 225, 90, 0.06) 45%, transparent 74%)',
          }}
        />

        {/* Intro Heading inside Corridor */}
        <div
          ref={headRef}
          className="relative z-20 neo-container text-center max-w-3xl mx-auto px-5 space-y-5 will-change-transform"
        >
          <p className="neo-eyebrow text-[#FFE15A]">Selected Work · Scroll to fly through</p>
          <h2 className="neo-h2">
            <span className="block">Websites &amp; apps</span>
            <span className="block text-[#FFE15A]">built to perform.</span>
          </h2>
          <p className="neo-lead mx-auto">
            Scroll down to fly through websites, mobile apps, and custom platforms crafted by URBAN DESIGNERS.
          </p>
          <div className="pt-2 flex justify-center">
            <NeoPillButton label="View full archive" variant="ghost" onClick={() => onNavigate('/work')} />
          </div>
        </div>

        {/* 3D Project Cards */}
        {corridorProjects.map((project, idx) => (
          <button
            key={project.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => onSelectProject(project.caseStudy)}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
            className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(74vw,300px)] md:w-[min(45vw,660px)] text-left cursor-none md:cursor-none focus-visible:outline-offset-8 will-change-transform"
            style={{ transformStyle: 'preserve-3d', opacity: 0 }}
            aria-label={`Inspect ${project.name} case study`}
          >
            {/* Dark macOS Browser Window Frame */}
            <div className="rounded-[20px] overflow-hidden bg-[#1b1b1c] border border-[#FFFFFF]/[0.14] group-hover:border-[#173FF5] transition-colors duration-300 shadow-[0_36px_90px_rgba(0,0,0,0.65)]">
              <div className="h-9 px-3.5 bg-[#232326] border-b border-[#FFFFFF]/[0.1] flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                </div>
                <span className="text-[11px] font-mono text-[#B8BCC8] bg-[#141414]/80 border border-[#FFFFFF]/[0.1] px-3.5 py-0.5 rounded-full truncate">
                  {project.domain}
                </span>
                <span className="w-8 shrink-0" aria-hidden="true" />
              </div>

              <div className="aspect-video w-full overflow-hidden bg-[#141414]">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackTitle={project.name}
                />
              </div>
            </div>

            {/* Title + Brand Yellow Mono Tag Underneath */}
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 px-1">
              <span
                className="font-display font-semibold tracking-[-0.04em] leading-none text-[#FFFFFF]"
                style={{ fontSize: 'clamp(1.65rem, 3.8vw, 3.6rem)' }}
              >
                {project.name}
              </span>
              <span className="font-mono text-[10px] sm:text-xs font-medium tracking-[0.06em] uppercase text-[#FFE15A] truncate max-w-full">
                {project.tagLabel}
              </span>
            </div>
          </button>
        ))}

        {/* Bottom subtle indicator to open archive anytime */}
        <div className="absolute bottom-6 left-5 sm:left-1/2 sm:-translate-x-1/2 z-30">
          <button
            type="button"
            onClick={() => onNavigate('/work')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1b1b1c]/90 backdrop-blur-md border border-[#173FF5]/50 text-xs font-mono text-[#FFFFFF] hover:bg-[#173FF5] hover:border-[#173FF5] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Explore all {corridorProjects.length} builds</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
