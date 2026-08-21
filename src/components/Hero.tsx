import { Calendar, Compass, Phone, MessageCircle, Star, Sparkles, UtensilsCrossed, ChevronDown } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface HeroProps {
  onOpenReservation: () => void;
  onExploreMenu: () => void;
}

export default function Hero({ onOpenReservation, onExploreMenu }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center text-center overflow-hidden pt-28 pb-16 px-4">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#12100a] via-[#090807] to-[#080808] z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(214,173,96,0.18),transparent_55%)] pointer-events-none z-0" />

      {/* Decorative Rotating Astronomical Luxury Rings (From original design) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[680px] lg:w-[780px] h-[550px] sm:h-[680px] lg:h-[780px] rounded-full border border-[#d6ad60]/15 pointer-events-none animate-[spin_40s_linear_infinite] z-0 flex items-center justify-center">
        <div className="w-3 h-3 rounded-full bg-[#d6ad60]/50 absolute top-0 -translate-y-1.5 shadow-[0_0_15px_#d6ad60]" />
        <div className="w-2 h-2 rounded-full bg-[#d6ad60]/30 absolute bottom-0 translate-y-1" />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[460px] lg:w-[540px] h-[380px] sm:h-[460px] lg:h-[540px] rounded-full border border-[#d6ad60]/10 pointer-events-none animate-[spin_25s_linear_infinite_reverse] z-0">
        <div className="w-2.5 h-2.5 rounded-full bg-[#f0d08a]/40 absolute right-0 translate-x-1" />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] sm:w-[300px] h-[240px] sm:h-[300px] rounded-full border border-dashed border-[#d6ad60]/20 pointer-events-none z-0" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        {/* Top Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1c180e] border border-[#d6ad60]/30 text-[#d6ad60] text-xs font-semibold tracking-[0.35em] uppercase mb-6 shadow-lg shadow-black/40">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Dumka • Jharkhand</span>
        </div>

        {/* Grand Restaurant Title */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-[0.08em] text-white leading-none mb-4 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
          ANA<span className="text-[#d6ad60] font-normal">GHA</span>
        </h1>

        <div className="text-stone-300 font-serif tracking-[0.35em] text-sm sm:text-base md:text-lg uppercase text-[#f0d08a]/90 font-medium mb-6">
          Fine Dining & Royal Flavours
        </div>

        {/* Description */}
        <p className="text-stone-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8 font-light">
          A refined dining haven conveniently located near the main gate of{' '}
          <strong className="text-white font-medium">S K M University, Dighi, Dumka</strong>. Experience exceptional Mughlai, North Indian, Tandoor, and Continental cuisines crafted with authentic flair.
        </p>

        {/* Hero Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <button
            onClick={onExploreMenu}
            className="px-7 py-3.5 bg-[#d6ad60] hover:bg-[#f0d08a] text-black font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all transform hover:-translate-y-0.5 rounded-sm shadow-xl shadow-[#d6ad60]/20 flex items-center gap-2"
            id="hero-explore-menu-btn"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Explore Menu</span>
          </button>

          <button
            onClick={onOpenReservation}
            className="px-7 py-3.5 bg-[#17140e] border border-[#d6ad60] text-[#f0d08a] hover:bg-[#d6ad60] hover:text-black font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all transform hover:-translate-y-0.5 rounded-sm shadow-xl flex items-center gap-2"
            id="hero-book-table-btn"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Table</span>
          </button>

          <a
            href={RESTAURANT_INFO.googleMapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 border border-stone-700 hover:border-[#d6ad60] text-stone-300 hover:text-[#d6ad60] font-medium text-xs sm:text-sm uppercase tracking-widest transition-all rounded-sm flex items-center gap-2 bg-black/40 backdrop-blur-sm"
            id="hero-directions-btn"
          >
            <Compass className="w-4 h-4" />
            <span>Get Directions</span>
          </a>
        </div>

        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-6 border-t border-[#d6ad60]/15">
          <div className="bg-[#12100c]/80 border border-stone-800/80 p-3 rounded-sm backdrop-blur-sm">
            <div className="flex items-center justify-center gap-1 text-[#d6ad60] text-sm font-bold">
              <Star className="w-4 h-4 fill-[#d6ad60]" />
              <span>4.9 / 5.0</span>
            </div>
            <div className="text-[11px] text-stone-400 mt-0.5">27+ Verified Reviews</div>
          </div>

          <div className="bg-[#12100c]/80 border border-stone-800/80 p-3 rounded-sm backdrop-blur-sm">
            <div className="text-[#f0d08a] text-sm font-bold">₹99 – ₹599</div>
            <div className="text-[11px] text-stone-400 mt-0.5">Budget to Royal Feast</div>
          </div>

          <div className="bg-[#12100c]/80 border border-stone-800/80 p-3 rounded-sm backdrop-blur-sm">
            <div className="text-emerald-400 text-sm font-bold flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Open Today</span>
            </div>
            <div className="text-[11px] text-stone-400 mt-0.5">Till 10:00 PM</div>
          </div>

          <div className="bg-[#12100c]/80 border border-stone-800/80 p-3 rounded-sm backdrop-blur-sm">
            <div className="text-[#d6ad60] text-sm font-bold">SKMU Landmark</div>
            <div className="text-[11px] text-stone-400 mt-0.5">Near Main Gate, Dighi</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={onExploreMenu}
          className="mt-10 inline-flex flex-col items-center gap-1 text-stone-500 hover:text-[#d6ad60] transition-colors"
          aria-label="Scroll Down"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll to Discover</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
