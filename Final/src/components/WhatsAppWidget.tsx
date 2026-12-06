import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquare, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, RoutePath, SERVICES } from '../data/studioData';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actions?: { label: string; route?: RoutePath; href?: string }[];
}

interface WhatsAppWidgetProps {
  isScrolled?: boolean;
  onNavigate?: (route: RoutePath) => void;
}

const QUICK_CHIPS = [
  'Packages & pricing',
  'Services',
  'Portfolio',
  'How it works',
  'Talk on WhatsApp',
];

function buildBotReply(topic: string): Omit<ChatMessage, 'id' | 'sender'> {
  const lower = topic.toLowerCase();
  if (lower.includes('package') || lower.includes('pric') || lower.includes('cost')) {
    return {
      text: 'Projects start at ₹35,000 for focused Sprint websites (3–5 weeks). Full Web & Mobile App builds take 6–12 weeks, and you own 100% of the code and Figma design files.',
      actions: [
        { label: 'Get a quote', route: '/contact' },
        { label: 'View services', route: '/services' },
      ],
    };
  }
  if (lower.includes('service') || lower.includes('build')) {
    return {
      text: `We cover 4 core disciplines: ${SERVICES.map((s) => s.title).join(', ')}. Every build is custom-engineered for sub-0.8s load speed.`,
      actions: [{ label: 'Explore services', route: '/services' }],
    };
  }
  if (lower.includes('work') || lower.includes('portfolio') || lower.includes('project')) {
    return {
      text: 'Recent builds include Arc Studio (0.6s load), Urban Flow (4.9★ transit app), Finalytics (+142% daily users), Kinetix UI Kit, 1 by 2 Studio, and TN 29 Exports.',
      actions: [{ label: 'See our work', route: '/work' }],
    };
  }
  if (lower.includes('how') || lower.includes('process')) {
    return {
      text: 'We follow Design. Define. Deliver.: (01) Plan clear page flows, (02) Define your colors, typography & screen standards, and (03) Build & launch with weekly previews.',
      actions: [{ label: 'About studio', route: '/studio' }],
    };
  }
  return {
    text: `You can chat directly with URBAN DESIGNERS on WhatsApp (${BRAND.phones[0].display} or ${BRAND.phones[1].display}) or email ${BRAND.email}.`,
    actions: [
      {
        label: 'Open WhatsApp',
        href: `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
          `Hello URBAN DESIGNERS, inquiry from website: ${topic}`
        )}`,
      },
      { label: 'Contact form', route: '/contact' },
    ],
  };
}

