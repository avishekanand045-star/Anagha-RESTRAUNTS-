import { Phone, MapPin, Clock, Heart, Sparkles, Navigation } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface FooterProps {
  onOpenReservation: () => void;
}

export default function Footer({ onOpenReservation }: FooterProps) {
  return (
    <footer className="bg-[#050505] border-t border-stone-800/80 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-stone-400 text-xs">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
          {/* Col 1: Brand & Ethos */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#d6ad60] bg-[#16130b] flex items-center justify-center text-[#d6ad60] font-serif font-bold text-lg">
                A
              </div>
              <span className="font-serif tracking-[0.2em] text-2xl font-bold text-white">
                ANA<span className="text-[#d6ad60]">GHA</span>
              </span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed font-light">
              Dumka’s premier royal dining restaurant situated right at the main gate of S K M University. Relish the finest North Indian, Mughlai, Tandoor, and Continental culinary preparations.
            </p>
            <div className="text-stone-300 font-medium text-xs flex items-center gap-1.5 text-[#f0d08a]">
              <span>★ 4.9 Rating</span>
              <span className="text-stone-600">•</span>
              <span>27+ Happy Diners</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-white text-sm uppercase tracking-wider font-semibold">
              Explore
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="hover:text-[#d6ad60] transition-colors">About ANAGHA</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#d6ad60] transition-colors">Our Menu & Highlights</a>
              </li>
              <li>
                <a href="#specials" className="hover:text-[#d6ad60] transition-colors">Student Discounts & Combos</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#d6ad60] transition-colors">Ambiance Gallery</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#d6ad60] transition-colors">Customer Reviews</a>
              </li>
              <li>
                <button
                  onClick={onOpenReservation}
                  className="text-[#d6ad60] hover:underline text-xs font-semibold uppercase tracking-wider"
                >
                  + Book a Table
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Timings & Specialties */}
          <div className="space-y-3">
            <h4 className="font-serif text-white text-sm uppercase tracking-wider font-semibold">
              Service Hours
            </h4>
            <div className="space-y-2 text-stone-400">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#d6ad60] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white block font-medium">Monday – Thursday</span>
                  <span>11:00 AM – 10:00 PM</span>
                </div>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <Clock className="w-4 h-4 text-[#d6ad60] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white block font-medium">Friday – Sunday</span>
                  <span>11:00 AM – 10:30 PM</span>
                </div>
              </div>
              <div className="text-emerald-400 text-[11px] font-medium pt-1">
                ✓ Dine-In • Takeaway • Party Catering
              </div>
            </div>
          </div>

          {/* Col 4: Landmark Address & Phone */}
          <div className="space-y-3">
            <h4 className="font-serif text-white text-sm uppercase tracking-wider font-semibold">
              Location
            </h4>
            <div className="space-y-2.5 text-stone-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#d6ad60] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-serif font-medium block">S K M UNIVERSITY</span>
                  <span>Near Main Gate, Dighi,</span><br />
                  <span>Dumka, Jharkhand 814110</span>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-4 h-4 text-[#d6ad60] shrink-0" />
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="text-[#f0d08a] font-bold hover:underline"
                >
                  {RESTAURANT_INFO.formattedPhone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar matching user template */}
        <div className="pt-8 text-center space-y-2">
          <h2 className="font-serif text-xl sm:text-2xl text-[#d6ad60] tracking-[0.2em] font-semibold">
            ANAGHA RESTAURANTS
          </h2>
          <p className="text-stone-500 text-xs">
            Dighi, Dumka, Jharkhand 814110
          </p>
          <p className="text-stone-600 text-[11px] pt-2">
            © 2026 ANAGHA RESTAURANTS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
