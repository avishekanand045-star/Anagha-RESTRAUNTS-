import { useState, FormEvent } from 'react';
import { X, Calendar as CalendarIcon, Users, Clock, MapPin, CheckCircle2, Phone, Sparkles, MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '2',
    date: new Date().toISOString().split('T')[0],
    time: '07:30 PM',
    seatingArea: 'main-ac',
    occasion: 'Casual Dining',
    specialRequest: ''
  });

  const [bookingId, setBookingId] = useState('');

  if (!isOpen) return null;

  const timeSlots = [
    '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM',
    '06:30 PM', '07:30 PM', '08:15 PM', '09:00 PM', '09:30 PM'
  ];

  const seatingOptions = [
    { id: 'main-ac', label: 'Main AC Dining Hall', desc: 'Central pleasant ambiance with soft music' },
    { id: 'family-cabin', label: 'Private Family Cabin', desc: 'Exclusive quiet zone for family groups' },
    { id: 'student-corner', label: 'Student / Friend Corner', desc: 'Spacious joint tables near University' },
    { id: 'celebration-zone', label: 'Birthday & Party Zone', desc: 'Custom seating setup for celebrations' }
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Generate random booking ID
    const randomId = 'ANG-' + Math.floor(100000 + Math.random() * 900000);
    setBookingId(randomId);
    setStep('success');
  };

  const handleWhatsAppShare = () => {
    const text = `*🍽️ TABLE RESERVATION CONFIRMATION - ANAGHA RESTAURANTS*\n` +
      `*Booking ID:* ${bookingId}\n` +
      `*Name:* ${formData.name}\n` +
      `*Guests:* ${formData.guests} Persons\n` +
      `*Date:* ${formData.date}\n` +
      `*Time:* ${formData.time}\n` +
      `*Seating:* ${seatingOptions.find(s => s.id === formData.seatingArea)?.label}\n` +
      `*Occasion:* ${formData.occasion}\n` +
      `*Special Request:* ${formData.specialRequest || 'None'}\n\n` +
      `_Location: Near SKM University Main Gate, Dumka_`;

    const url = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#121212] border border-[#d6ad60]/40 rounded-sm max-w-xl w-full overflow-hidden shadow-2xl shadow-black relative my-8 animate-scaleIn">
        {/* Header */}
        <div className="p-5 border-b border-stone-800 bg-[#161616] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#1e1a12] border border-[#d6ad60] flex items-center justify-center text-[#d6ad60]">
              <CalendarIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-white font-medium">Reserve a Table</h3>
              <p className="text-xs text-[#d6ad60]">ANAGHA RESTAURANTS • Dumka</p>
            </div>
          </div>
          <button
            onClick={() => {
              setStep('form');
              onClose();
            }}
            className="p-1.5 text-stone-400 hover:text-white rounded-sm hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Quick Location Alert */}
            <div className="p-3 bg-[#181818] border border-stone-800 rounded-sm flex items-start gap-2.5 text-xs text-stone-300">
              <MapPin className="w-4 h-4 text-[#d6ad60] shrink-0 mt-0.5" />
              <span>
                <strong>S K M University Main Gate, Dighi, Dumka</strong>. Tables are held for 15 minutes past your reserved time.
              </span>
            </div>

            {/* Guest Count & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1.5">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full bg-[#181818] border border-stone-700 text-sm text-white pl-9 pr-3 py-2.5 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((num) => (
                      <option key={num} value={num.toString()}>
                        {num} {num === 1 ? 'Guest (Solo)' : num === 2 ? 'Guests (Couple)' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1.5">
                  Reservation Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-[#181818] border border-stone-700 text-sm text-white px-3 py-2.5 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                  required
                />
              </div>
            </div>

            {/* Preferred Time Slot */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2">
                Select Preferred Time Slot
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setFormData({ ...formData, time: slot })}
                    className={`py-2 text-xs font-medium rounded-xs border transition-all ${
                      formData.time === slot
                        ? 'bg-[#d6ad60] text-black border-[#d6ad60] font-bold shadow'
                        : 'bg-[#181818] text-stone-300 border-stone-800 hover:border-[#d6ad60]/40'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Seating Preference */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2">
                Seating Area Preference
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {seatingOptions.map((opt) => (
                  <label
                    key={opt.id}
                    className={`p-3 rounded-sm border cursor-pointer flex flex-col justify-between transition-all ${
                      formData.seatingArea === opt.id
                        ? 'bg-[#1e1a12] border-[#d6ad60] text-white shadow-md'
                        : 'bg-[#181818] border-stone-800 text-stone-400 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{opt.label}</span>
                      <input
                        type="radio"
                        name="seatingArea"
                        checked={formData.seatingArea === opt.id}
                        onChange={() => setFormData({ ...formData, seatingArea: opt.id })}
                        className="accent-[#d6ad60]"
                      />
                    </div>
                    <span className="text-[11px] text-stone-400 mt-1">{opt.desc}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Avishek Anand"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#181818] border border-stone-700 text-sm text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 09296313293"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#181818] border border-stone-700 text-sm text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                />
              </div>
            </div>

            {/* Occasion & Special Requests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1">
                  Occasion
                </label>
                <select
                  value={formData.occasion}
                  onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                  className="w-full bg-[#181818] border border-stone-700 text-sm text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                >
                  <option value="Casual Dining">Casual Dining</option>
                  <option value="Birthday Celebration">Birthday Celebration</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="SKMU Student Meetup">SKMU Student Hangout</option>
                  <option value="Faculty / Business Dinner">Faculty / Business Dinner</option>
                  <option value="Family Gathering">Family Gathering</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1">
                  Special Notes / Diet
                </label>
                <input
                  type="text"
                  placeholder="e.g. Quiet booth, cake arrangement"
                  value={formData.specialRequest}
                  onChange={(e) => setFormData({ ...formData, specialRequest: e.target.value })}
                  className="w-full bg-[#181818] border border-stone-700 text-sm text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-[#d6ad60] hover:bg-[#f0d08a] text-black font-bold uppercase tracking-widest text-xs rounded-sm transition-all shadow-lg shadow-[#d6ad60]/20 flex items-center justify-center gap-2"
                id="submit-reservation-btn"
              >
                <Sparkles className="w-4 h-4" />
                <span>Confirm Instant Table Reservation</span>
              </button>
              <p className="text-center text-[10px] text-stone-500 mt-2">
                No advance booking fee required. Free cancellation anytime.
              </p>
            </div>
          </form>
        ) : (
          /* Confirmation Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border-2 border-emerald-500 text-emerald-400 mx-auto flex items-center justify-center shadow-lg shadow-emerald-900/30 animate-scaleIn">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-[#d6ad60] font-semibold">
                Reservation Confirmed
              </span>
              <h4 className="font-serif text-2xl text-white font-medium mt-1">
                We are looking forward to serving you!
              </h4>
              <div className="inline-block mt-3 px-4 py-1.5 bg-[#1a1710] border border-[#d6ad60]/40 text-[#f0d08a] font-mono text-sm font-bold rounded-sm">
                Booking ID: {bookingId}
              </div>
            </div>

            {/* Booking Details Card */}
            <div className="bg-[#181818] border border-stone-800 p-4 rounded-sm text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex justify-between border-b border-stone-800 pb-1.5">
                <span className="text-stone-400">Guest Name:</span>
                <span className="text-white font-medium">{formData.name}</span>
              </div>
              <div className="flex justify-between border-b border-stone-800 pb-1.5">
                <span className="text-stone-400">Date & Time:</span>
                <span className="text-[#d6ad60] font-medium">{formData.date} at {formData.time}</span>
              </div>
              <div className="flex justify-between border-b border-stone-800 pb-1.5">
                <span className="text-stone-400">Party Size:</span>
                <span className="text-white font-medium">{formData.guests} Guests</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Seating Area:</span>
                <span className="text-white font-medium">{seatingOptions.find(s => s.id === formData.seatingArea)?.label}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 max-w-md mx-auto">
              <button
                onClick={handleWhatsAppShare}
                className="w-full py-3 bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold uppercase tracking-wider text-xs rounded-sm transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Save / Confirm via WhatsApp</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="py-2.5 border border-[#d6ad60] text-[#d6ad60] font-semibold text-xs rounded-sm hover:bg-[#d6ad60] hover:text-black flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Restaurant</span>
                </a>

                <button
                  onClick={() => {
                    setStep('form');
                    onClose();
                  }}
                  className="py-2.5 border border-stone-700 text-stone-300 font-semibold text-xs rounded-sm hover:bg-stone-800 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
