import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND, ServiceCategory } from '../data/studioData';
import {
  EASE_ARCHITECTURAL,
  NeoPillButton,
  NeoSplitLine,
  NeoSpotlightCard,
} from '../components/ScrollPrimitives';

interface ContactPageProps {
  initialService?: ServiceCategory;
}

const SERVICE_OPTIONS: ServiceCategory[] = [
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'Interface Design',
];

interface SubmissionReceipt {
  referenceId: string;
  deliveryMode: 'smtp' | 'relay' | 'recorded';
  name: string;
  email: string;
  service: string;
  message: string;
}

export default function ContactPage({ initialService }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState<ServiceCategory>(initialService || 'Web Development');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard permissions denied
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (
      !trimmedEmail ||
      trimmedEmail.length > 160 ||
      trimmedEmail.includes('..') ||
      /[<>()[\]\\,;:\s"]/.test(trimmedEmail) ||
      !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(
        trimmedEmail
      )
    ) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMsg('Please describe your project scope in at least 10 characters.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: phone.trim(),
          company: company.trim(),
          service,
          message: trimmedMessage,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || 'Unable to submit your inquiry right now. Please try again.');
        setSubmitting(false);
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        deliveryMode: data.deliveryMode,
        name: trimmedName,
        email: trimmedEmail,
        service,
        message: trimmedMessage,
      });
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
    } catch {
      setErrorMsg('Network interruption while sending your message. You can also reach us directly via WhatsApp or Email.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappFallbackUrl = receipt
    ? `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
        `Hello URBAN DESIGNERS (Ref: ${receipt.referenceId}), I am ${receipt.name} inquiring about ${receipt.service}: ${receipt.message}`
      )}`
    : `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
        'Hello URBAN DESIGNERS, I would like to discuss a new project.'
      )}`;

  return (
    <div className="bg-[#141414] text-[#FFFFFF] pt-[calc(var(--nav-h)+36px)] pb-24">
      <div className="neo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <p className="neo-eyebrow text-[#FFE15A]">Contact Us · 24-Hour Reply</p>
              <h1
                className="font-display font-bold tracking-[-0.045em] leading-[0.98]"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.4rem)', fontStretch: '110%' }}
              >
                <NeoSplitLine inView={false}>Tell us about your</NeoSplitLine>
                <NeoSplitLine inView={false} delay={0.08}>
                  <span className="text-[#FFE15A]">next project.</span>
                </NeoSplitLine>
              </h1>
              <p className="text-sm sm:text-base text-[#B8BCC8] leading-relaxed">
                Share what you want to build, your timeline, or any questions you have. Every message goes straight to{' '}
                <span className="text-[#FFFFFF] font-medium">{BRAND.email}</span>.
              </p>
            </div>

            <NeoSpotlightCard className="p-6 sm:p-7 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8B90A0]">
                  Email Us
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-display font-semibold text-sm sm:text-base text-[#FFE15A] break-all">
                    <Mail className="w-4 h-4 shrink-0 text-[#173FF5]" aria-hidden="true" />
                    {BRAND.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3.5 py-1.5 rounded-full border border-[#173FF5]/55 bg-[#232326] text-xs font-mono text-[#FFFFFF] hover:bg-[#173FF5] transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    aria-label="Copy studio email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#FFE15A]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-[#FFFFFF]/[0.1] space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8B90A0]">
                  Call Us Directly
                </p>
                <div className="space-y-2.5">
                  {BRAND.phones.map((item) => (
                    <a
                      key={item.raw}
                      href={`tel:+91${item.raw}`}
                      className="flex items-center gap-2.5 font-display font-semibold text-base text-[#FFFFFF] hover:text-[#FFE15A] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#FFE15A] shrink-0" aria-hidden="true" />
                      <span>{item.display}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#FFFFFF]/[0.1] space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8B90A0]">
                  Quick WhatsApp Support
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BRAND.phones.map((item) => (
                    <a
                      key={item.wa}
                      href={`https://wa.me/${item.wa}?text=${encodeURIComponent(
                        'Hello URBAN DESIGNERS, I would like to discuss a project.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#FFE15A] hover:shadow-[0_0_0_5px_rgba(255,225,90,0.2)] text-[#141414] font-display font-semibold text-xs transition-all whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#173FF5]" aria-hidden="true" />
                      WhatsApp {item.raw}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#FFFFFF]/[0.1] space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8B90A0]">
                  Social
                </p>
                <a
                  href={BRAND.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-display font-semibold text-sm text-[#FFFFFF] hover:text-[#FFE15A] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#FFE15A] shrink-0" aria-hidden="true" />
                  <span>Instagram · {BRAND.instagram.handle}</span>
                </a>
              </div>
            </NeoSpotlightCard>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-[#1b1b1c] rounded-[28px] border border-[#FFFFFF]/[0.14] p-6 sm:p-9">
            {receipt ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
                className="space-y-6 py-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#173FF5]/20 text-[#FFE15A] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs font-bold text-[#FFE15A] tabular-nums">
                    Reference ID: {receipt.referenceId}
                  </p>
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
                    Thank you, {receipt.name}. Your brief is in.
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8BCC8] leading-relaxed">
                    {receipt.deliveryMode === 'smtp' || receipt.deliveryMode === 'relay'
                      ? `Your ${receipt.service} inquiry has been dispatched to ${BRAND.email}. We will respond shortly.`
                      : `Your ${receipt.service} inquiry has been logged for ${BRAND.email}. For immediate live assistance, connect with our WhatsApp support line below.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <NeoPillButton
                    label="WhatsApp support"
                    variant="primary"
                    href={whatsappFallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-4 py-3 text-sm font-mono text-[#B8BCC8] hover:text-[#FFE15A] cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
                    Send Us a Project Inquiry
                  </h2>
                  <p className="text-sm text-[#B8BCC8]">
                    Your message goes directly to {BRAND.email}.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl border border-red-400/40 bg-red-500/15 text-red-200 text-sm font-mono"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Service Picker */}
                <div className="space-y-2.5">
                  <label className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8BCC8]">
                    What Do You Need Help With?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((option) => {
                      const active = service === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setService(option)}
                          className={`relative px-4 py-2 rounded-full text-xs font-display font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'text-[#FFFFFF] border-[#173FF5]'
                              : 'bg-[#232326] text-[#B8BCC8] border-[#FFFFFF]/[0.14] hover:border-[#173FF5] hover:text-[#FFFFFF]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="contact-service-active"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-full bg-[#173FF5]"
                            />
                          )}
                          <span className="relative z-10">{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8BCC8]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full h-12 rounded-xl border border-[#FFFFFF]/[0.14] bg-[#141414] px-4 text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8BCC8]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full h-12 rounded-xl border border-[#FFFFFF]/[0.14] bg-[#141414] px-4 text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8BCC8]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full h-12 rounded-xl border border-[#FFFFFF]/[0.14] bg-[#141414] px-4 text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none tabular-nums transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-company"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8BCC8]"
                    >
                      Business or Brand Name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company name"
                      className="w-full h-12 rounded-xl border border-[#FFFFFF]/[0.14] bg-[#141414] px-4 text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Project Brief */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8BCC8]"
                  >
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share what kind of website or app you need, your goals, and when you would like to launch..."
                    className="w-full rounded-xl border border-[#FFFFFF]/[0.14] bg-[#141414] p-4 text-sm text-[#FFFFFF] placeholder:text-[#8B90A0] focus:border-[#173FF5] focus:ring-4 focus:ring-[#173FF5]/25 focus:outline-none resize-y transition-all"
                  />
                </div>

                <NeoPillButton
                  type="submit"
                  label={submitting ? 'Sending message...' : 'Send inquiry'}
                  variant="primary"
                  disabled={submitting}
                />
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
