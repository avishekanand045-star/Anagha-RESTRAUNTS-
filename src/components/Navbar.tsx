import { useState, useEffect } from 'react';
import { Phone, Calendar, ShoppingBag, Menu as MenuIcon, X, MapPin, Clock, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  onOpenReservation: () => void;
  onOpenCart: () => void;
  cartCount: number;
}

export default function Navbar({ onOpenReservation, onOpenCart, cartCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Specials', href: '#specials' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Location', href: '#location' },
  ];

  return (
    <>
      {/* Top Banner */}
      <div className="bg-[#120f08] border-b border-[#d6ad60]/20 py-1.5 px-4 text-xs text-[#d6ad60] flex items-center justify-between z-50 relative">
        <div className="flex items-center gap-2 max-w-6xl mx-auto w-full justify-between flex-wrap">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-stone-300">
              <MapPin className="w-3.5 h-3.5 text-[#d6ad60]" />
              <span className="hidden sm:inline">Near</span> S K M University Main Gate, Dighi, Dumka
            </span>
            <span className="hidden md:inline-block text-stone-600">•</span>
            <span className="hidden md:flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Open Now (Till 10:00 PM)
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="flex items-center gap-1 hover:text-white transition-colors text-stone-200"
              id="top-banner-phone"
            >
              <Phone className="w-3 h-3 text-[#d6ad60]" />
              <span>{RESTAURANT_INFO.formattedPhone}</span>
            </a>
            <span className="text-stone-700">|</span>
            <span className="text-[#f0d08a] font-semibold tracking-wider text-[11px]">
              ⭐ 4.9 (27+ Reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Main Glassmorphism Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080808]/90 backdrop-blur-md py-3.5 border-b border-[#d6ad60]/20 shadow-2xl shadow-black/50 mt-0'
            : 'bg-[#080808]/60 backdrop-blur-sm py-5 border-b border-[#d6ad60]/10 mt-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group" id="navbar-logo">
            <div className="w-10 h-10 rounded-full border border-[#d6ad60]/50 bg-gradient-to-br from-[#1b1710] to-[#0a0a0a] flex items-center justify-center text-[#d6ad60] font-serif font-black text-xl shadow-lg shadow-[#d6ad60]/10 group-hover:border-[#d6ad60] transition-colors">
              A
            </div>
            <div>
              <span className="font-serif tracking-[0.25em] text-2xl font-bold text-white block leading-none">
                ANA<span className="text-[#d6ad60]">GHA</span>
              </span>
              <span className="text-[10px] tracking-[0.35em] text-stone-400 block uppercase font-medium mt-1">
                Restaurants • Dumka
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-stone-300 hover:text-[#d6ad60] text-sm font-medium tracking-wide transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#d6ad60] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            {/* Table Booking CTA */}
            <button
              onClick={onOpenReservation}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black bg-[#d6ad60] hover:bg-[#f0d08a] transition-all transform hover:-translate-y-0.5 rounded-sm shadow-md shadow-[#d6ad60]/20"
              id="nav-book-table-btn"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Table</span>
            </button>

            {/* Cart / Order Drawer Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-sm border border-[#d6ad60]/40 text-[#d6ad60] hover:bg-[#d6ad60]/10 transition-colors"
              title="View Table Order / Takeaway Bill"
              id="nav-cart-btn"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#d6ad60] text-black text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Call Us Link */}
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#d6ad60] border border-[#d6ad60]/60 hover:bg-[#d6ad60] hover:text-black transition-colors rounded-sm"
              id="nav-call-btn"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Call Us</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-300 hover:text-[#d6ad60] transition-colors"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl lg:hidden flex flex-col p-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-stone-800 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#d6ad60] bg-[#1a1710] flex items-center justify-center text-[#d6ad60] font-serif font-bold">
                A
              </div>
              <span className="font-serif tracking-widest text-xl text-white font-bold">
                ANAGHA <span className="text-[#d6ad60]">RESTAURANTS</span>
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-stone-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-4 py-8 text-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg text-stone-300 hover:text-[#d6ad60] font-serif tracking-wider py-2 border-b border-stone-900"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-auto space-y-3 pt-6 border-t border-stone-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3.5 bg-[#d6ad60] text-black font-bold uppercase tracking-widest text-xs rounded-sm flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Reserve a Table
            </button>

            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="w-full py-3.5 border border-[#d6ad60] text-[#d6ad60] font-bold uppercase tracking-widest text-xs rounded-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call 09296313293
            </a>

            <p className="text-center text-xs text-stone-500 pt-2">
              Near S K M University Main Gate, Dighi, Dumka
            </p>
          </div>
        </div>
      )}
    </>
  );
}
