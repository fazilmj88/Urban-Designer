import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { NeoBrandLogo } from './ScrollPrimitives';

interface PreloaderProps {
  onLiftStart?: () => void;
  onComplete?: () => void;
}

export default function Preloader({ onLiftStart, onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'loading' | 'fade' | 'lift' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'loading';
  });

  useEffect(() => {
    if (phase === 'done') {
      onLiftStart?.();
      onComplete?.();
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setPhase('fade');
    }, 880);

    const liftTimer = window.setTimeout(() => {
      setPhase('lift');
      onLiftStart?.();
    }, 1150);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2050);

    // Failsafe in case timers throttle
    const failsafeTimer = window.setTimeout(() => {
      setPhase('done');
      onLiftStart?.();
      onComplete?.();
    }, 4200);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
      window.clearTimeout(failsafeTimer);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === 'done' || prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: '0%' }}
      animate={{ y: phase === 'lift' ? '-100%' : '0%' }}
      transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
      className="fixed inset-0 z-[300] bg-[#141414] flex flex-col items-center justify-center gap-5 pointer-events-none select-none will-change-transform"
    >
      <motion.div
        animate={{ opacity: phase === 'fade' || phase === 'lift' ? 0 : 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="flex flex-col items-center gap-5"
      >
        <div className="scale-110">
          <NeoBrandLogo size="md" />
        </div>

        <div className="w-[150px] h-[2px] bg-[#FFFFFF]/[0.16] overflow-hidden rounded-full">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            className="w-full h-full bg-gradient-to-r from-[#173FF5] to-[#FFE15A] origin-left"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
