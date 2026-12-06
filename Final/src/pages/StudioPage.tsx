import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { BRAND, PROCESS_STAGES, RoutePath, STUDIO_FAQS, STUDIO_METRICS } from '../data/studioData';
import ResilientImage from '../components/ResilientImage';
import {
  AnimatedMetricValue,
  NeoPillButton,
  NeoSplitLine,
  NeoSpotlightCard,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from '../components/ScrollPrimitives';

interface StudioPageProps {
  onNavigate: (route: RoutePath) => void;
}

const ENGAGEMENT_MODELS = [
  {
    index: '01.',
    title: 'Quick Website & Design Sprint',
    idealFor: 'New product launches & company websites',
    duration: '3–5 Weeks',
    description:
      'A focused plan covering clean page design, fast website build, and clear weekly progress updates until launch.',
  },
  {
    index: '02.',
    title: 'Full Website or App Build',
    idealFor: 'Complete business sites, customer portals & mobile apps',
    duration: '6–12 Weeks',
    description:
      'End-to-end work from early sketches and clickable screen previews to a fully tested website or mobile app ready for customers.',
  },
  {
    index: '03.',
    title: 'Monthly Design & Dev Support',
    idealFor: 'Growing companies launching regular updates',
    duration: 'Monthly Plan',
    description:
      'Ongoing senior design and development help to keep your website, app, and customer experience fresh and converting.',
  },
];

export default function StudioPage({ onNavigate }: StudioPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="bg-[#141414] text-[#FFFFFF] pt-[calc(var(--nav-h)+36px)] pb-24">
      <div className="neo-container space-y-16 sm:space-y-20">
        {/* Studio Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#FFFFFF]/[0.1]">
          <div className="lg:col-span-6 space-y-5">
            <p className="neo-eyebrow text-[#FFE15A]">About {BRAND.name}</p>
            <h1
              className="font-display font-bold tracking-[-0.045em] leading-[0.98]"
              style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.6rem)', fontStretch: '110%' }}
            >
              <NeoSplitLine inView={false}>Simple, clear design backed by</NeoSplitLine>
              <NeoSplitLine inView={false} delay={0.08}>
                <span className="text-[#FFE15A]">reliable development.</span>
              </NeoSplitLine>
            </h1>
            <p className="neo-lead">
              Built around <strong className="text-[#FFFFFF]">{BRAND.tagline}</strong>, URBAN DESIGNERS creates websites and mobile apps that look professional, load fast, and earn customer trust.
            </p>
            <div className="pt-2">
              <NeoPillButton
                label="Work with our team"
                variant="primary"
                onClick={() => onNavigate('/contact')}
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[24px] overflow-hidden border border-[#173FF5]/45 bg-[#1b1b1c]">
              <div className="h-8 px-3.5 bg-[#232326] border-b border-[#FFFFFF]/[0.1] flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                </div>
                <span className="font-mono text-[11px] text-[#B8BCC8]">urbandesigners.studio</span>
                <span className="w-8" />
              </div>
              <div className="aspect-[16/10] overflow-hidden group">
                <ResilientImage
                  src={BRAND.heroImage}
                  alt="URBAN DESIGNERS minimalist workspace"
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  fallbackTitle="URBAN DESIGNERS Studio"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <StaggerGroup staggerDelay={0.08} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STUDIO_METRICS.map((metric) => (
            <StaggerItem key={metric.label} yOffset={24} className="h-full">
              <NeoSpotlightCard className="h-full p-5 sm:p-6 space-y-2">
                <p className="font-display font-bold text-3xl sm:text-4xl text-[#FFE15A] tabular-nums">
                  <AnimatedMetricValue value={metric.value} />
                </p>
                <p className="font-display font-semibold text-sm text-[#FFFFFF]">{metric.label}</p>
                <p className="text-xs text-[#B8BCC8] leading-relaxed">{metric.context}</p>
              </NeoSpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Brand Ethos Yellow Showcase */}
        <ScrollReveal yOffset={24}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-[#FFE15A] text-[#141414] rounded-[32px] p-7 sm:p-11">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#173FF5]">
                Our Brand Ethos
              </p>
              <h2
                className="font-display font-bold tracking-[-0.04em] leading-[1.02]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)' }}
              >
                Built to turn business ideas into clear, high-trust digital products.
              </h2>
              <p className="text-sm sm:text-base text-[#141414]/85 leading-relaxed max-w-xl">
                Guided by <strong>{BRAND.tagline}</strong>, URBAN DESIGNERS unites strategic UI/UX design with fast, reliable engineering—so every website and mobile app earns trust from the very first tap.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Clarity First', detail: 'Focused, zero-clutter customer journeys' },
                  { label: 'Sub-Second Speed', detail: 'Fast builds tuned under 0.8s load' },
                  { label: '100% Ownership', detail: 'Complete code & brand file handoff' },
                ].map((pillar) => (
                  <div
                    key={pillar.label}
                    className="rounded-2xl bg-[#141414] text-[#FFFFFF] p-4 border border-[#173FF5]/35"
                  >
                    <p className="font-display font-bold text-xs text-[#FFE15A]">{pillar.label}</p>
                    <p className="text-[11px] text-[#B8BCC8] leading-snug mt-1">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[290px] aspect-square rounded-[28px] bg-white border border-[#173FF5]/25 shadow-2xl overflow-hidden flex items-center justify-center">
                <img
                  src={BRAND.logos.whiteBg}
                  alt="URBAN DESIGNERS brand monogram"
                  className="w-full h-full object-contain scale-[1.7]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 3-Stage Process */}
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="neo-eyebrow text-[#FFE15A]">How We Work</p>
            <h2 className="neo-h2">
              Three clear steps. <span className="text-[#FFE15A]">No surprises.</span>
            </h2>
          </div>

          <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROCESS_STAGES.map((stage) => (
              <StaggerItem key={stage.index} yOffset={24} className="h-full">
                <NeoSpotlightCard className="h-full p-7 space-y-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-sm font-semibold text-[#FFE15A] tabular-nums">
                      {stage.index}
                    </span>
                    <h3 className="font-display font-semibold text-2xl text-[#FFFFFF]">
                      {stage.word}
                    </h3>
                  </div>
                  <p className="font-semibold text-sm text-[#FFFFFF]/95">{stage.title}</p>
                  <p className="text-sm text-[#B8BCC8] leading-relaxed">{stage.description}</p>
                </NeoSpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Engagement Models */}
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="neo-eyebrow text-[#FFE15A]">Ways to Work Together</p>
            <h2 className="neo-h2">
              Flexible plans to <span className="text-[#FFE15A]">fit your stage.</span>
            </h2>
          </div>

          <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ENGAGEMENT_MODELS.map((model) => (
              <StaggerItem key={model.index} yOffset={24} className="h-full">
                <NeoSpotlightCard className="h-full p-7 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="font-semibold text-[#FFE15A] tabular-nums">{model.index}</span>
                      <span className="text-[#B8BCC8]">{model.duration}</span>
                    </div>
                    <h3 className="font-display font-semibold text-xl text-[#FFFFFF]">
                      {model.title}
                    </h3>
                    <p className="font-mono text-xs text-[#FFE15A]">{model.idealFor}</p>
                    <p className="text-sm text-[#B8BCC8] leading-relaxed">{model.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex items-center gap-1.5 font-display font-semibold text-sm text-[#FFE15A] hover:underline cursor-pointer"
                  >
                    Ask about this plan
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </NeoSpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Company FAQs */}
        <section className="space-y-8 pt-8 border-t border-[#FFFFFF]/[0.1]" aria-label="Brand and Company FAQs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="neo-eyebrow text-[#FFE15A]">Company &amp; Brand FAQs</p>
              <h2 className="neo-h2">
                Common questions <span className="text-[#FFE15A]">answered clearly.</span>
              </h2>
            </div>

            <NeoPillButton
              label="Ask a direct question"
              variant="ghost"
              onClick={() => onNavigate('/contact')}
            />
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
                    className="group w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="font-display font-semibold text-lg sm:text-xl text-[#FFFFFF] group-hover:text-[#FFE15A] transition-colors">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-11 h-11 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#173FF5] border-[#173FF5] text-[#FFFFFF]'
                          : 'border-[#FFFFFF]/[0.18] text-[#FFFFFF] group-hover:border-[#173FF5] group-hover:bg-[#173FF5]'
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
                      <p className="pb-6 text-sm sm:text-base text-[#B8BCC8] leading-relaxed max-w-3xl">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
