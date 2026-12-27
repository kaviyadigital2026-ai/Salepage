import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/courseData';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with course support on WhatsApp"
      className="group fixed bottom-5 right-5 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-emerald-600/25 bg-[#047857] px-3.5 text-white shadow-[0_12px_28px_-8px_rgba(4,120,87,0.5)] transition-all duration-200 hover:bg-[#065F46] sm:px-4"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden text-xs font-semibold whitespace-nowrap sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
