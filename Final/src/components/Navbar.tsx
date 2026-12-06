import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND, RoutePath } from '../data/studioData';
import {
  EASE_ARCHITECTURAL,
  NeoArrowBadge,
  NeoBrandLogo,
  NeoRollLabel,
} from './ScrollPrimitives';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  onScrollStateChange?: (isScrolled: boolean) => void;
}

const NAV_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Home', route: '/' },
  { label: 'Work', route: '/work' },
  { label: 'Services', route: '/services' },
  { label: 'Studio', route: '/studio' },
  { label: 'Contact', route: '/contact' },
];

export default function Navbar({
  currentRoute,
  onNavigate,
  onScrollStateChange,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [hoveredRoute, setHoveredRoute] = useState<RoutePath | null>(null);
  const lastYRef = useRef(0);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleScroll = () => {
      const y = window.scrollY;
      const scrolled = y > 48;
      setIsScrolled(scrolled);
      onScrollStateChange?.(scrolled);

      const threshold = window.innerHeight * 0.6;
      if (y > threshold && y > lastYRef.current + 6 && !mobileOpen) {
        setIsHidden(true);
      } else if (y < lastYRef.current - 6 || y <= threshold) {
        setIsHidden(false);
      }
      lastYRef.current = y;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen, onScrollStateChange]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (mobileOpen) {
      document.documentElement.style.overflow = 'hidden';
      setIsHidden(false);
    } else {
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (route: RoutePath) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const pillTarget = hoveredRoute ?? currentRoute;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] pointer-events-none transition-transform duration-500 ${
          isHidden ? '-translate-y-[130%]' : 'translate-y-0'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <div
          className={`pointer-events-auto mx-auto transition-all duration-700 flex items-center justify-between gap-3 ${
            isScrolled
              ? 'mt-3 sm:mt-4 max-w-[820px] h-[60px] px-3.5 sm:px-5 rounded-full bg-[#141414]/[0.82] backdrop-blur-xl backdrop-saturate-150 border border-[#FFFFFF]/[0.16] shadow-[0_18px_50px_rgba(0,0,0,0.5),0_0_0_1px_rgba(23,63,245,0.16)] mx-3 sm:mx-auto'
              : 'max-w-[1520px] h-[68px] lg:h-[72px] px-[var(--gutter)] bg-transparent border border-transparent'
          }`}
          style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          {/* Left: URBAN DESIGNERS Brand Mark */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            aria-label={`${BRAND.name} home`}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer rounded-full py-1 focus-visible:outline-offset-4"
          >
            <NeoBrandLogo size="sm" />
          </button>

          {/* Center: Desktop Floating Glass Links with Sliding Pill */}
          <nav
            className="hidden md:flex items-center gap-1 relative"
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredRoute(null)}
          >
            {NAV_LINKS.map((item) => {
              const isPillHere = pillTarget === item.route;
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onMouseEnter={() => setHoveredRoute(item.route)}
                  onClick={() => handleLinkClick(item.route)}
                  className={`neo-hover-trigger relative px-4 h-10 rounded-full text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                    isPillHere || isActive
                      ? 'text-[#FFFFFF]'
                      : 'text-[#B8BCC8] hover:text-[#FFFFFF]'
                  }`}
                >
                  {isPillHere && (
                    <motion.span
                      layoutId="neo-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#173FF5] shadow-[0_6px_18px_rgba(23,63,245,0.35)] z-0"
                    />
                  )}
                  <span className="relative z-10">
                    <NeoRollLabel text={item.label} />
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: Yellow Pill CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="neo-hover-trigger hidden md:inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#FFE15A] text-[#141414] font-display font-semibold text-sm tracking-[-0.01em] hover:shadow-[0_0_0_5px_rgba(255,225,90,0.2)] transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              <NeoRollLabel text="Start a project" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#FFFFFF]/[0.18] bg-[#1b1b1c]/90 text-[#FFFFFF] hover:border-[#173FF5] hover:bg-[#173FF5] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <span className="relative w-4 h-3 flex flex-col justify-between items-center" aria-hidden="true">
                <span
                  className={`block w-4 h-[1.5px] bg-current rounded-full transition-transform duration-300 ${
                    mobileOpen ? 'translate-y-[5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block w-4 h-[1.5px] bg-current rounded-full transition-transform duration-300 ${
                    mobileOpen ? '-translate-y-[5px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Radial Clip-Path Fullscreen Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`md:hidden fixed inset-0 z-[95] bg-[#141414] neo-mobile-drawer ${
          mobileOpen ? 'is-open pointer-events-auto' : 'pointer-events-none'
        } flex flex-col justify-between px-6 pt-24 pb-8 overflow-y-auto`}
      >
        <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item, idx) => {
            const isActive = currentRoute === item.route;
            return (
              <motion.button
                key={item.route}
                type="button"
                initial={false}
                animate={
                  mobileOpen
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 18 }
                }
                transition={{
                  duration: 0.45,
                  delay: mobileOpen ? 0.18 + idx * 0.055 : 0,
                  ease: EASE_ARCHITECTURAL,
                }}
                onClick={() => handleLinkClick(item.route)}
                className={`text-left font-display font-semibold tracking-[-0.04em] leading-[1.08] py-1.5 transition-colors cursor-pointer ${
                  isActive ? 'text-[#FFE15A]' : 'text-[#FFFFFF] hover:text-[#FFE15A]'
                }`}
                style={{ fontSize: 'clamp(2.2rem, 10vw, 3.4rem)' }}
              >
                {item.label}
              </motion.button>
            );
          })}
        </nav>

        <div className="space-y-4 pt-6 border-t border-[#FFFFFF]/[0.1]">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="w-full h-[54px] pl-6 pr-2.5 rounded-full bg-[#FFE15A] text-[#141414] font-display font-semibold text-base flex items-center justify-between cursor-pointer"
          >
            <span>Start a project</span>
            <NeoArrowBadge variant="blue" />
          </button>

          <div className="flex flex-col gap-1.5 text-xs font-mono text-[#B8BCC8]">
            <a href={`tel:+91${BRAND.phones[0].raw}`} className="hover:text-[#FFE15A]">
              {BRAND.phones[0].display}
            </a>
            <a href={`mailto:${BRAND.email}`} className="hover:text-[#FFE15A] break-all">
              {BRAND.email}
            </a>
          </div>
          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FFE15A]"
          >
            Instagram {BRAND.instagram.handle}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}
