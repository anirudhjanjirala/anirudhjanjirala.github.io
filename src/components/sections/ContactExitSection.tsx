import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, Send } from 'lucide-react';
import { VOID_PROFILE } from '../../data/worksData';

export const ContactExitSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(VOID_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard denied cleanly ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${VOID_PROFILE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio Inquiry from ${name.trim()}`,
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
      setError('Network error sending message — please click Open Mail App below.');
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
        {/* Left: Strictly Bounded Display Text (zero overflow into form card!) */}
        <div className="lg:col-span-6 space-y-6 min-w-0">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14]">
            <span>07</span>
            <span className="h-px w-8 bg-[#e13c14]/50" />
            <span>CONTACT · DIRECT EMAIL</span>
          </div>

          <h2 className="font-display font-extrabold tracking-tight text-[#141413] leading-[0.98] text-[clamp(2.25rem,4.5vw,4.1rem)] break-words">
            LET&apos;S BUILD SOMETHING THAT{' '}
            <span className="font-organic-serif lowercase font-medium text-[#e13c14]">
              ships cleanly.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#57534e] leading-relaxed max-w-lg">
            Reach out directly for engineering roles, freelance full-stack or AI builds, or open-source collaborations — delivered straight to my Gmail.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href={`mailto:${VOID_PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 font-mono text-xs text-[#141413] hover:border-[#e13c14] hover:text-[#e13c14] transition-colors"
            >
              <Mail className="w-4 h-4" />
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

            <a
              href="https://agam-paper-trading.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2.5 font-mono text-xs text-[#44403c] hover:text-[#141413] hover:border-black/40 transition-colors"
            >
              <span>Agam Terminal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right: Clean White Direct Email Card */}
        <div className="lg:col-span-6 rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_12px_40px_rgba(20,20,19,0.06)]">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#78716c] mb-5">
            Direct Gmail Message
          </div>

          {sent ? (
            <div className="py-8 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#16a34a] font-semibold">
                <Check className="w-4 h-4" />
                <span>Delivered to Gmail</span>
              </div>
              <p className="text-sm text-[#44403c] leading-relaxed">
                Sent directly to {VOID_PROFILE.email}. Check for my reply soon.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="rounded-full bg-[#141413] px-5 py-2.5 font-mono text-xs font-medium text-white hover:bg-[#e13c14] transition-colors"
              >
                Send Another Email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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
                  placeholder="Tell me what we are building..."
                  className="w-full rounded-xl border border-black/15 bg-[#f9f8f5] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#a8a29e] focus:border-[#e13c14] focus:bg-white focus:outline-none resize-none"
                />
              </div>

              {error && <p className="font-mono text-xs text-[#e13c14]">{error}</p>}

              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141413] py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#e13c14] disabled:opacity-60 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sending ? 'Sending...' : 'Send Direct Email'}</span>
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 mt-14 border-t border-black/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716c]">
        <span>© {new Date().getFullYear()} ANIRUDH JANJIRALA</span>
        <span>HYDERABAD, INDIA · GITHUB PAGES</span>
      </div>
    </footer>
  );
};
