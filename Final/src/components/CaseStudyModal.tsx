import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CaseStudy, ServiceCategory } from '../data/studioData';
import ResilientImage from './ResilientImage';
import { NeoPillButton } from './ScrollPrimitives';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onCommission: (service: ServiceCategory) => void;
}

export default function CaseStudyModal({
  project,
  onClose,
  onCommission,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[140] bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#1b1b1c] text-[#FFFFFF] rounded-[28px] border border-[#FFFFFF]/[0.16] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden max-h-[92dvh] flex flex-col"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[#FFFFFF]/[0.1] bg-[#232326] shrink-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-xs text-[#B8BCC8] min-w-0">
                <span className="font-semibold text-[#FFE15A]">{project.client}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.disciplines.join(' / ')}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-[#FFFFFF]/[0.18] bg-[#141414] flex items-center justify-center text-[#FFFFFF] hover:border-[#173FF5] hover:bg-[#173FF5] transition-colors shrink-0 cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-8 space-y-7 sm:space-y-8">
              <div className="space-y-2.5">
                <h2
                  id="case-study-modal-title"
                  className="font-display font-semibold text-2xl sm:text-4xl tracking-[-0.03em] text-[#FFFFFF]"
                >
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-[#B8BCC8] leading-relaxed max-w-2xl">
                  {project.summary}
                </p>
              </div>

              {/* Project Image inside macOS dark window */}
              <div className="rounded-[20px] overflow-hidden border border-[#FFFFFF]/[0.14] bg-[#141414]">
                <div className="h-8 px-3.5 bg-[#232326] border-b border-[#FFFFFF]/[0.1] flex items-center justify-between">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/20" />
                  </div>
                  <span className="font-mono text-[11px] text-[#B8BCC8]">{project.domain}</span>
                  <span className="w-8" />
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    loading="eager"
                    className="w-full h-full object-cover"
                    fallbackTitle={project.title}
                  />
                </div>
              </div>

              {/* Outcome Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-[#173FF5]/35 rounded-2xl p-5 bg-[#232326]">
                {project.results.map((result) => (
                  <div key={result.label} className="space-y-1">
                    <p className="font-display font-bold text-2xl text-[#FFE15A] tabular-nums">
                      {result.value}
                    </p>
                    <p className="font-mono text-xs text-[#B8BCC8]">{result.label}</p>
                  </div>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#FFE15A]">
                    01. The Problem
                  </h3>
                  <p className="text-sm text-[#B8BCC8] leading-relaxed">{project.challenge}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#FFE15A]">
                    02. How We Solved It
                  </h3>
                  <p className="text-sm text-[#B8BCC8] leading-relaxed">{project.solution}</p>
                </div>
              </div>

              {/* Deliverables */}
              <div className="pt-5 border-t border-[#FFFFFF]/[0.1]">
                <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#B8BCC8] mb-3.5">
                  What We Delivered
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#FFFFFF]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FFE15A] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTA Bar */}
            <div className="px-6 py-4 border-t border-[#FFFFFF]/[0.1] bg-[#232326] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
              <p className="text-sm text-[#B8BCC8]">
                Want similar results for your business?
              </p>
              <NeoPillButton
                label="Discuss a similar project"
                variant="primary"
                onClick={() => {
                  const targetService = project.category;
                  onClose();
                  onCommission(targetService);
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
