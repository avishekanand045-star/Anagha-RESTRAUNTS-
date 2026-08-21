import { useState } from 'react';
import { Star, ShieldCheck, HeartHandshake, Users, Sparkles, Utensils, CheckCircle2, Award } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface AboutSectionProps {
  onOpenReservation: () => void;
}

export default function AboutSection({ onOpenReservation }: AboutSectionProps) {
  const [activeTab, setActiveTab] = useState<'experience' | 'kitchen' | 'hospitality'>('experience');

  const tabContents = {
    experience: {
      title: 'Comfort, Class & Contemporary Royalty',
      description: 'Our interiors blend refined golden warmth with chilled air conditioning and soothing acoustics. Whether you are catching up over coffee after university lectures or hosting an evening family banquet, ANAGHA offers dedicated private cabins and open seating.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
      points: [
        'Spacious centralized AC dining hall with ambient royal lighting',
        'Private family cabins & quiet discussion corners for faculty and students',
        'Fast complimentary high-speed Wi-Fi and power sockets',
        'Impeccable table setting and sanitization standards'
      ]
    },
    kitchen: {
      title: 'Authentic Charcoal Tandoor & Slow Dum Cooking',
      description: 'Our culinary master chefs bring decades of expertise from Lucknow and Delhi. Every curry starts from fresh stone-ground spices, pure desi ghee, and high quality meats and farm-fresh paneer.',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
      points: [
        'Clay tandoor fired with natural wood charcoal for authentic smokiness',
        'Strict segregation of 100% Pure Veg and Non-Veg preparation stations',
        'Handpicked saffron, whole garam masalas, and zero artificial preservatives',
        'Fresh daily batches of Mughlai gravies, marinades, and dum biryani'
      ]
    },
    hospitality: {
      title: 'Dumka’s Warmest Table for Friends & Families',
      description: 'We take pride in warm Jharkhandi hospitality combined with professional fine-dining service. From quick student thalis between classes to lavish celebratory multicourse dinners, every guest is treated like royalty.',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
      points: [
        'Prompt, attentive, and courteous staff dedicated to your comfort',
        'Customized spice level adjustment according to your palate',
        'Pre-ordering for student groups and faculty lunch meetings',
        'Celebration decor & cake arrangement assistance for birthdays'
      ]
    }
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0c0c0c] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#d6ad60] text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Welcome to ANAGHA</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-wide mb-4">
            Good Food. Good Moments.
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#d6ad60] to-transparent mx-auto" />
        </div>

        {/* Main 2-Column Grid from original design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left Column: Rich Photo with Gold Shadow */}
          <div className="lg:col-span-6">
            <div className="relative group">
              {/* Outer decorative gold frame */}
              <div className="absolute -inset-2 rounded-sm bg-gradient-to-r from-[#d6ad60]/30 to-transparent blur-sm group-hover:from-[#d6ad60]/50 transition-all opacity-70" />
              
              <div className="relative rounded-sm overflow-hidden border border-[#d6ad60]/30 bg-[#141414] shadow-2xl shadow-black/80">
                <img
                  src={tabContents[activeTab].image}
                  alt="ANAGHA Restaurants Ambiance"
                  className="w-full h-[420px] sm:h-[480px] object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Floating badge inside image */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#0a0a0a]/90 backdrop-blur-md border border-[#d6ad60]/30 p-4 rounded-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[#d6ad60] text-xs uppercase tracking-wider font-semibold block">
                        Landmark Location
                      </span>
                      <strong className="text-white text-sm sm:text-base font-serif">
                        S K M University Main Gate, Dighi, Dumka
                      </strong>
                    </div>
                    <div className="hidden sm:block text-right">
                      <span className="text-emerald-400 text-xs font-bold block">🟢 Dining & Takeaway</span>
                      <span className="text-stone-400 text-xs">Call: 09296313293</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: About Text & Info Cards */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-serif text-2xl sm:text-4xl text-white font-medium leading-tight">
              Made for memorable meals.
            </h3>

            <p className="text-stone-300 leading-relaxed font-light text-base">
              Welcome to <strong className="text-[#f0d08a] font-normal">ANAGHA RESTAURANTS</strong> — a destination for delicious food, comfortable dining, and memorable moments in Dumka.
            </p>

            <p className="text-stone-400 leading-relaxed font-light text-sm sm:text-base">
              Conveniently located near the main gate of S K M University, ANAGHA is a perfect place to meet friends, enjoy an authentic meal, and spend quality time together in a relaxed and luxurious atmosphere.
            </p>

            {/* Key 4 Info Cards from user template */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3.5 bg-[#121212] border border-[#2a261d] rounded-sm hover:border-[#d6ad60]/50 transition-colors">
                <span className="text-[#d6ad60] text-[11px] font-semibold tracking-wider block uppercase">
                  Rating
                </span>
                <strong className="text-white font-serif text-lg block mt-1">
                  ★ 4.9 / 5
                </strong>
                <span className="text-[10px] text-stone-500">Google Verified</span>
              </div>

              <div className="p-3.5 bg-[#121212] border border-[#2a261d] rounded-sm hover:border-[#d6ad60]/50 transition-colors">
                <span className="text-[#d6ad60] text-[11px] font-semibold tracking-wider block uppercase">
                  Reviews
                </span>
                <strong className="text-white font-serif text-lg block mt-1">
                  27+ Reviews
                </strong>
                <span className="text-[10px] text-stone-500">Dumka Foodies</span>
              </div>

              <div className="p-3.5 bg-[#121212] border border-[#2a261d] rounded-sm hover:border-[#d6ad60]/50 transition-colors">
                <span className="text-[#d6ad60] text-[11px] font-semibold tracking-wider block uppercase">
                  Price
                </span>
                <strong className="text-white font-serif text-lg block mt-1">
                  ₹99 – ₹599
                </strong>
                <span className="text-[10px] text-stone-500">Pocket Friendly</span>
              </div>

              <div className="p-3.5 bg-[#121212] border border-[#2a261d] rounded-sm hover:border-[#d6ad60]/50 transition-colors">
                <span className="text-[#d6ad60] text-[11px] font-semibold tracking-wider block uppercase">
                  Status
                </span>
                <strong className="text-emerald-400 font-serif text-lg block mt-1">
                  Open
                </strong>
                <span className="text-[10px] text-stone-500">Till 10:00 PM</span>
              </div>
            </div>

            {/* Interactive Experience Pillars */}
            <div className="pt-4 border-t border-stone-800">
              <div className="flex gap-2 p-1 bg-[#151515] rounded-sm border border-stone-800 mb-4 overflow-x-auto">
                <button
                  onClick={() => setActiveTab('experience')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-all whitespace-nowrap ${
                    activeTab === 'experience'
                      ? 'bg-[#d6ad60] text-black font-semibold shadow'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Ambiance
                </button>
                <button
                  onClick={() => setActiveTab('kitchen')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-all whitespace-nowrap ${
                    activeTab === 'kitchen'
                      ? 'bg-[#d6ad60] text-black font-semibold shadow'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Kitchen & Spices
                </button>
                <button
                  onClick={() => setActiveTab('hospitality')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-all whitespace-nowrap ${
                    activeTab === 'hospitality'
                      ? 'bg-[#d6ad60] text-black font-semibold shadow'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Hospitality
                </button>
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-medium text-sm text-[#f0d08a]">
                  {tabContents[activeTab].title}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300">
                  {tabContents[activeTab].points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#d6ad60] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
