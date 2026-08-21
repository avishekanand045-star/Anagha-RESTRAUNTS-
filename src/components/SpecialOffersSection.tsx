import { GraduationCap, Gift, Users, Sparkles, PartyPopper, ArrowRight, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface SpecialOffersProps {
  onOpenReservation: () => void;
  onOpenCart: () => void;
}

export default function SpecialOffersSection({ onOpenReservation, onOpenCart }: SpecialOffersProps) {
  return (
    <section id="specials" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-[#d6ad60] text-xs font-semibold tracking-[0.35em] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Special Packages</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-wide mb-3">
            Celebrations & Student Perks
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto font-light">
            Exclusive privileges designed for S K M University students, faculty, and celebratory gatherings.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#d6ad60] to-transparent mx-auto mt-4" />
        </div>

        {/* 3 Offer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: SKMU Student Privilege */}
          <div className="bg-[#121212] border border-[#2a261c] hover:border-[#d6ad60]/50 p-6 rounded-sm flex flex-col justify-between transition-all duration-300 shadow-xl group">
            <div>
              <div className="w-12 h-12 rounded-full bg-[#1b170e] border border-[#d6ad60]/40 flex items-center justify-center text-[#d6ad60] mb-5 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#d6ad60] font-bold block mb-1">
                University Special
              </span>
              <h3 className="font-serif text-2xl text-white font-medium mb-3">
                SKMU Student Discount
              </h3>
              <p className="text-stone-300 text-xs leading-relaxed mb-4">
                Flash your S K M University Student ID card to enjoy an instant <strong>10% OFF</strong> on all dine-in orders above ₹299.
              </p>
              <div className="p-3 bg-[#181818] border border-stone-800 text-[11px] text-[#f0d08a] rounded-xs space-y-1">
                <div>• Valid on all Monday - Friday dine-ins</div>
                <div>• Group sharing & study meets welcome</div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-stone-800">
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d6ad60] hover:text-white uppercase tracking-wider group-hover:translate-x-1 transition-all"
              >
                <span>Inquire with Staff</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Birthday & Anniversary Parties */}
          <div className="bg-gradient-to-b from-[#19150d] to-[#121212] border border-[#d6ad60]/40 p-6 rounded-sm flex flex-col justify-between transition-all duration-300 shadow-2xl relative">
            <div className="absolute -top-3 right-4 bg-[#d6ad60] text-black text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-xs shadow">
              Most Popular
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-[#262014] border border-[#d6ad60] flex items-center justify-center text-[#d6ad60] mb-5">
                <PartyPopper className="w-6 h-6" />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#d6ad60] font-bold block mb-1">
                Events & Celebrations
              </span>
              <h3 className="font-serif text-2xl text-white font-medium mb-3">
                Party & Banquet Hosting
              </h3>
              <p className="text-stone-300 text-xs leading-relaxed mb-4">
                Host unforgettable birthdays, anniversaries, student farewells, or faculty lunches in our dedicated decorated party zone.
              </p>
              <div className="p-3 bg-[#181818] border border-stone-800 text-[11px] text-stone-300 rounded-xs space-y-1">
                <div>• Complimentary basic table decoration</div>
                <div>• Custom set-menu packages from ₹249/person</div>
                <div>• Music & private photography space</div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-stone-800">
              <button
                onClick={onOpenReservation}
                className="w-full py-2.5 bg-[#d6ad60] hover:bg-[#f0d08a] text-black font-bold uppercase tracking-wider text-xs rounded-sm transition-all shadow"
              >
                Reserve Party Zone
              </button>
            </div>
          </div>

          {/* Card 3: Grand Weekend Family Feast */}
          <div className="bg-[#121212] border border-[#2a261c] hover:border-[#d6ad60]/50 p-6 rounded-sm flex flex-col justify-between transition-all duration-300 shadow-xl group">
            <div>
              <div className="w-12 h-12 rounded-full bg-[#1b170e] border border-[#d6ad60]/40 flex items-center justify-center text-[#d6ad60] mb-5 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#d6ad60] font-bold block mb-1">
                Weekend Special
              </span>
              <h3 className="font-serif text-2xl text-white font-medium mb-3">
                Grand Family Meal (₹499)
              </h3>
              <p className="text-stone-300 text-xs leading-relaxed mb-4">
                Our signature 7-item royal combo platter made for 3–4 diners. Includes Tikka, Royal Curry, Dal Makhani, Biryani, Naan & Sweets.
              </p>
              <div className="p-3 bg-[#181818] border border-stone-800 text-[11px] text-emerald-400 rounded-xs space-y-1">
                <div>• Save over ₹150 vs a la carte</div>
                <div>• Choice of Veg or Chicken preparations</div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-stone-800">
              <button
                onClick={onOpenCart}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d6ad60] hover:text-white uppercase tracking-wider group-hover:translate-x-1 transition-all"
              >
                <span>Order Family Feast</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
