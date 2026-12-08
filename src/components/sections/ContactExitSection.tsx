import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Mail, Send, Sparkles } from 'lucide-react';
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
      // Clipboard permission declined — ignored cleanly
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message — or click Open in Gmail below.');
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
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Direct delivery hit a network block — click "Open in Gmail" right below for instant pre-filled compose.');
    } finally {
      setSending(false);
    }
  };

  return (
    <footer
      id="exit"
      data-section-index="6"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 pt-20 pb-12 border-t border-black/10 bg-[#efede6]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Strictly Bounded Display Text + Instant Direct Email Controls */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6 space-y-6 min-w-0"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="text-[#e13c14] font-semibold">07</span>
            <span className="h-px w-8 bg-[#e13c14]/50" />
            <span className="text-[#e13c14]">CONTACT · DIRECT GMAIL</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16a34a]/10 border border-[#16a34a]/25 px-3 py-1 text-[10px] font-semibold text-[#15803d]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
              Open for Freelance
            </span>
          </div>

          <h2 className="font-display font-extrabold tracking-tight text-[#141413] leading-[0.98] text-[clamp(2.25rem,4.5vw,4.1rem)] break-words">
            LET&apos;S BUILD SOMETHING THAT{' '}
            <span className="font-organic-serif lowercase font-medium text-[#e13c14]">
              ships cleanly.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#57534e] leading-relaxed max-w-lg">
            Open for freelance AI agents, custom Next.js / FastAPI web builds, and full-time engineering roles — message me right here or compose directly in Gmail.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#e13c14] px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-[#c5320f] transition-colors shadow-xs"
            >
              <Mail className="w-4 h-4" />
              <span>Open in Gmail</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 font-mono text-xs text-[#141413] hover:border-[#e13c14] hover:text-[#e13c14] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{VOID_PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2.5 font-mono text-xs text-[#44403c] hover:text-[#141413] hover:border-black/40 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16a34a]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Email'}</span>
            </button>

            <a
              href={VOID_PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2.5 font-mono text-xs text-[#44403c] hover:text-[#141413] hover:border-black/40 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Right: Clean White Direct Email Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="lg:col-span-6 rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_14px_44px_rgba(20,20,19,0.06)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#78716c]">
              <Sparkles className="w-3.5 h-3.5 text-[#e13c14]" />
              <span>Direct Gmail Composer</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#15803d]">
              Replies to your inbox
            </span>
          </div>

          {sent ? (
            <div className="py-8 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#16a34a] font-semibold">
                <Check className="w-4 h-4" />
                <span>Delivered to {VOID_PROFILE.email}</span>
              </div>
              <p className="text-sm text-[#44403c] leading-relaxed">
                Sent straight to my Gmail inbox. Need an urgent reply? You can also open a pre-filled thread directly in Gmail.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="rounded-full bg-[#141413] px-5 py-2.5 font-mono text-xs font-medium text-white hover:bg-[#e13c14] transition-colors"
                >
                  Send Another Email
                </button>
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#f5f3ee] px-4 py-2.5 font-mono text-xs text-[#141413] hover:border-[#e13c14] transition-colors"
                >
                  <span>Open in Gmail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Quick 1-Click Project / Inquiry Selector */}
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#57534e] mb-2">
                  Project / Inquiry Type
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {INQUIRY_TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`px-3 py-1 rounded-full font-mono text-[11px] border transition-colors ${
                        topic === item
                          ? 'bg-[#141413] text-white border-[#141413]'
                          : 'bg-[#f5f3ee] text-[#44403c] border-black/10 hover:border-black/35'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="void-name" className="block font-mono text-[11px] uppercase tracking-wider text-[#57534e] mb-1.5">
                    Name
                  </label>
                  <input
                    id="void-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-black/15 bg-[#f9f8f5] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#a8a29e] focus:border-[#e13c14] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="void-email" className="block font-mono text-[11px] uppercase tracking-wider text-[#57534e] mb-1.5">
                    Email
                  </label>
                  <input
                    id="void-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-black/15 bg-[#f9f8f5] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#a8a29e] focus:border-[#e13c14] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="void-message" className="block font-mono text-[11px] uppercase tracking-wider text-[#57534e] mb-1.5">
                  Message
                </label>
                <textarea
                  id="void-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your freelance AI/web project scope, timeline, or engineering role..."
                  className="w-full rounded-xl border border-black/15 bg-[#f9f8f5] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#a8a29e] focus:border-[#e13c14] focus:bg-white focus:outline-none resize-none"
                />
              </div>

              {error && <p className="font-mono text-xs text-[#e13c14]">{error}</p>}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={sending}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#141413] py-3 px-5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#e13c14] disabled:opacity-60 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{sending ? 'Sending Direct...' : 'Send Direct Email'}</span>
                </button>

                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/15 bg-[#f5f3ee] py-3 px-4 font-mono text-xs font-semibold text-[#141413] hover:border-[#e13c14] hover:text-[#e13c14] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open in Gmail</span>
                </a>
              </div>
            </form>
          )}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 mt-14 border-t border-black/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716c]">
        <span>© {new Date().getFullYear()} ANIRUDH JANJIRALA</span>
        <span>OPEN FOR FREELANCE · HYDERABAD, INDIA · GITHUB PAGES</span>
      </div>
    </footer>
  );
};
