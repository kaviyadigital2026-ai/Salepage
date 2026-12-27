import { useEffect, useState, type FormEvent } from 'react';
import QRCode from 'qrcode';
import {
  X,
  MessageCircle,
  ShieldCheck,
  Copy,
  Check,
  ArrowLeft,
  Smartphone,
} from 'lucide-react';
import { getUpiPaymentUri, getWhatsAppUrl, SITE_CONFIG } from '../data/courseData';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EnrollmentModal({ isOpen, onClose }: EnrollmentModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [profile, setProfile] = useState('Student');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [qrError, setQrError] = useState('');
  const [copiedField, setCopiedField] = useState<'phone' | 'upi' | null>(null);

  const upiUri = getUpiPaymentUri();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!submitted) return;
    let active = true;
    QRCode.toDataURL(upiUri, {
      width: 260,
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
          setQrError('Could not render QR code. Please use the UPI ID or number below.');
        }
      });
    return () => {
      active = false;
    };
  }, [submitted, upiUri]);

  if (!isOpen) return null;

  const handleResetAndClose = () => {
    setSubmitted(false);
    setQrDataUrl('');
    setQrError('');
    setError('');
    setCopiedField(null);
    onClose();
  };

  const handleCopy = async (value: string, field: 'phone' | 'upi') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = whatsapp.replace(/\D/g, '');
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address for course access.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const enrollmentMessage = `Hi! I have completed the ${SITE_CONFIG.currency}${SITE_CONFIG.offerPrice} payment via QR (${SITE_CONFIG.upiPhone}) for "${SITE_CONFIG.courseFullTitle}".

Name: ${fullName}
Email: ${email}
WhatsApp: ${whatsapp}
Profile: ${profile}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-sm border border-slate-200 bg-white shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-6">
          <div>
            <p className="text-xs font-semibold text-[#1E40AF]">
              {submitted ? 'Step 2 of 2 · Scan & Pay' : `${SITE_CONFIG.language} Edition`}
            </p>
            <h2
              id="enroll-modal-title"
              className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl"
            >
              {submitted ? 'Pay via UPI QR Code' : `Enroll in ${SITE_CONFIG.courseTitle}`}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close enrollment modal"
            onClick={handleResetAndClose}
            className="p-1 text-slate-400 transition-colors hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Course Price Summary Bar */}
          <div className="flex items-center justify-between gap-4 rounded-sm border border-amber-200 bg-gradient-to-r from-amber-50/70 to-blue-50/50 p-4">
            <div>
              <p className="text-sm font-bold text-slate-900">
                Beginner to Advanced ({SITE_CONFIG.language})
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                8 Modules · Lifetime Access · Certificate
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono text-2xl font-bold tabular-nums text-[#B45309]">
                {SITE_CONFIG.currency}
                {SITE_CONFIG.offerPrice}
              </p>
              <p className="font-mono text-xs tabular-nums text-slate-400 line-through">
                {SITE_CONFIG.currency}
                {SITE_CONFIG.originalPrice}
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="feedback-card-enter mt-6 space-y-5">
              {/* Generated QR Code Frame */}
              <div className="flex flex-col items-center rounded-sm border border-slate-200 bg-[#FAFAFC] p-5 text-center">
                <p className="text-xs font-semibold tracking-wide text-[#047857]">
                  Fixed Amount: {SITE_CONFIG.currency}
                  {SITE_CONFIG.offerPrice} (INR)
                </p>

                <div className="mt-3 flex h-[232px] w-[232px] items-center justify-center rounded-sm border border-slate-200 bg-white p-2 shadow-sm">
                  {qrError ? (
                    <p className="px-3 text-xs text-[#BE123C]">{qrError}</p>
                  ) : qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`UPI Payment QR code for ${SITE_CONFIG.upiPhone} with fixed amount ${SITE_CONFIG.currency}${SITE_CONFIG.offerPrice}`}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="text-xs font-medium text-slate-400">Generating QR code...</div>
                  )}
                </div>

                <p className="mt-3 text-xs leading-[1.55] text-slate-600">
                  Scan with <span className="font-semibold text-slate-800">GPay, PhonePe, Paytm</span>{' '}
                  or any UPI app. Amount is locked at{' '}
                  <span className="font-mono font-bold text-[#B45309]">
                    {SITE_CONFIG.currency}
                    {SITE_CONFIG.offerPrice}
                  </span>
                  .
                </p>

                {/* Payment Number & UPI ID with Copy Controls */}
                <div className="mt-4 w-full space-y-2 border-t border-slate-200 pt-4 text-left">
                  <div className="flex items-center justify-between gap-2 rounded-sm border border-slate-200 bg-white px-3 py-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-500">Payment Number</p>
                      <p className="font-mono text-sm font-bold tabular-nums text-slate-900">
                        {SITE_CONFIG.upiPhone}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(SITE_CONFIG.upiPhone, 'phone')}
                      className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-sm border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] cursor-pointer"
                    >
                      {copiedField === 'phone' ? (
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

                  <div className="flex items-center justify-between gap-2 rounded-sm border border-slate-200 bg-white px-3 py-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-500">UPI ID</p>
                      <p className="truncate font-mono text-xs font-semibold text-[#1E40AF]">
                        {SITE_CONFIG.upiId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(SITE_CONFIG.upiId, 'upi')}
                      className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-sm border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] cursor-pointer"
                    >
                      {copiedField === 'upi' ? (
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

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <a
                  href={upiUri}
                  className="gold-cta-surface flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold text-white"
                >
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Pay {SITE_CONFIG.currency}
                    {SITE_CONFIG.offerPrice} via UPI App
                  </span>
                </a>

                <a
                  href={getWhatsAppUrl(enrollmentMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-cta-surface flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Payment Screenshot on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setQrDataUrl('');
                  }}
                  className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-sm border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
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
                  htmlFor="enroll-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Full Name *
                </label>
                <input
                  id="enroll-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enroll-email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Email Address *
                </label>
                <input
                  id="enroll-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enroll-whatsapp"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="enroll-whatsapp"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enroll-profile"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    I am a...
                  </label>
                  <select
                    id="enroll-profile"
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                  >
                    <option value="Student">Student</option>
                    <option value="Freelancer">Freelancer</option>
                    <option value="Business Owner">Business Owner</option>
                    <option value="Digital Marketing Beginner">Digital Marketing Beginner</option>
                    <option value="Entrepreneur">Entrepreneur</option>
                  </select>
                </div>
              </div>

              {error && <p className="text-xs text-[#BE123C]">{error}</p>}

              <button
                type="submit"
                className="primary-cta-surface flex min-h-[50px] w-full items-center justify-center rounded-sm px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.98] cursor-pointer"
              >
                Continue to Enrollment — {SITE_CONFIG.currency}
                {SITE_CONFIG.offerPrice}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                <span>One-time fee · Instant QR &amp; WhatsApp onboarding</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
