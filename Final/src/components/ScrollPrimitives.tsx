import { MouseEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  Variants,
} from 'motion/react';

export const EASE_ARCHITECTURAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT_EXPO: [number, number, number, number] = [0.65, 0, 0.35, 1];

export function useIsCoarsePointer(): boolean {
  const [isCoarse, setIsCoarse] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: coarse)');
    const update = () => setIsCoarse(mq.matches || window.innerWidth < 768);
    update();
    mq.addEventListener?.('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      mq.removeEventListener?.('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return isCoarse;
}

export function useIsScrolling(idleDelayMs = 280): boolean {
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let timeoutId: number | undefined;

    const handleScroll = () => {
      setIsScrolling(true);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setIsScrolling(false);
      }, idleDelayMs);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [idleDelayMs]);

  return isScrolling;
}

export function useLastScrollTimestampRef() {
  const lastScrollAtRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleScroll = () => {
      lastScrollAtRef.current = performance.now();
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return lastScrollAtRef;
}

/* Neo-style Brand Wordmark matching Urban Designers identity */
export function NeoBrandLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass =
    size === 'lg'
      ? 'text-[clamp(3.1rem,11vw,11rem)] leading-[0.88]'
      : size === 'sm'
      ? 'text-lg leading-none'
      : 'text-xl sm:text-[22px] leading-none';

  return (
    <span className={`inline-flex items-baseline gap-1.5 font-display font-bold tracking-[-0.04em] select-none ${sizeClass}`}>
      <span className="text-[#FFFFFF]">URBAN</span>
      <span
        className="text-[#FFE15A] font-semibold"
        style={
          size === 'lg'
            ? { fontSize: '0.42em', letterSpacing: '-0.02em' }
            : { fontSize: '0.68em', letterSpacing: '-0.02em' }
        }
      >
        Designers
      </span>
    </span>
  );
}

/* Duplicate roll-up label matching Neo .roll hover effect */
export function NeoRollLabel({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`neo-roll ${className}`}>
      <span data-text={text}>{text}</span>
    </span>
  );
}

/* Circular diagonal arrow badge with double-arrow swap */
export function NeoArrowBadge({
  variant = 'blue',
  className = '',
}: {
  variant?: 'dark' | 'muted' | 'accent' | 'blue';
  className?: string;
}) {
  const bgClass =
    variant === 'accent'
      ? 'bg-[#FFE15A] text-[#141414]'
      : variant === 'blue'
      ? 'bg-[#173FF5] text-[#FFFFFF]'
      : variant === 'muted'
      ? 'bg-[#173FF5]/20 text-[#FFFFFF] border border-[#173FF5]/45'
      : 'bg-[#141414] text-[#FFE15A]';

  return (
    <span aria-hidden="true" className={`neo-arrow-badge ${bgClass} ${className}`}>
      <ArrowUpRight className="w-4 h-4 arrow-main" strokeWidth={2.2} />
      <ArrowUpRight className="w-4 h-4 arrow-clone" strokeWidth={2.2} />
    </span>
  );
}

