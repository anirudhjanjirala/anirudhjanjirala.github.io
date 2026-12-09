import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const INQUIRY_TOPICS = [
  'Freelance AI / LLM',
  'Full-Stack Web App',
  'ML Pipeline',
  'Engineering Role',
] as const;

export const ContactExitSection: React.FC = () => {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const gmailComposeUrl = useMemo(() => {
    const subject = `[${topic}] Inquiry${name.trim() ? ` from ${name.trim()}` : ''}`;
    const bodyLines = [
      `Hi Anirudh,`,
      '',
      message.trim() || `I would like to connect regarding: ${topic}.`,
      '',
      name.trim() ? `From: ${name.trim()}${email.trim() ? ` (${email.trim()})` : ''}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(VOID_PROFILE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
  }, [topic, name, email, message]);

  const mailtoUrl = useMemo(() => {
    const subject = `[${topic}] Inquiry${name.trim() ? ` from ${name.trim()}` : ''}`;
    const body = message.trim() || `Hi Anirudh,\n\nI would like to reach out regarding ${topic}.`;
    return `mailto:${VOID_PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [topic, name, message]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(VOID_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard declined
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and message — or click Open in Gmail.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${VOID_PROFILE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          topic,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `[${topic}] Portfolio Inquiry from ${name.trim()}`,
          _captcha: 'false',
          _template: 'table',
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      const data = (await res.json().catch(() => null)) as { success?: boolean | string; message?: string } | null;
      if (data && (data.success === false || data.success === 'false')) {
        throw new Error(data.message || 'Activation required');
      }
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.toLowerCase().includes('activat')) {
        setError('Check anirudhjanjirala@gmail.com (including Spam) for FormSubmit activation link — or click "Open in Gmail" right now.');
      } else {
        setError('Direct delivery hit a block — click "Open in Gmail" below for instant compose.');
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <footer
      id="exit"
      data-section-index="6"
      data-slide-scroll="true"
      className="relative w-full h-full bg-[#DFFF00] text-[#080908] pt-16 sm:pt-16 pb-16 symbiote-grid-acid overflow-y-auto overflow-x-hidden no-scrollbar flex flex-col justify-between"
    >
      {/* Full-Width Cinema Ticker Ribbon */}
      <div className="w-full bg-[#080908] text-[#DFFF00] border-y-2 border-[#080908] py-1.5 sm:py-2 overflow-hidden shrink-0 select-none">
        <div className="flex w-max whitespace-nowrap animate-cinema-marquee font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">
          <span className="pr-10">
            OPEN FOR FREELANCE PROJECTS · AI SYSTEMS &amp; ENGINEERING ROLES · LET&apos;S BUILD SOMETHING THAT COMES ALIVE ·
          </span>
          <span className="pr-10">
            OPEN FOR FREELANCE PROJECTS · AI SYSTEMS &amp; ENGINEERING ROLES · LET&apos;S BUILD SOMETHING THAT COMES ALIVE ·
          </span>
        </div>
      </div>

      <div className="px-4 sm:px-8 md:px-10 md:pr-14 my-auto py-2">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
          {/* Left: Closing Statement & Single Non-Duplicated Contact Links */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="md:col-span-6 space-y-2.5 sm:space-y-3.5 min-w-0"
          >
            <div className="inline-block bg-[#080908] text-[#DFFF00] px-3 py-0.5 -rotate-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]">
              07 // EXIT · CONTACT
            </div>

            <h2 className="font-comic-display uppercase tracking-wider text-[#080908] leading-[0.92] text-[clamp(1.9rem,4.6vw,4.3rem)] drop-shadow-[3px_3px_0_#FFF8E8] break-words">
              LET&apos;S BUILD SOMETHING THAT{' '}
              <span className="inline-block bg-[#080908] text-[#DFFF00] px-2 -rotate-1">
                COMES ALIVE.
              </span>
            </h2>

            <p className="text-[11px] sm:text-xs md:text-sm text-[#080908]/85 font-medium leading-relaxed max-w-lg">
              Open for freelance AI systems, interactive full-stack web builds, and software engineering roles. Transmit directly using the composer or reach me via GitHub, LinkedIn &amp; Email.
            </p>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-0.5">
              <a
                href={mailtoUrl}
                data-magnetic
                data-cursor-label="MAIL"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#080908] text-[#DFFF00] border-2 border-[#080908] px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold hover:bg-transparent hover:text-[#080908] transition-colors"
              >
                <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span className="truncate max-w-[180px] sm:max-w-none">{VOID_PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                data-magnetic
                data-cursor-label="COPY"
                className="inline-flex items-center gap-1 rounded-full bg-transparent text-[#080908] border-2 border-[#080908] px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold hover:bg-[#080908] hover:text-[#DFFF00] transition-colors"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>

              <a
                href={VOID_PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-magnetic
                data-cursor-label="GITHUB"
                className="inline-flex items-center gap-1 rounded-full bg-transparent text-[#080908] border-2 border-[#080908] px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold hover:bg-[#080908] hover:text-[#DFFF00] transition-colors"
              >
                <Github className="w-3 h-3" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href={VOID_PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                data-magnetic
                data-cursor-label="LINKEDIN"
                className="inline-flex items-center gap-1 rounded-full bg-transparent text-[#080908] border-2 border-[#080908] px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold hover:bg-[#080908] hover:text-[#DFFF00] transition-colors"
              >
                <Linkedin className="w-3 h-3" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </motion.div>

          {/* Right: Clean Obsidian Comic Panel Email Composer */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.2 }}
            className="md:col-span-6 rounded-2xl sm:rounded-3xl border-[3px] border-[#080908] shadow-[5px_5px_0_#080908] bg-[#080908] text-[#FFF8E8] p-3.5 sm:p-5 lg:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 sm:mb-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#DFFF00]">
                DIRECT SIGNAL // GMAIL COMPOSER
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#FFF8E8]/60">
                OPEN FOR FREELANCE
              </span>
            </div>

            {sent ? (
              <div className="py-5 space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#DFFF00] font-bold">
                  <Check className="w-4 h-4" />
                  <span>Delivered to {VOID_PROFILE.email}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#FFF8E8]/80 leading-relaxed">
                  Your transmission has been sent directly to Gmail. Need an immediate thread? Open pre-filled Gmail compose below.
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="rounded-full bg-[#DFFF00] px-4 py-2 font-mono text-[11px] font-bold uppercase text-[#080908] hover:bg-[#FFF8E8] transition-colors"
                  >
                    Send Another Email
                  </button>
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFFF00] px-4 py-2 font-mono text-[11px] font-bold text-[#DFFF00] hover:bg-[#DFFF00] hover:text-[#080908] transition-colors"
                  >
                    <span>Open in Gmail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {INQUIRY_TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border transition-colors ${
                        topic === item
                          ? 'bg-[#DFFF00] text-[#080908] border-[#DFFF00]'
                          : 'bg-[#141612] text-[#FFF8E8]/80 border-white/15 hover:border-[#DFFF00]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label htmlFor="void-name" className="block font-mono text-[9px] uppercase tracking-wider text-[#FFF8E8]/65 mb-1">
                      Name
                    </label>
                    <input
                      id="void-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/20 bg-[#141612] px-3 py-1.5 text-xs sm:text-sm text-[#FFF8E8] placeholder:text-[#FFF8E8]/35 focus:border-[#DFFF00] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="void-email" className="block font-mono text-[9px] uppercase tracking-wider text-[#FFF8E8]/65 mb-1">
                      Email
                    </label>
                    <input
                      id="void-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full rounded-xl border border-white/20 bg-[#141612] px-3 py-1.5 text-xs sm:text-sm text-[#FFF8E8] placeholder:text-[#FFF8E8]/35 focus:border-[#DFFF00] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="void-message" className="block font-mono text-[9px] uppercase tracking-wider text-[#FFF8E8]/65 mb-1">
                    Message
                  </label>
                  <textarea
                    id="void-message"
                    required
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me what intelligent system or product we are building..."
                    className="w-full rounded-xl border border-white/20 bg-[#141612] px-3 py-1.5 text-xs sm:text-sm text-[#FFF8E8] placeholder:text-[#FFF8E8]/35 focus:border-[#DFFF00] focus:outline-none resize-none"
                  />
                </div>

                {error && <p className="font-mono text-[10px] text-[#DFFF00]">{error}</p>}

                <div className="flex flex-col sm:flex-row gap-2 pt-0.5">
                  <button
                    type="submit"
                    disabled={sending}
                    data-magnetic
                    data-cursor-label="SEND"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#DFFF00] py-2 px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#080908] hover:bg-[#FFF8E8] disabled:opacity-60 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{sending ? 'Transmitting...' : 'Send Direct Email'}</span>
                  </button>

                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-magnetic
                    data-cursor-label="GMAIL"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DFFF00]/50 bg-[#141612] py-2 px-4 font-mono text-[11px] font-bold text-[#DFFF00] hover:bg-[#DFFF00] hover:text-[#080908] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open in Gmail</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <div className="px-4 sm:px-8 md:px-10 md:pr-14 shrink-0">
        <div className="max-w-6xl mx-auto pt-1.5 border-t border-[#080908]/20 hidden md:flex items-center justify-between gap-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#080908]/75">
          <span>© {new Date().getFullYear()} ANIRUDH JANJIRALA</span>
          <span>HYDERABAD, INDIA · GITHUB PAGES</span>
        </div>
      </div>
    </footer>
  );
};
