import { useState } from 'react';
import { BarChart3 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Master Meta Ads Course',
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-amber-50 text-center p-8 ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-sm border border-[#1E40AF]/25 bg-white text-[#1E40AF] shadow-sm">
          <BarChart3 className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold tracking-wide text-slate-900">
          {fallbackTitle}
        </p>
        <p className="mt-1 text-xs text-slate-600">Tamil Edition · Recorded Course</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
