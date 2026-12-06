import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CASE_STUDIES, CaseStudy, CLIENT_STORIES, RoutePath, ServiceCategory } from '../data/studioData';
import ResilientImage from '../components/ResilientImage';
import {
  EASE_ARCHITECTURAL,
  NeoPillButton,
  NeoSplitLine,
  NeoSpotlightCard,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from '../components/ScrollPrimitives';

interface WorkPageProps {
  onSelectProject: (project: CaseStudy) => void;
  onNavigate: (route: RoutePath, prefillService?: ServiceCategory) => void;
}

const CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'Interface Design',
];

export default function WorkPage({ onSelectProject, onNavigate }: WorkPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');

  const projects =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter(
          (project) =>
            project.category === selectedCategory ||
            project.disciplines.includes(selectedCategory)
        );

  return (
    <div className="bg-[#141414] text-[#FFFFFF] pt-[calc(var(--nav-h)+36px)] pb-24">
      <div className="neo-container space-y-12 sm:space-y-16">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#FFFFFF]/[0.1]">
          <div className="space-y-4 max-w-3xl">
            <p className="neo-eyebrow text-[#FFE15A]">Our Work · Selected Builds</p>
            <h1
              className="font-display font-bold tracking-[-0.045em] leading-[0.98]"
              style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.8rem)', fontStretch: '110%' }}
            >
              <NeoSplitLine inView={false}>Real websites, apps</NeoSplitLine>
              <NeoSplitLine inView={false} delay={0.08}>
                <span className="text-[#FFE15A]">&amp; brand systems we built.</span>
              </NeoSplitLine>
            </h1>
            <p className="neo-lead">
              See how we help businesses launch faster websites, intuitive mobile apps, and clear digital platforms that win more customers.
            </p>
          </div>

          <NeoPillButton
            label="Discuss your project"
            variant="primary"
            onClick={() => onNavigate('/contact')}
          />
        </div>

        {/* Interactive Category Filter */}
        <ScrollReveal yOffset={16}>
          <div
            className="w-full sm:w-auto inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#1b1b1c] border border-[#FFFFFF]/[0.14]"
            role="group"
            aria-label="Filter portfolio archive"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-display font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#FFFFFF]'
                      : 'text-[#B8BCC8] hover:text-[#FFFFFF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#173FF5]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {category === 'All' ? `All Work (${CASE_STUDIES.length})` : category}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Staggered Projects Grid in Neo macOS Window Frames */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.05, 0.15),
                  ease: EASE_ARCHITECTURAL,
                }}
              >
                <NeoSpotlightCard
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  ariaHasPopup="dialog"
                  ariaLabel={`Open ${project.title} case study`}
                  className="group h-full p-5 sm:p-6 cursor-pointer"
                >
                  <div className="h-full flex flex-col justify-between gap-6">
                    <div className="space-y-5">
                      {/* Dark macOS Window Frame */}
                      <div className="rounded-[18px] overflow-hidden border border-[#FFFFFF]/[0.14] bg-[#141414]">
                        <div className="h-8 px-3.5 bg-[#232326] border-b border-[#FFFFFF]/[0.1] flex items-center justify-between">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                          </div>
                          <span className="font-mono text-[11px] text-[#B8BCC8] bg-[#141414]/80 px-3 py-0.5 rounded-full">
                            {project.domain}
                          </span>
                          <span className="w-8" />
                        </div>

                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <ResilientImage
                            src={project.image}
                            alt={project.imageAlt}
                            loading="eager"
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            fallbackTitle={project.title}
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-[#173FF5] border border-[#FFFFFF]/25 text-[#FFFFFF] flex items-center justify-center transition-all duration-200 group-hover:bg-[#FFE15A] group-hover:text-[#141414] group-hover:rotate-45"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#B8BCC8]">
                          <span className="text-[#FFE15A]">{project.client}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.disciplines.join(' / ')}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-[#FFFFFF] group-hover:text-[#FFE15A] transition-colors">
                          {project.title}
                        </h2>

                        <p className="text-sm text-[#B8BCC8] leading-relaxed">{project.summary}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#FFFFFF]/[0.1] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display font-bold text-lg text-[#FFE15A] tabular-nums">
                          {project.metric}
                        </span>
                        <span className="font-mono text-xs text-[#B8BCC8]">
                          {project.metricLabel}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.08em] text-[#FFE15A]">
                        Open case
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </NeoSpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Client Stories Section */}
        <section aria-labelledby="client-stories-title" className="pt-8 border-t border-[#FFFFFF]/[0.1] space-y-8">
          <div className="space-y-2">
            <p className="neo-eyebrow text-[#FFE15A]">Client Stories</p>
            <h2 id="client-stories-title" className="neo-h2">
              Platforms built around <span className="text-[#FFE15A]">real work.</span>
            </h2>
          </div>

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_STORIES.map((story, index) => (
              <StaggerItem key={story.company} yOffset={24}>
                <NeoSpotlightCard className="p-7 sm:p-9 h-full">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <p className="font-mono text-xs font-semibold text-[#FFE15A]">
                        0{index + 1} / CLIENT STORY
                      </p>
                      <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-[#FFFFFF]">
                        {story.company}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-[#173FF5] text-[#FFFFFF] flex items-center justify-center shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-[#B8BCC8] leading-relaxed">
                    {story.summary}
                  </p>
                  <p className="mt-4 font-mono text-xs text-[#FFE15A]">
                    CLIENT: {story.client}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#FFFFFF]/[0.1]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8B90A0]">
                      Platform details
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {story.platform.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5 text-sm text-[#FFFFFF]/90">
                          <span aria-hidden="true" className="text-[#FFE15A] font-bold">
                            —
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </NeoSpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      </div>
    </div>
  );
}
