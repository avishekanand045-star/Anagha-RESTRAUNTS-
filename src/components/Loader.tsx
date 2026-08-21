import { useEffect, useState } from 'react';

export default function Loader({ onFinished }: { onFinished?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 1200);

    const removeTimer = setTimeout(() => {
      setVisible(false);
      if (onFinished) onFinished();
    }, 1800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onFinished]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 bg-[#080808] z-[9999] flex flex-col items-center justify-center transition-opacity duration-700 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Rotating subtle gold ring */}
        <div className="w-32 h-32 rounded-full border border-[#d6ad60]/30 animate-spin absolute -top-8 -left-6 pointer-events-none" />

        <div className="w-14 h-14 rounded-full border border-[#d6ad60] bg-[#16130b] flex items-center justify-center text-[#d6ad60] font-serif font-bold text-2xl mb-4 shadow-xl shadow-[#d6ad60]/10 animate-pulse">
          A
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl tracking-[0.35em] text-[#d6ad60] font-bold animate-pulse">
          ANAGHA
        </h1>

        <span className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mt-2">
          Dumka • Jharkhand
        </span>
      </div>
    </div>
  );
}
