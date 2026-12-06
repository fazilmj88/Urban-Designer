import { MouseEvent, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { BRAND } from '../data/studioData';
import { EASE_ARCHITECTURAL, useIsCoarsePointer } from './ScrollPrimitives';

interface HeroLightningStageProps {
  ready: boolean;
}

/**
 * Displays the original transparent URBAN DESIGNERS logo with motion matching
 * the uploaded Untitled_design.mp4 reference (clean ~0.75s opacity fade-in
 * settling smoothly), paired with subtle 3D pointer tilt and a static fallback
 * when prefers-reduced-motion is active.
 */
export default function HeroLightningStage({ ready }: HeroLightningStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 120, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 120, damping: 22 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isCoarse || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 8);
    rawRotateX.set(-py * 7);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center w-full h-[220px] sm:h-[310px] lg:h-[380px] select-none"
      style={{ perspective: 1000 }}
    >
      {/* Subtle, non-neon soft backdrop for crisp royal-blue legibility on #141414 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[270px] sm:w-[370px] lg:w-[420px] h-[230px] sm:h-[310px] lg:h-[350px] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse 68% 64% at 50% 50%, rgba(255, 255, 255, 0.14) 0%, rgba(23, 63, 245, 0.06) 52%, transparent 78%)',
        }}
      />

      {/* Original Transparent Urban Designers Logo — 0.75s clean fade-in matching Untitled_design.mp4 */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
        animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.75, delay: 0.12, ease: EASE_ARCHITECTURAL }}
        style={
          prefersReduced || isCoarse
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className="relative z-10 w-[215px] sm:w-[300px] lg:w-[360px]"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src={BRAND.logos.heroTransparent}
            alt="URBAN DESIGNERS — Design. Define. Deliver."
            loading="eager"
            decoding="async"
            fetchPriority="high"
            draggable={false}
            className="w-full h-auto object-contain"
            style={{
              filter:
                'drop-shadow(0 0 1.2px rgba(255, 255, 255, 0.85)) drop-shadow(0 10px 24px rgba(0, 0, 0, 0.45))',
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