/* Neo Pill CTA Button with Magnetic Pull + Roll + Arrow Swap + Glow Ring */
interface NeoPillButtonProps {
  label: string;
  variant?: 'primary' | 'ghost';
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

export function NeoPillButton({
  label,
  variant = 'primary',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  className = '',
  fullWidth = false,
}: NeoPillButtonProps) {
  const isPrimary = variant === 'primary';
  const baseClass = isPrimary
    ? 'bg-[#FFE15A] text-[#141414] hover:shadow-[0_0_0_6px_rgba(255,225,90,0.22)]'
    : 'bg-[#1b1b1c] text-[#FFFFFF] border border-[#173FF5]/50 hover:bg-[#173FF5] hover:border-[#173FF5] hover:shadow-[0_0_0_6px_rgba(23,63,245,0.2)]';

  const content = (
    <>
      <span className="pl-2 pr-1">
        <NeoRollLabel text={label} />
      </span>
      <NeoArrowBadge variant={isPrimary ? 'blue' : 'accent'} />
    </>
  );

  const sharedClasses = `neo-hover-trigger inline-flex items-center justify-between gap-3 h-[52px] sm:h-[56px] pl-5 pr-2.5 rounded-full font-display font-semibold text-sm sm:text-[15px] tracking-[-0.01em] transition-all duration-300 cursor-pointer whitespace-nowrap select-none ${baseClass} ${
    fullWidth ? 'w-full' : ''
  } ${disabled ? 'opacity-60 pointer-events-none' : ''} ${className}`;

  return (
    <MagneticWrap strength={0.18} className={fullWidth ? 'w-full block' : 'inline-block'}>
      {href ? (
        <a href={href} target={target} rel={rel} className={sharedClasses}>
          {content}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={sharedClasses}>
          {content}
        </button>
      )}
    </MagneticWrap>
  );
}

/* Neo [data-spot] radial cursor spotlight surface + masked 1px border glow */
export function NeoSpotlightCard({
  children,
  className = '',
  onClick,
  onKeyDown,
  role,
  tabIndex,
  ariaLabel,
  ariaHasPopup,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  role?: string;
  tabIndex?: number;
  ariaLabel?: string;
  ariaHasPopup?: boolean | 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isCoarse || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--mx', '-999px');
    ref.current.style.setProperty('--my', '-999px');
  };

  return (
    <div
      ref={ref}
      onMouseMove={isCoarse ? undefined : handleMouseMove}
      onMouseLeave={isCoarse ? undefined : handleMouseLeave}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      aria-haspopup={ariaHasPopup}
      className={`neo-spot ${className}`}
    >
      <div className="relative z-[1] h-full">{children}</div>
    </div>
  );
}

/* Scroll-triggered masked line reveal matching [data-split] */
export function NeoSplitLine({
  children,
  delay = 0,
  className = '',
  inView = true,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  inView?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const isWrapperInView = useInView(wrapperRef, { once: true, amount: 'some' });

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const shouldShow = !inView || isWrapperInView;

  return (
    <span ref={wrapperRef} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '108%' }}
        animate={shouldShow ? { y: '0%' } : { y: '108%' }}
        transition={{ duration: inView ? 0.85 : 0.65, delay, ease: EASE_ARCHITECTURAL }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function CycleProgressBar({
  active,
  durationMs,
  resetKey,
  className = '',
}: {
  active: boolean;
  durationMs: number;
  resetKey: string | number;
  className?: string;
}) {
  const isScrolling = useIsScrolling(320);
  if (!active || isScrolling) return null;

  return (
    <motion.div
      key={`progress-${resetKey}`}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: durationMs / 1000, ease: 'linear' }}
      aria-hidden="true"
      className={className}
    />
  );
}

export function ScrollProgressBar() {
  const isCoarse = useIsCoarsePointer();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: isCoarse ? scrollYProgress : smoothScaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[150] origin-left bg-gradient-to-r from-[#173FF5] to-[#FFE15A] pointer-events-none transform-gpu will-change-transform"
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  yOffset = 28,
  className = '',
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: isCoarse ? Math.min(yOffset, 16) : yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: isCoarse ? 0.45 : 0.72,
        delay: isCoarse ? Math.min(delay, 0.08) : delay,
        ease: EASE_ARCHITECTURAL,
      }}
      className={`transform-gpu will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  mountImmediately?: boolean;
}

export function StaggerGroup({
  children,
  className = '',
  staggerDelay = 0.08,
  delayChildren = 0.04,
  mountImmediately = false,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  if (mountImmediately) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
}

export function StaggerItem({
  children,
  className = '',
  yOffset = 24,
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: isCoarse ? Math.min(yOffset, 14) : yOffset },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: isCoarse ? 0.4 : 0.68,
        ease: EASE_ARCHITECTURAL,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={`transform-gpu will-change-transform ${className}`}>
      {children}
    </motion.div>
  );
}

interface MaskLineRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MaskLineReveal({
  children,
  delay = 0,
  className = '',
}: MaskLineRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.9,
          delay,
          ease: EASE_ARCHITECTURAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface HighlightSweepProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function HighlightSweep({
  children,
  delay = 0.28,
  className = '',
}: HighlightSweepProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <span className={`inline-block text-[#FFE15A] ${className}`}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      initial={{ opacity: 0.25 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.65, delay, ease: EASE_ARCHITECTURAL }}
      className={`inline-block text-[#FFE15A] ${className}`}
      style={{ textShadow: '0 0 22px rgba(255, 225, 90, 0.25)' }}
    >
      {children}
    </motion.span>
  );
}

interface AnimatedMetricValueProps {
  value: string;
  className?: string;
  duration?: number;
}

export function AnimatedMetricValue({
  value,
  className = '',
  duration = 1.6,
}: AnimatedMetricValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();

  const match = value.match(/^([^0-9.-]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match?.[1] ?? '';
  const targetNum = match ? parseFloat(match[2]) : null;
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0;
  const suffix = match?.[3] ?? '';

  const [displayText, setDisplayText] = useState(value);

  useEffect(() => {
    if (prefersReduced || targetNum === null || !isInView) {
      setDisplayText(value);
      return;
    }

    const controls = animate(0, targetNum, {
      duration,
      ease: EASE_ARCHITECTURAL,
      onUpdate: (latest) => {
        const formatted = decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString();
        setDisplayText(`${prefix}${formatted}${suffix}`);
      },
      onComplete: () => {
        setDisplayText(value);
      },
    });

    return () => controls.stop();
  }, [isInView, targetNum, decimals, prefix, suffix, value, prefersReduced, duration]);

  return (
    <span ref={ref} className={className}>
      {displayText}
    </span>
  );
}

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function SpotlightSurface({
  children,
  className = '',
  glowColor = 'rgba(23, 63, 245, 0.14)',
}: SpotlightSurfaceProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 68%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isCoarse) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    if (isCoarse) return;
    mouseX.set(-300);
    mouseY.set(-300);
  };

  return (
    <div
      onMouseMove={isCoarse ? undefined : handleMouseMove}
      onMouseLeave={isCoarse ? undefined : handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {!prefersReduced && !isCoarse && (
        <motion.div
          aria-hidden="true"
          style={{ background }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface TiltStage3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

function DesktopTiltStage3D({
  children,
  className = '',
  maxTilt = 4.5,
}: TiltStage3DProps) {
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * maxTilt * 2);
    rawRotateY.set(px * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div
      style={{ perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function TiltStage3D({
  children,
  className = '',
  maxTilt = 4.5,
}: TiltStage3DProps) {
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  if (prefersReduced || isCoarse) {
    return <div className={className}>{children}</div>;
  }

  return (
    <DesktopTiltStage3D className={className} maxTilt={maxTilt}>
      {children}
    </DesktopTiltStage3D>
  );
}

interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

function DesktopMagneticWrap({
  children,
  className = '',
  strength = 0.22,
}: MagneticWrapProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className || 'inline-block'}
    >
      {children}
    </motion.div>
  );
}

export function MagneticWrap({
  children,
  className = '',
  strength = 0.22,
}: MagneticWrapProps) {
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  if (prefersReduced || isCoarse) {
    return <div className={className || 'inline-block'}>{children}</div>;
  }

  return (
    <DesktopMagneticWrap className={className} strength={strength}>
      {children}
    </DesktopMagneticWrap>
  );
}

/* Neo Scroll-Velocity Marquee: drifts continuously, flips direction & skews ±7deg with scroll velocity, pauses on hover */
interface ScrollVelocityMarqueeProps {
  children: ReactNode;
  baseSpeed?: number;
  className?: string;
}

function DesktopVelocityMarquee({
  children,
  baseSpeed = 3.2,
  className = '',
}: ScrollVelocityMarqueeProps) {
  const baseX = useMotionValue(0);
  const isPausedRef = useRef(false);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.5], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-2400, 0, 2400], [7, 0, -7], {
    clamp: true,
  });

  const x = useTransform(baseX, (v) => {
    const wrapped = (((v % 50) + 50) % 50) - 50;
    return `${wrapped}%`;
  });

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    if (isPausedRef.current) return;
    let moveBy = directionFactor.current * baseSpeed * (delta / 1000);

    if (velocityFactor.get() < -0.05) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0.05) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(velocityFactor.get()), 2.5);
    baseX.set(baseX.get() - moveBy);
  });

  return (
    <div
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        style={{ x, skewX }}
        className="flex w-max whitespace-nowrap will-change-transform transform-gpu"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollVelocityMarquee({
  children,
  baseSpeed = 3.2,
  className = '',
}: ScrollVelocityMarqueeProps) {
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (isCoarse) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <div className="flex w-max whitespace-nowrap animate-[neo-marquee_24s_linear_infinite]">
          {children}
        </div>
      </div>
    );
  }

  return (
    <DesktopVelocityMarquee baseSpeed={baseSpeed} className={className}>
      {children}
    </DesktopVelocityMarquee>
  );
}

interface ScrollScaleStageProps {
  children: ReactNode;
  className?: string;
}

function DesktopScrollScaleStage({ children, className = '' }: ScrollScaleStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [20, 0]);

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ scale, y }} className="transform-gpu will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollScaleStage({ children, className = '' }: ScrollScaleStageProps) {
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  if (prefersReduced || isCoarse) {
    return <div className={className}>{children}</div>;
  }

  return <DesktopScrollScaleStage className={className}>{children}</DesktopScrollScaleStage>;
}

interface ScrollParallaxMediaProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

function DesktopScrollParallaxMedia({
  children,
  className = '',
  offset = 24,
}: ScrollParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-full scale-[1.06] transform-gpu will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollParallaxMedia({
  children,
  className = '',
  offset = 24,
}: ScrollParallaxMediaProps) {
  const prefersReduced = useReducedMotion();
  const isCoarse = useIsCoarsePointer();

  if (prefersReduced || isCoarse) {
    return <div className={className}>{children}</div>;
  }

  return (
    <DesktopScrollParallaxMedia className={className} offset={offset}>
      {children}
    </DesktopScrollParallaxMedia>
  );
}
