import { useEffect, useState, type FormEvent } from 'react';
import { Star, Trash2, Copy, Check, MessageSquareHeart, CheckCircle2 } from 'lucide-react';
import {
  INITIAL_TESTIMONIALS,
  type StudentTestimonial,
} from '../data/courseData';

const STORAGE_KEY = 'meta_ads_verified_testimonials_v1';

const RATING_LABELS: Record<number, { label: string; color: string }> = {
  1: { label: 'Needs Improvement', color: 'text-[#BE123C]' },
  2: { label: 'Fair', color: 'text-[#C2410C]' },
  3: { label: 'Good', color: 'text-[#B45309]' },
  4: { label: 'Very Good', color: 'text-[#1E40AF]' },
  5: { label: 'Excellent', color: 'text-[#047857]' },
};

const AVATAR_PALETTES = [
  'border-blue-200 bg-blue-50 text-[#1E40AF]',
  'border-amber-200 bg-amber-50 text-[#B45309]',
  'border-emerald-200 bg-emerald-50 text-[#047857]',
  'border-indigo-200 bg-indigo-50 text-[#4338CA]',
];

export function TestimonialsSection() {
  const [reviews, setReviews] = useState<StudentTestimonial[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => ({
            ...item,
            rating:
              typeof item.rating === 'number' && item.rating >= 1 && item.rating <= 5
                ? item.rating
                : 5,
          }));
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_TESTIMONIALS;
  });

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [error, setError] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage write errors
    }
  }, [reviews]);

  const activeRating = hoverRating || rating;

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
      : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (rating < 1) {
      setError('Please select a star rating from 1 to 5.');
      return;
    }
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!quote.trim()) {
      setError('Please share your feedback about the course.');
      return;
    }

    const newReview: StudentTestimonial = {
      id: `feedback-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'Learner',
      location: location.trim() || 'Tamil Nadu',
      quote: quote.trim(),
      rating,
      dateAdded: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setReviews((prev) => [newReview, ...prev]);
    setName('');
    setRole('');
    setLocation('');
    setQuote('');
    setRating(0);
    setHoverRating(0);
    setError('');
    setJustSubmitted(true);
    window.setTimeout(() => setJustSubmitted(false), 3500);
  };

  const handleDeleteReview = (id: string) => {
    setReviews((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(reviews, null, 2));
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="testimonials"
      className="border-b border-slate-200 bg-[#F4F6FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B45309]">Customer Feedback</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.025em] text-slate-900">
              Rate &amp; Share Your{' '}
              <span className="headline-royal-gradient">Course Feedback</span>
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-slate-600">
              Have you learned from the Master Meta Ads Course? Select a star rating and leave
              your honest experience to help future learners.
            </p>
          </div>

          {reviews.length > 0 && (
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-sm border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] md:self-auto cursor-pointer"
            >
              {copiedJson ? (
                <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedJson ? 'JSON Copied' : 'Copy Feedback JSON'}</span>
            </button>
          )}
        </div>

        {/* Two-column interactive Feedback Form + Live Ratings Feed */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Interactive Star Rating Feedback Form */}
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.18)] sm:p-7">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Leave a <span className="text-[#B45309]">Star Rating</span>
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Your genuine feedback saves directly to the live list on this page.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Animated 5-Star Selector */}
                <div>
                  <span className="block text-xs font-semibold text-slate-700">
                    Your Rating *
                  </span>
                  <div
                    className="mt-2 flex items-center gap-1.5"
                    role="radiogroup"
                    aria-label="Rate the course from 1 to 5 stars"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const isFilled = starValue <= activeRating;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          role="radio"
                          aria-checked={rating === starValue}
                          aria-label={`${starValue} star${starValue > 1 ? 's' : ''}`}
                          onMouseEnter={() => setHoverRating(starValue)}
                          onClick={() => {
                            setRating(starValue);
                            setError('');
                          }}
                          className="group p-1 transition-transform duration-150 hover:scale-115 active:scale-95 cursor-pointer"
                        >
                          <Star
                            key={`${starValue}-${isFilled ? 'on' : 'off'}`}
                            className={`h-8 w-8 transition-colors duration-150 ${
                              isFilled
                                ? 'star-pop fill-[#F59E0B] text-[#D97706]'
                                : 'fill-transparent text-slate-300 group-hover:text-amber-300'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-1.5 min-h-[18px] text-xs font-semibold">
                    {activeRating > 0 ? (
                      <span className={RATING_LABELS[activeRating].color}>
                        {activeRating}/5 · {RATING_LABELS[activeRating].label}
                      </span>
                    ) : (
                      <span className="font-normal text-slate-400">
                        Tap a star to rate your experience
                      </span>
                    )}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="feedback-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Your Name *
                  </label>
                  <input
                    id="feedback-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="feedback-role"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Role (optional)
                    </label>
                    <input
                      id="feedback-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Student, Freelancer..."
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="feedback-location"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      City (optional)
                    </label>
                    <input
                      id="feedback-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Chennai, Madurai..."
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="feedback-quote"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Your Feedback *
                  </label>
                  <textarea
                    id="feedback-quote"
                    required
                    rows={3}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Share how the Tamil lessons helped you..."
                    className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs font-medium text-[#BE123C]">{error}</p>}

                {justSubmitted && (
                  <p className="feedback-card-enter inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Thank you! Your feedback has been added.</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="gold-cta-surface flex min-h-[46px] w-full items-center justify-center rounded-sm px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_22px_-10px_rgba(180,83,9,0.5)] transition-transform duration-150 active:scale-[0.98] cursor-pointer"
                >
                  Submit Feedback
                </button>
              </form>
            </div>
          </div>

          {/* Right: Live Rating Summary + Animated Feedback Cards */}
          <div className="space-y-6 lg:col-span-7">
            {/* Rating Breakdown Summary Card (Computed purely from real submissions) */}
            <div className="rounded-sm border border-slate-200 bg-white p-6">
              <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <div className="text-center sm:col-span-4 sm:border-r sm:border-slate-200 sm:pr-4">
                  <p className="font-mono text-4xl font-bold tabular-nums text-[#B45309]">
                    {reviews.length > 0 ? averageRating.toFixed(1) : '—'}
                  </p>
                  <div
                    className="mt-2 flex items-center justify-center gap-1"
                    aria-label={
                      reviews.length > 0
                        ? `Average rating ${averageRating.toFixed(1)} out of 5`
                        : 'No ratings yet'
                    }
                  >
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <Star
                        key={starValue}
                        className={`h-4 w-4 ${
                          reviews.length > 0 && starValue <= Math.round(averageRating)
                            ? 'fill-[#F59E0B] text-[#D97706]'
                            : 'fill-transparent text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    {reviews.length === 0
                      ? '0 verified reviews yet'
                      : `${reviews.length} review${reviews.length > 1 ? 's' : ''}`}
                  </p>
                </div>

                {/* Animated Star Distribution Bars */}
                <div className="space-y-2 sm:col-span-8">
                  {[5, 4, 3, 2, 1].map((starLevel) => {
                    const count = reviews.filter((item) => item.rating === starLevel).length;
                    const percent = reviews.length > 0 ? Math.round((count / reviews.length) * 100) : 0;
                    return (
                      <div key={starLevel} className="flex items-center gap-3 text-xs">
                        <span className="inline-flex w-8 shrink-0 items-center justify-end gap-0.5 font-mono font-semibold tabular-nums text-slate-700">
                          {starLevel}
                          <Star
                            className="h-3 w-3 fill-[#F59E0B] text-[#D97706]"
                            aria-hidden="true"
                          />
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full origin-left rounded-full bg-gradient-to-r from-[#D97706] to-[#F59E0B] transition-all duration-500"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="w-8 shrink-0 text-right font-mono tabular-nums text-slate-500">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Submitted Feedback List or Honest Empty State */}
            {reviews.length === 0 ? (
              <div className="feedback-card-enter flex flex-col items-center justify-center rounded-sm border border-dashed border-slate-300 bg-white/80 px-6 py-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-amber-200 bg-amber-50 text-[#B45309]">
                  <MessageSquareHeart className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  No Customer Feedback Yet
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-[1.6] text-slate-600">
                  Only authentic learner feedback appears here. Use the star rating form on the
                  left to submit the first verified review.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review, idx) => {
                  const avatarPalette = AVATAR_PALETTES[idx % AVATAR_PALETTES.length];
                  return (
                    <article
                      key={review.id}
                      style={{ animationDelay: `${idx * 60}ms` }}
                      className="feedback-card-enter rounded-sm border border-slate-200 bg-white p-6 shadow-[0_10px_28px_-20px_rgba(15,23,42,0.16)] transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border font-display text-sm font-bold ${avatarPalette}`}
                          >
                            {review.name
                              .split(' ')
                              .map((part) => part[0])
                              .join('')
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-display text-base font-bold text-slate-900">
                              {review.name}
                            </h3>
                            <p className="text-xs text-slate-500">
                              <span className="font-medium text-[#1E40AF]">{review.role}</span>
                              <span className="mx-1.5 text-slate-300" aria-hidden="true">
                                ·
                              </span>
                              {review.location}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          aria-label={`Remove feedback from ${review.name}`}
                          onClick={() => handleDeleteReview(review.id)}
                          className="p-1.5 text-slate-400 transition-colors hover:text-[#BE123C] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Animated Star Rating Row */}
                      <div
                        className="mt-4 flex items-center gap-1"
                        aria-label={`Rated ${review.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((starValue) => (
                          <Star
                            key={starValue}
                            style={{ animationDelay: `${starValue * 55}ms` }}
                            className={`h-4 w-4 ${
                              starValue <= review.rating
                                ? 'star-pop fill-[#F59E0B] text-[#D97706]'
                                : 'fill-transparent text-slate-300'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                        <span className="ml-2 font-mono text-xs font-semibold tabular-nums text-[#B45309]">
                          {review.rating}.0
                        </span>
                      </div>

                      <blockquote className="mt-3 text-sm leading-[1.7] text-slate-700">
                        &ldquo;{review.quote}&rdquo;
                      </blockquote>

                      <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                        Posted {review.dateAdded}
                        <span className="mx-1.5 text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-medium text-[#047857]">Learner Feedback</span>
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
