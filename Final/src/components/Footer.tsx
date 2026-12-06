import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BRAND, RoutePath, SERVICES, ServiceCategory } from '../data/studioData';
import { NeoBrandLogo } from './ScrollPrimitives';

interface FooterProps {
  onNavigate: (route: RoutePath, prefillService?: ServiceCategory) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const innerY = useTransform(scrollYProgress, [0, 1], ['-30%', '0%']);

  return (
    <footer
      ref={footerRef}
      className="bg-[#141414] text-[#FFFFFF] border-t border-[#FFFFFF]/[0.1] overflow-x-clip overflow-y-hidden"
    >
      <motion.div
        style={prefersReduced ? undefined : { y: innerY }}
        className="neo-container pt-14 sm:pt-20 pb-8 space-y-12 sm:space-y-16 will-change-transform"
      >
        {/* Top Row: Brand Signature + 2-Column Link Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FFFFFF]/[0.1]">
          <div className="md:col-span-6 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer text-left"
              aria-label={`${BRAND.name} home`}
            >
              <NeoBrandLogo size="md" />
            </button>

            <div className="space-y-1 font-mono text-xs text-[#B8BCC8]">
              <p className="text-[#FFFFFF] font-medium">{BRAND.name}</p>
              <p className="text-[#FFE15A]">{BRAND.tagline}</p>
            </div>

            <div className="space-y-1.5 text-sm text-[#B8BCC8]">
              <a
                href={`mailto:${BRAND.email}`}
                className="neo-link-underline hover:text-[#FFFFFF] transition-colors block w-fit"
              >
                {BRAND.email}
              </a>
              <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1 font-mono text-xs tabular-nums">
                {BRAND.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={`tel:+91${phone.raw}`}
                    className="neo-link-underline hover:text-[#FFE15A] transition-colors"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-8 text-sm">
            <ul className="space-y-3 text-[#B8BCC8]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="neo-link-underline hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/work')}
                  className="neo-link-underline hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="neo-link-underline hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/studio')}
                  className="neo-link-underline hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Studio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="neo-link-underline hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>

            <ul className="space-y-3 text-[#B8BCC8]">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services', srv.title)}
                    className="neo-link-underline hover:text-[#FFFFFF] transition-colors text-left cursor-pointer"
                  >
                    {srv.title}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={`https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
                    'Hello URBAN DESIGNERS team, I have a quick inquiry.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-link-underline hover:text-[#FFE15A] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-link-underline hover:text-[#FFE15A] transition-colors"
                >
                  Instagram ({BRAND.instagram.handle})
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Full-Width Giant Wordmark */}
        <div className="pt-2 overflow-hidden">
          <NeoBrandLogo size="lg" />
        </div>

        {/* Bottom Copyright Bar (padded right 72px so chat FAB never overlaps) */}
        <div className="pt-2 pr-[72px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-[#8B90A0]">
          <p>
            © {year} {BRAND.name} · {BRAND.location}
          </p>
          <p>{BRAND.tagline}</p>
        </div>
      </motion.div>
    </footer>
  );
}
