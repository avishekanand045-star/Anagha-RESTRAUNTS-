import { useState, useEffect } from 'react';
import { Phone, MessageCircle, ShoppingBag, ArrowUp, Calendar } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface FloatingActionsProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export default function FloatingActions({
  cartCount,
  onOpenCart,
  onOpenReservation
}: FloatingActionsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-4 sm:right-6 bottom-6 z-40 flex flex-col items-center gap-3">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-11 h-11 rounded-full bg-[#181818] border border-stone-700 text-stone-300 hover:text-white hover:border-[#d6ad60] flex items-center justify-center shadow-xl transition-all transform hover:-translate-y-1"
          title="Scroll to top"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating Cart / Table Order Button */}
      {cartCount > 0 && (
        <button
          onClick={onOpenCart}
          className="w-13 h-13 rounded-full bg-[#d6ad60] text-black hover:bg-[#f0d08a] flex items-center justify-center shadow-2xl transition-all transform hover:scale-105 relative group border-2 border-black"
          title="View Table Order / Bill"
          aria-label="View Table Order"
          id="floating-cart-btn"
        >
          <ShoppingBag className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 bg-black text-[#d6ad60] text-xs font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#d6ad60] animate-pulse">
            {cartCount}
          </span>
        </button>
      )}

      {/* Direct Call Button from original design */}
      <a
        href={`tel:${RESTAURANT_INFO.phone}`}
        className="w-13 h-13 rounded-full bg-white text-[#111] hover:bg-stone-100 flex items-center justify-center shadow-2xl transition-all transform hover:scale-105 border border-stone-300 relative group"
        title="Call 09296313293"
        aria-label="Call ANAGHA RESTAURANTS"
        id="floating-call-btn"
      >
        <Phone className="w-5 h-5 fill-current" />
        <span className="sr-only">Call Restaurant</span>
        <div className="absolute right-16 bg-[#161616] text-white text-xs font-semibold px-3 py-1.5 rounded-sm border border-stone-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          Call: {RESTAURANT_INFO.phone}
        </div>
      </a>

      {/* WhatsApp Button from original design */}
      <a
        href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=Hello%20ANAGHA%20RESTAURANTS,%20I%20would%20like%20to%20order%20or%20inquire%20about%20a%20table.`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-13 h-13 rounded-full bg-[#25D366] text-white hover:bg-[#20ba5a] flex items-center justify-center shadow-2xl transition-all transform hover:scale-105 relative group border border-emerald-400"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        id="floating-whatsapp-btn"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="sr-only">WhatsApp Us</span>
        <div className="absolute right-16 bg-[#161616] text-white text-xs font-semibold px-3 py-1.5 rounded-sm border border-stone-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          Chat on WhatsApp
        </div>
      </a>
    </div>
  );
}
