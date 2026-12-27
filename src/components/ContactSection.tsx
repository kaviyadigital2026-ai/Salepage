import { useEffect, useState, type FormEvent } from 'react';
import QRCode from 'qrcode';
import {
  MessageCircle,
  Instagram,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  ArrowRight,
  Smartphone,
  ArrowLeft,
} from 'lucide-react';
import { getUpiPaymentUri, getWhatsAppUrl, SITE_CONFIG } from '../data/courseData';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPayment, setCopiedPayment] = useState<'phone' | 'upi' | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [qrError, setQrError] = useState('');

  const upiUri = getUpiPaymentUri();

  useEffect(() => {
    if (!submitted) return;
    let active = true;
    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0F172A',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) {
          setQrDataUrl(url);
          setQrError('');
        }
      })
      .catch(() => {
        if (active) {
          setQrError('Could not generate QR code. Please use the UPI number or ID below.');
        }
      });
    return () => {
      active = false;
    };
  }, [submitted, upiUri]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleCopyPayment = async (value: string, field: 'phone' | 'upi') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedPayment(field);
      window.setTimeout(() => setCopiedPayment(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp or phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const inquiryWhatsAppUrl = getWhatsAppUrl(
    `Hi! My name is ${name || 'a learner'} (${phone || 'phone not provided'}). I have completed the ${SITE_CONFIG.currency}${SITE_CONFIG.offerPrice} payment via QR (${SITE_CONFIG.upiPhone}) for ${SITE_CONFIG.courseFullTitle}.${
      message ? ` Note: ${message}` : ''
    }`,
  );

  return (
    <section
      id="contact"
      className="border-b border-slate-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Contact Channels */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#047857]">Contact &amp; Support</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-slate-900">
              Get in <span className="text-[#1E40AF]">Touch</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-[1.68] text-slate-600">
              Have questions about the syllabus, Tamil recorded lessons, or enrollment steps?
              Reach our team directly via WhatsApp, Instagram, or email.
            </p>

            <div className="mt-8 space-y-4">
              {/* WhatsApp */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-sm border border-emerald-200 bg-emerald-50/50 p-5 transition-colors hover:border-emerald-400 hover:bg-emerald-50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-emerald-200 bg-white text-[#047857]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#065F46]">
                      WhatsApp Direct Support
                    </p>
                    <p className="font-mono text-xs tabular-nums text-slate-600">
                      {SITE_CONFIG.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-[#047857] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Instagram */}
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-sm border border-rose-200/80 bg-rose-50/40 p-5 transition-colors hover:border-rose-300 hover:bg-rose-50/80"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-rose-200 bg-white text-[#BE123C]">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#9F1239]">
                      Instagram
                    </p>
                    <p className="text-xs text-slate-600">{SITE_CONFIG.instagramHandle}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-[#BE123C] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Email */}
              <div className="flex items-center justify-between gap-4 rounded-sm border border-slate-200 bg-slate-50 p-5">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex min-w-0 items-center gap-4 group"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-blue-200 bg-white text-[#1E40AF]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold text-[#1E3A8A] transition-colors group-hover:text-[#1D4ED8]">
                      Email Address
                    </p>
                    <p className="truncate text-xs text-slate-600">{SITE_CONFIG.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                      <span className="text-[#047857]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Quick Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-sm border border-slate-200 bg-[#FAFAFC] p-6 sm:p-8 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.18)]">
              <h3 className="font-display text-xl font-bold text-slate-900">
                {submitted ? 'Scan & Pay via UPI QR' : 'Buy Course & Request Callback'}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                {submitted
                  ? `Fixed course price ${SITE_CONFIG.currency}${SITE_CONFIG.offerPrice} · Pay directly to ${SITE_CONFIG.upiPhone}.`
                  : 'Enter your details below and click Buy Now to generate your direct ₹499 UPI QR code.'}
              </p>

              {submitted ? (
                <div className="feedback-card-enter mt-6 space-y-4">
                  <div className="flex flex-col items-center rounded-sm border border-slate-200 bg-white p-5 text-center">
                    <p className="text-xs font-semibold tracking-wide text-[#047857]">
                      Fixed Amount: {SITE_CONFIG.currency}
                      {SITE_CONFIG.offerPrice} (INR)
                    </p>

                    <div className="mt-3 flex h-[220px] w-[220px] items-center justify-center rounded-sm border border-slate-200 bg-white p-2 shadow-sm">
                      {qrError ? (
                        <p className="px-3 text-xs text-[#BE123C]">{qrError}</p>
                      ) : qrDataUrl ? (
                        <img
                          src={qrDataUrl}
                          alt={`Direct UPI QR code for ${SITE_CONFIG.upiPhone} with fixed amount ${SITE_CONFIG.currency}${SITE_CONFIG.offerPrice}`}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <div className="text-xs font-medium text-slate-400">
                          Generating QR code...
                        </div>
                      )}
                    </div>

                    <p className="mt-3 text-xs leading-[1.55] text-slate-600">
                      Scan with <span className="font-semibold text-slate-800">GPay, PhonePe, Paytm</span>{' '}
                      or any UPI app. Amount is fixed at{' '}
                      <span className="font-mono font-bold text-[#B45309]">
                        {SITE_CONFIG.currency}
                        {SITE_CONFIG.offerPrice}
                      </span>
                      .
                    </p>

                    <div className="mt-4 w-full space-y-2 border-t border-slate-200 pt-4 text-left">
                      <div className="flex items-center justify-between gap-2 rounded-sm border border-slate-200 bg-[#FAFAFC] px-3 py-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-slate-500">Direct Number</p>
                          <p className="font-mono text-sm font-bold tabular-nums text-slate-900">
                            {SITE_CONFIG.upiPhone}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyPayment(SITE_CONFIG.upiPhone, 'phone')}
                          className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-sm border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] cursor-pointer"
                        >
                          {copiedPayment === 'phone' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                              <span className="text-[#047857]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-sm border border-slate-200 bg-[#FAFAFC] px-3 py-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-slate-500">UPI ID</p>
                          <p className="truncate font-mono text-xs font-semibold text-[#1E40AF]">
                            {SITE_CONFIG.upiId}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyPayment(SITE_CONFIG.upiId, 'upi')}
                          className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-sm border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] cursor-pointer"
                        >
                          {copiedPayment === 'upi' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                              <span className="text-[#047857]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={upiUri}
                      className="gold-cta-surface flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      <Smartphone className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Pay {SITE_CONFIG.currency}
                        {SITE_CONFIG.offerPrice} via UPI App
                      </span>
                    </a>
                    <a
                      href={inquiryWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="primary-cta-surface flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Payment Screenshot on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setQrDataUrl('');
                        setQrError('');
                      }}
                      className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-sm border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Back to Edit Details</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Question (optional)
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about syllabus, Tamil explanation, payment, or certification..."
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs text-[#BE123C]">{error}</p>}

                  <button
                    type="submit"
                    className="gold-cta-surface flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-10px_rgba(180,83,9,0.5)] transition-transform duration-150 active:scale-[0.98] cursor-pointer"
                  >
                    <span>
                      Buy Now — {SITE_CONFIG.currency}
                      {SITE_CONFIG.offerPrice}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
