import { MapPin, Clock, Compass, Phone, Navigation, CheckCircle2, Car, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function LocationHoursSection() {
  const todayIndex = new Date().getDay(); // 0 is Sunday, 1 is Monday...
  // Map index: Sunday=6 in array, Monday=0, Tuesday=1...
  const currentDayName = [
    'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
  ][todayIndex];

  return (
    <section id="location" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0d0d0d] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-[#d6ad60] text-xs font-semibold tracking-[0.35em] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Find Us</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-wide mb-3">
            Visit ANAGHA
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto font-light">
            Conveniently situated right at the main entrance gate of S K M University in Dighi, Dumka.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#d6ad60] to-transparent mx-auto mt-4" />
        </div>

        {/* 2-Column Location & Map Layout from original design */}
        <div className="max-w-5xl mx-auto bg-[#121212] border border-[#292929] rounded-sm overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 mb-12">
          {/* Left Column: Address, Hours & Contacts */}
          <div className="lg:col-span-6 p-8 sm:p-10 space-y-6 flex flex-col justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#d6ad60] font-semibold block mb-1">
                Landmark & Address
              </span>
              <h3 className="font-serif text-3xl text-white font-medium mb-4">
                We're here.
              </h3>

              <div className="space-y-3 text-stone-300 text-sm leading-relaxed mb-6 font-light">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-[#d6ad60] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-serif">S K M UNIVERSITY</strong>
                    <span>Near Main Gate, Dighi,</span><br />
                    <span>Dumka, Jharkhand 814110</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2">
                  <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-stone-400 block text-xs">Today's Schedule ({currentDayName})</span>
                    <strong className="text-white block font-medium">Open 11:00 AM – 10:00 PM</strong>
                    <span className="text-emerald-400 text-xs font-semibold">🟢 Dine-in & Takeaway Open Now</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2">
                  <Phone className="w-5 h-5 text-[#d6ad60] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-stone-400 block text-xs">Direct Line / Reservations</span>
                    <a
                      href={`tel:${RESTAURANT_INFO.phone}`}
                      className="text-[#f0d08a] font-mono font-bold hover:underline"
                    >
                      {RESTAURANT_INFO.formattedPhone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Landmark Highlights */}
              <div className="grid grid-cols-2 gap-2 p-3 bg-[#181818] border border-stone-800 rounded-sm text-xs text-stone-300 mb-6">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#d6ad60]" />
                  <span>2 min from SKMU Gate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-[#d6ad60]" />
                  <span>Parking Space Available</span>
                </div>
              </div>
            </div>

            {/* Google Maps Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={RESTAURANT_INFO.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#d6ad60] hover:bg-[#f0d08a] text-black font-bold uppercase tracking-wider text-xs rounded-sm transition-all flex items-center gap-2 shadow-lg shadow-[#d6ad60]/20"
                id="location-maps-btn"
              >
                <Compass className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=ANAGHA+RESTAURANTS+Dighi+Dumka+Jharkhand`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 border border-stone-700 hover:border-[#d6ad60] text-stone-300 hover:text-white font-medium uppercase tracking-wider text-xs rounded-sm transition-all flex items-center gap-2"
              >
                <Navigation className="w-4 h-4 text-[#d6ad60]" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Styled Map Box matching user template */}
          <div className="lg:col-span-6 min-h-[360px] bg-[#1a1a1a] relative flex items-center justify-center border-t lg:border-t-0 lg:border-l border-stone-800 overflow-hidden group">
            {/* Background image & subtle dark map styling */}
            <div
              className="absolute inset-0 bg-cover bg-center filter brightness-75 contrast-125 group-hover:scale-105 transition-transform duration-700"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=900&q=80')`
              }}
            />

            <div className="relative z-10 text-center p-8 bg-black/80 backdrop-blur-md border border-[#d6ad60]/40 rounded-sm max-w-xs shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-[#1e1a12] border border-[#d6ad60] flex items-center justify-center text-[#d6ad60] mx-auto mb-3">
                <MapPin className="w-6 h-6 animate-bounce" />
              </div>
              <h4 className="font-serif text-white text-lg font-medium">
                ANAGHA RESTAURANTS
              </h4>
              <p className="text-stone-300 text-xs mt-1 mb-4">
                S K M University Main Gate, Dighi, Dumka
              </p>
              <a
                href={RESTAURANT_INFO.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2.5 bg-[#d6ad60] hover:bg-[#f0d08a] text-black font-bold uppercase tracking-wider text-xs rounded-xs shadow-md transition-all"
              >
                VIEW LOCATION
              </a>
            </div>
          </div>
        </div>

        {/* Weekly Opening Hours Grid */}
        <div className="max-w-4xl mx-auto bg-[#101010] border border-stone-800 p-6 rounded-sm">
          <h4 className="font-serif text-white text-base font-medium mb-4 text-center">
            Weekly Dining Hours
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 text-center text-xs">
            {RESTAURANT_INFO.hours.map((schedule) => {
              const isToday = schedule.day.toLowerCase() === currentDayName.toLowerCase();
              return (
                <div
                  key={schedule.day}
                  className={`p-3 rounded-xs border transition-all ${
                    isToday
                      ? 'bg-[#1e1a12] border-[#d6ad60] text-white shadow-md'
                      : 'bg-[#161616] border-stone-800/80 text-stone-400'
                  }`}
                >
                  <span className={`font-semibold block ${isToday ? 'text-[#d6ad60]' : 'text-stone-300'}`}>
                    {schedule.day.slice(0, 3)}
                  </span>
                  <span className="text-[11px] block mt-1 text-stone-300">{schedule.open}</span>
                  <span className="text-[11px] block text-stone-400">to {schedule.close}</span>
                  {isToday && (
                    <span className="text-[9px] uppercase font-bold text-emerald-400 block mt-1">
                      Today
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
