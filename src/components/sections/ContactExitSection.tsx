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
          _subject: `LIVING VOID Inquiry from ${name.trim()}`,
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
      className="relative z-10 min-h-screen w-full px-6 md:px-14 pt-24 pb-12 flex flex-col justify-between"
    >
      <div className="max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        {/* Closing Statement */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#8b5cf6]">
            <span>07</span>
            <span className="h-px w-10 bg-[#8b5cf6]/50" />
            <span>THE EXIT · SIGNAL CONVERGENCE</span>
          </div>

          <h2 className="font-display-stretch text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase text-[#eae6df]">
            LET&apos;S BUILD SOMETHING THAT{' '}
            <span className="font-organic-serif lowercase font-medium text-[#c8ff00]">
              breathes.
            </span>
          </h2>

          {/* Verified Links Only — Zero placeholder/fake URLs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${VOID_PROFILE.email}`}
              data-cursor="transmit"
              className="inline-flex items-center gap-2 rounded-full border border-[#eae6df]/25 bg-[#0b0c10] px-4 py-2.5 font-mono text-xs text-[#eae6df] hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{VOID_PROFILE.email}</span>
            </a>

            <button
              type="button"
              data-cursor="magnetic"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-[#eae6df]/20 px-4 py-2.5 font-mono text-xs text-[#9e9a92] hover:text-[#eae6df] hover:border-[#eae6df]/50 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#c8ff00]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'COPIED' : 'COPY EMAIL'}</span>
            </button>

            <a
              href={VOID_PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="explore"
              className="inline-flex items-center gap-2 rounded-full border border-[#eae6df]/20 px-4 py-2.5 font-mono text-xs text-[#9e9a92] hover:text-[#eae6df] hover:border-[#8b5cf6] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://agam-paper-trading.vercel.app"
              target="_blank"
              rel="noreferrer"
              data-cursor="explore"
              className="inline-flex items-center gap-2 rounded-full border border-[#eae6df]/20 px-4 py-2.5 font-mono text-xs text-[#9e9a92] hover:text-[#eae6df] hover:border-[#8b5cf6] transition-colors"
            >
              <span>AGAM TERMINAL</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Direct Transmission Form -> anirudhjanjirala@gmail.com */}
        <div className="lg:col-span-5 rounded-[1.75rem] border border-[#eae6df]/15 bg-[#0b0c10]/90 p-6 sm:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e9a92] mb-5">
            DIRECT GMAIL TRANSMISSION
          </div>

          {sent ? (
            <div className="py-8 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#c8ff00]">
                <Check className="w-4 h-4" />
                <span>SIGNAL RECEIVED</span>
              </div>
              <p className="text-sm text-[#eae6df]/85 leading-relaxed">
                Delivered directly to {VOID_PROFILE.email}. I will respond from my inbox soon.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="rounded-full bg-[#eae6df] px-5 py-2 font-mono text-xs font-medium text-[#050507]"
              >
                Send Another Signal
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="void-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="void-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border-b border-[#eae6df]/20 bg-transparent py-2.5 text-sm text-[#eae6df] placeholder:text-[#9e9a92]/60 focus:border-[#8b5cf6] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="void-email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="void-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full border-b border-[#eae6df]/20 bg-transparent py-2.5 text-sm text-[#eae6df] placeholder:text-[#9e9a92]/60 focus:border-[#8b5cf6] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="void-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="void-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what we are building..."
                  className="w-full border-b border-[#eae6df]/20 bg-transparent py-2.5 text-sm text-[#eae6df] placeholder:text-[#9e9a92]/60 focus:border-[#8b5cf6] focus:outline-none resize-none"
                />
              </div>

              {error && <p className="font-mono text-xs text-amber-300">{error}</p>}

              <button
                type="submit"
                data-cursor="transmit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#eae6df] py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#050507] hover:bg-[#c8ff00] disabled:opacity-60 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sending ? 'TRANSMITTING...' : 'SEND DIRECT EMAIL'}</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Architectural Footer Strip */}
      <div className="max-w-7xl mx-auto w-full pt-8 mt-14 border-t border-[#eae6df]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e9a92]">
        <span>© {new Date().getFullYear()} ANIRUDH JANJIRALA · LIVING VOID</span>
        <span>HYDERABAD · ENGINEERED IN CODE &amp; MOTION</span>
      </div>
    </footer>
  );
};
