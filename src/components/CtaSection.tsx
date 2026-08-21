import { Phone, Calendar, Sparkles, MessageCircle, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface CtaSectionProps {
  onOpenReservation: () => void;
}

export default function CtaSection({ onOpenReservation }: CtaSectionProps) {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0b0b0b] relative text-center overflow-hidden border-t border-stone-900">
      {/* Background Radial Glow matching user template */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(214,173,96,0.15),transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="inline-flex items-center gap-2 text-[#d6ad60] text-xs font-semibold tracking-[0.35em] uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Warm Hospitality Awaits</span>
        </div>

        {/* Exact phrase from user template: Come. Sit. Enjoy. */}
        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-medium text-white tracking-wide mb-5">
          Come. Sit. Enjoy.
        </h2>

        {/* Exact phrase from user template: Your table at ANAGHA is waiting. */}
        <p className="text-stone-300 font-light text-base sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Your table at <span className="text-[#f0d08a] font-normal">ANAGHA</span> is waiting. Experience authentic flavours and unforgettable moments with friends and family.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`tel:${RESTAURANT_INFO.phone}`}
            className="px-8 py-4 bg-[#d6ad60] hover:bg-[#f0d08a] text-black font-bold uppercase tracking-widest text-xs sm:text-sm rounded-sm transition-all transform hover:-translate-y-0.5 shadow-xl shadow-[#d6ad60]/20 flex items-center gap-2"
            id="cta-call-btn"
          >
            <Phone className="w-4 h-4" />
            <span>Call {RESTAURANT_INFO.phone}</span>
          </a>

          <button
            onClick={onOpenReservation}
            className="px-8 py-4 bg-[#181818] border border-[#d6ad60] text-[#f0d08a] hover:bg-[#d6ad60] hover:text-black font-bold uppercase tracking-widest text-xs sm:text-sm rounded-sm transition-all transform hover:-translate-y-0.5 shadow-xl flex items-center gap-2"
            id="cta-book-table-btn"
          >
            <Calendar className="w-4 h-4" />
            <span>Reserve Table Online</span>
          </button>

          <a
            href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=Hello%20ANAGHA%20RESTAURANTS,%20I%20would%20like%20to%20inquire%20about%20a%20table%20reservation.`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-4 bg-[#25D366]/20 border border-[#25D366]/50 text-emerald-300 hover:bg-[#25D366] hover:text-black font-semibold uppercase tracking-wider text-xs sm:text-sm rounded-sm transition-all flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