export default function WhatsAppWidget({ isScrolled = true, onNavigate }: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isOverYellow, setIsOverYellow] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [selectedLine, setSelectedLine] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hi. This assistant covers URBAN DESIGNERS: services, pricing (from ₹35,000), portfolio, process, and direct WhatsApp support.',
    },
  ]);

  const scrollBoxRef = useRef<HTMLDivElement>(null);

  // Invert FAB colors (.is-ink) when floating over the yellow #enquire panel
  useEffect(() => {
    const checkOverlap = () => {
      const enquire = document.getElementById('enquire');
      if (!enquire) {
        setIsOverYellow(false);
        return;
      }
      const rect = enquire.getBoundingClientRect();
      const fabY = window.innerHeight - 50;
      setIsOverYellow(rect.top <= fabY && rect.bottom >= fabY);
    };
    checkOverlap();
    window.addEventListener('scroll', checkOverlap, { passive: true });
    window.addEventListener('resize', checkOverlap, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkOverlap);
      window.removeEventListener('resize', checkOverlap);
    };
  }, []);

  useEffect(() => {
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = buildBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `b-${Date.now() + 1}`, sender: 'bot', ...reply },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    sendQuery(inputValue);
    setInputValue('');
  };

  const phone = BRAND.phones[selectedLine];
  const directWhatsappUrl = `https://wa.me/${phone.wa}?text=${encodeURIComponent(
    'Hello URBAN DESIGNERS, I would like to discuss a project.'
  )}`;

  // Hide FAB at top on small mobile screens (<640px) so hero CTAs are completely unobstructed
  const mobileHiddenClass = !isScrolled && !isOpen ? 'max-sm:opacity-0 max-sm:pointer-events-none max-sm:scale-90' : '';

  return (
    <div className="fixed bottom-[22px] right-[22px] z-[110] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[min(calc(100vw-2rem),380px)] h-[min(540px,calc(100dvh-116px))] flex flex-col bg-[#1b1b1c] text-[#FFFFFF] rounded-[24px] border border-[#FFFFFF]/[0.16] shadow-[0_32px_90px_rgba(0,0,0,0.72)] overflow-hidden"
            role="dialog"
            aria-label="URBAN DESIGNERS Assistant"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#FFFFFF]/[0.1] bg-[#141414] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FFE15A]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FFFFFF]">
                  URBAN DESIGNERS ASSISTANT
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-[#173FF5] text-[#B8BCC8] hover:text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollBoxRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#173FF5] text-[#FFFFFF] font-medium'
                        : 'bg-[#232326] border border-[#FFFFFF]/[0.1] text-[#FFFFFF]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {msg.actions.map((act, idx) =>
                        act.href ? (
                          <a
                            key={act.label}
                            href={act.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`px-3.5 py-1.5 rounded-full text-xs font-display font-semibold ${
                              idx === 0
                                ? 'bg-[#FFE15A] text-[#141414]'
                                : 'bg-[#173FF5] text-[#FFFFFF]'
                            }`}
                          >
                            {act.label}
                          </a>
                        ) : (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => {
                              setIsOpen(false);
                              if (act.route) onNavigate?.(act.route);
                            }}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-display font-semibold cursor-pointer ${
                              idx === 0
                                ? 'bg-[#FFE15A] text-[#141414]'
                                : 'bg-[#173FF5] text-[#FFFFFF]'
                            }`}
                          >
                            {act.label}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Topic Chips + WhatsApp Line Switch */}
            <div className="px-4 pt-3 pb-2 border-t border-[#FFFFFF]/[0.1] space-y-2.5 shrink-0">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendQuery(chip)}
                    className="px-3 py-1 rounded-full border border-[#FFFFFF]/[0.15] bg-[#232326] hover:border-[#173FF5] hover:bg-[#173FF5] hover:text-[#FFFFFF] text-xs text-[#FFFFFF]/90 transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#B8BCC8]">
                <div className="flex items-center gap-1.5">
                  {BRAND.phones.map((p, idx) => (
                    <button
                      key={p.raw}
                      type="button"
                      onClick={() => setSelectedLine(idx)}
                      className={`px-2 py-0.5 rounded-full border cursor-pointer tabular-nums ${
                        selectedLine === idx
                          ? 'border-[#FFE15A] bg-[#FFE15A]/15 text-[#FFE15A]'
                          : 'border-[#FFFFFF]/[0.12] text-[#8B90A0]'
                      }`}
                    >
                      {p.raw}
                    </button>
                  ))}
                </div>
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#FFE15A] hover:underline"
                >
                  <Send className="w-3 h-3" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>

              <form onSubmit={handleSubmit} className="flex items-center gap-2 pb-1">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type a question..."
                  className="flex-1 h-10 px-4 rounded-full bg-[#232326] border border-[#FFFFFF]/[0.14] text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  className="w-10 h-10 rounded-full bg-[#FFE15A] text-[#141414] flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circular 56px FAB (Royal Blue on dark sections, inverts to dark ink over yellow #enquire panel) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close assistant' : 'Open URBAN DESIGNERS assistant'}
        aria-expanded={isOpen}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_14px_38px_rgba(0,0,0,0.45)] transition-all duration-300 hover:scale-105 cursor-pointer ${
          isOverYellow
            ? 'bg-[#141414] text-[#FFE15A] border border-[#173FF5]/50'
            : 'bg-[#173FF5] text-[#FFFFFF] border border-[#FFE15A]/45'
        } ${mobileHiddenClass}`}
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageSquare className="w-5 h-5 fill-current" />
        )}
      </button>
    </div>
  );
}
