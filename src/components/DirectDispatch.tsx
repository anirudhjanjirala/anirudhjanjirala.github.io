import { useEffect, useState } from 'react';
import { Check, Copy, Github, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface DirectDispatchProps {
  selectedFocus?: string;
}

const FOCUS_OPTIONS = ['Flagship Websites', 'Applied AI & Agents', 'Full-Stack Applications'];

export function DirectDispatch({ selectedFocus = '' }: DirectDispatchProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState(selectedFocus || FOCUS_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedFocus) {
      setFocus(selectedFocus);
    }
  }, [selectedFocus]);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;

    setStatus('sending');
    setStatusMsg('');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim() || 'Portfolio Visitor',
          email: email.trim(),
          _replyto: email.trim(),
          _subject: `[${focus}] Direct Project Inquiry from ${name.trim() || email.trim()}`,
          _captcha: 'false',
          _template: 'table',
          focus,
          message: message.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string };

      if (res.ok && (data.success === true || data.success === 'true')) {
        setStatus('sent');
        setStatusMsg(`Delivered directly to ${PROFILE.email}.`);
        setMessage('');
      } else {
        setStatus('error');
        setStatusMsg(data.message || 'Relay needs activation or retry — use Open Mail App below.');
      }
    } catch {
      setStatus('error');
      setStatusMsg('Could not reach mail relay — click Open Mail App below.');
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${focus} — Project Inquiry`
  )}&body=${encodeURIComponent(
    `From: ${name || 'Visitor'} (${email || 'N/A'})\nFocus: ${focus}\n\n${message || 'Hi Anirudh, I would like to discuss a project.'}`
  )}`;

  return (
    <footer id="contact" className="py-20 sm:py-28 px-4 sm:px-8 bg-[#F4F2ED]">
      <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Editorial Invitation & Direct Links */}
        <div className="lg:col-span-5 space-y-6">
          <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#FF3B00]">
            03 // DIRECT EMAIL DISPATCH
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.02] text-[#111111]">
            Let&apos;s build something{' '}
            <span className="font-serif-display italic font-normal text-[#FF3B00]">remarkable.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-md">
            Send your project note directly from here to{' '}
            <span className="font-semibold text-[#111111]">{PROFILE.email}</span> — I reply personally with concrete
            next steps and an honest timeline.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={copyAddress}
              className="px-4 py-2.5 rounded-full bg-white border border-black/15 font-mono-label text-xs text-[#111111] inline-flex items-center gap-2 cursor-pointer hover:border-black transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : PROFILE.email}</span>
            </button>

            <a
              href={mailtoHref}
              className="px-4 py-2.5 rounded-full bg-white border border-black/15 font-mono-label text-xs text-[#111111] inline-flex items-center gap-2 hover:border-black transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF3B00]" />
              <span>Open Mail App</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bg-white border border-black/15 font-mono-label text-xs text-[#111111] inline-flex items-center gap-2 hover:border-black transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Right: Clean White Architectural Direct Email Form */}
        <form
          onSubmit={submitForm}
          className="lg:col-span-7 bg-white border border-black/10 rounded-3xl p-6 sm:p-10 space-y-6 shadow-sm"
        >
          <div>
            <div className="font-mono-label text-[11px] uppercase text-[#57534E] mb-2.5">PROJECT FOCUS</div>
            <div className="flex flex-wrap gap-2">
              {FOCUS_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFocus(opt)}
                  className="px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors"
                  style={
                    focus === opt
                      ? { backgroundColor: '#111111', borderColor: '#111111', color: '#F4F2ED' }
                      : { backgroundColor: '#F4F2ED', borderColor: 'transparent', color: '#57534E' }
                  }
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono-label text-[11px] uppercase text-[#57534E] mb-1.5">YOUR NAME</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F2ED] border border-black/10 text-sm outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block font-mono-label text-[11px] uppercase text-[#57534E] mb-1.5">YOUR EMAIL</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F2ED] border border-black/10 text-sm outline-none focus:border-[#111111]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono-label text-[11px] uppercase text-[#57534E] mb-1.5">
              PROJECT DETAILS
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me what you're building, target launch timeline, or any questions..."
              className="w-full p-4 rounded-xl bg-[#F4F2ED] border border-black/10 text-sm outline-none resize-none focus:border-[#111111]"
            />
          </div>

          {statusMsg && (
            <div
              className={`px-4 py-3 rounded-xl text-xs font-semibold ${
                status === 'sent' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {statusMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-4 px-6 rounded-full bg-[#111111] text-[#F4F2ED] text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-[#FF3B00] transition-colors cursor-pointer disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            <span>
              {status === 'sending'
                ? 'Sending Direct Email...'
                : status === 'sent'
                  ? 'Message Sent — Send Another'
                  : 'Send Direct Email'}
            </span>
          </button>
        </form>
      </div>

      <div className="max-w-[1260px] mx-auto mt-14 pt-8 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 font-mono-label text-xs text-[#57534E]">
        <span>
          {PROFILE.name} · {PROFILE.location}
        </span>
        <span>github.com/{PROFILE.handle}</span>
      </div>
    </footer>
  );
}
