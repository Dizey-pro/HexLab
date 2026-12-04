import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import {PROFILE} from '../data/portfolio';
import {BrandMark} from './BrandMark';

export function ContactFooter() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedChannel, setSubmittedChannel] = useState<'email' | 'whatsapp' | null>(null);
  const [studioImgFailed, setStudioImgFailed] = useState(false);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedChannel('email');
  };

  const handleWhatsAppCompose = () => {
    const text = message.trim()
      ? `Hi Chicco, I'm ${senderName.trim() || 'reaching out from your portfolio'}. ${message.trim()}`
      : "Hi Chicco, I'd like to discuss a web project with you.";
    const url = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmittedChannel('whatsapp');
  };

  return (
    <footer id="contact" className="bg-[#050505] pt-16 pb-10 lg:pt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">
          {/* Left: Heading + Contact Form */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl leading-[0.95] font-bold tracking-tight text-[#F4F1EC] uppercase sm:text-5xl">
              Let&apos;s Work
              <br />
              Together
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              Currently open for freelance web design, front-end builds, and product collaborations. Reach out directly via email, WhatsApp, or phone.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      setSubmittedChannel(null);
                    }}
                    placeholder="Your name"
                    className="w-full border border-white/15 bg-[#0C0C0E] px-3.5 py-2.5 text-sm text-[#F4F1EC] placeholder:text-zinc-500 focus:border-[#D11D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      setSubmittedChannel(null);
                    }}
                    placeholder="Your email"
                    className="w-full border border-white/15 bg-[#0C0C0E] px-3.5 py-2.5 text-sm text-[#F4F1EC] placeholder:text-zinc-500 focus:border-[#D11D24] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmittedChannel(null);
                  }}
                  placeholder="Tell me about your project, timeline, and goals..."
                  className="w-full resize-none border border-white/15 bg-[#0C0C0E] px-3.5 py-2.5 text-sm text-[#F4F1EC] placeholder:text-zinc-500 focus:border-[#D11D24] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 whitespace-nowrap bg-[#D11D24] px-5 py-2.5 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-[#b5171d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Compose Email</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppCompose}
                  className="inline-flex items-center gap-2 whitespace-nowrap border border-white/20 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F4F1EC] uppercase transition-colors hover:border-white/50 hover:bg-white/5"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D11D24]" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </button>
              </div>
              {submittedChannel === 'email' && (
                <p className="text-xs text-zinc-300">
                  Mail draft opened for {PROFILE.email}
                </p>
              )}
              {submittedChannel === 'whatsapp' && (
                <p className="text-xs text-zinc-300">
                  WhatsApp chat opened for {PROFILE.whatsapp}
                </p>
              )}
            </form>
          </div>

          {/* Middle: Direct Contact Channels (No GitHub Repo) */}
          <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-4">
            {/* Email */}
            <div className="flex items-center justify-between gap-3 py-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-w-0 items-center gap-3.5 transition-colors hover:text-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D11D24]/60 bg-[#140708]">
                  <Mail className="h-4 w-4 text-[#F4F1EC]" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-500">Email</span>
                  <span className="block truncate text-sm font-medium text-[#F4F1EC]">
                    {PROFILE.email}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1 px-2 py-1 text-xs text-zinc-400 transition-colors hover:text-white"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D11D24]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* WhatsApp */}
            <div className="flex items-center justify-between gap-3 py-4">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-3.5 transition-colors hover:text-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D11D24]/60 bg-[#140708]">
                  <MessageCircle className="h-4 w-4 text-[#F4F1EC]" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-500">WhatsApp</span>
                  <span className="block truncate text-sm font-medium text-[#F4F1EC] tabular-nums">
                    {PROFILE.whatsapp}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('whatsapp', PROFILE.whatsapp)}
                aria-label="Copy WhatsApp number"
                className="inline-flex shrink-0 items-center gap-1 px-2 py-1 text-xs text-zinc-400 transition-colors hover:text-white"
              >
                {copiedKey === 'whatsapp' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D11D24]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-between gap-3 py-4">
              <a
                href={PROFILE.phoneUrl}
                className="flex min-w-0 items-center gap-3.5 transition-colors hover:text-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D11D24]/60 bg-[#140708]">
                  <Phone className="h-4 w-4 text-[#F4F1EC]" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-500">Phone</span>
                  <span className="block truncate text-sm font-medium text-[#F4F1EC] tabular-nums">
                    {PROFILE.phone}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                aria-label="Copy phone number"
                className="inline-flex shrink-0 items-center gap-1 px-2 py-1 text-xs text-zinc-400 transition-colors hover:text-white"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D11D24]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3.5 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D11D24]/60 bg-[#140708]">
                <MapPin className="h-4 w-4 text-[#F4F1EC]" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-xs text-zinc-500">Location</span>
                <span className="block text-sm font-medium text-[#F4F1EC]">
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Studio Laptop Showcase */}
          <div className="lg:col-span-3">
            <div className="relative overflow-hidden border border-white/10 bg-[#0C0C0E]">
              {!studioImgFailed ? (
                <img
                  src={PROFILE.studioPreviewUrl}
                  alt={PROFILE.studioPreviewAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setStudioImgFailed(true)}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#121215]">
                  <BrandMark size={48} accent />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent"
              />
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs text-zinc-400">
                <span>HexLab Studio</span>
                <BrandMark size={18} accent />
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Footer */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <BrandMark size={18} accent />
            <span>
              &copy; 2026 {PROFILE.brandName} · Chicco Mapika. All rights reserved.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#top" className="transition-colors hover:text-zinc-300">
              Back to Top
            </a>
            <a href="#projects" className="transition-colors hover:text-zinc-300">
              Projects
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-300"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-zinc-300"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
