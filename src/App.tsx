/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import SpecialOffersSection from './components/SpecialOffersSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import CtaSection from './components/CtaSection';
import LocationHoursSection from './components/LocationHoursSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import ReservationModal from './components/ReservationModal';
import CartDrawer from './components/CartDrawer';
import Loader from './components/Loader';
import { CartItem, MenuItem } from './types';

export default function App() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('anagha_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('anagha_cart', JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((ci) => {
          if (ci.item.id === itemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const getItemQuantity = (itemId: string): number => {
    const found = cartItems.find((ci) => ci.item.id === itemId);
    return found ? found.quantity : 0;
  };

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#f5f1e8] relative selection:bg-[#d6ad60] selection:text-black">
      {/* Brand Splash Loader on initial entry */}
      <Loader />

      {/* Top Navbar */}
      <Navbar
        onOpenReservation={() => setReservationOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        cartCount={totalCartCount}
      />

      <main>
        {/* Grand Hero Section */}
        <Hero
          onOpenReservation={() => setReservationOpen(true)}
          onExploreMenu={scrollToMenu}
        />

        {/* Welcome & Story */}
        <AboutSection onOpenReservation={() => setReservationOpen(true)} />

        {/* Comprehensive Interactive Menu & Bill Estimator */}
        <MenuSection
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          getItemQuantity={getItemQuantity}
          onOpenCart={() => setCartOpen(true)}
        />

        {/* Special Packages (SKMU Student Perks & Family Feasts) */}
        <SpecialOffersSection
          onOpenReservation={() => setReservationOpen(true)}
          onOpenCart={() => setCartOpen(true)}
        />

        {/* Visual Gallery & Lightbox */}
        <GallerySection />

        {/* Guest Reviews & Review Submission */}
        <ReviewsSection />

        {/* Come. Sit. Enjoy. Banner */}
        <CtaSection onOpenReservation={() => setReservationOpen(true)} />

        {/* Landmark Location, Map & Timings */}
        <LocationHoursSection />
      </main>

      {/* Footer */}
      <Footer onOpenReservation={() => setReservationOpen(true)} />

      {/* Floating Action Buttons (Phone, WhatsApp, Table Order, Scroll Top) */}
      <FloatingActions
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenReservation={() => setReservationOpen(true)}
      />

      {/* Table Reservation Modal */}
      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />

      {/* Cart / Table Order Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onExploreMenu={scrollToMenu}
      />
    </div>
  );
}
