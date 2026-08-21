import { useState, FormEvent } from 'react';
import { Sparkles, Star, Quote, CheckCircle, MessageSquarePlus, X, ThumbsUp } from 'lucide-react';
import { REVIEWS_DATA } from '../data/restaurantData';
import { ReviewItem } from '../types';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS_DATA);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    author: '',
    role: 'Dumka Foodie / SKMU Guest',
    rating: 5,
    dishRecommended: '',
    comment: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleAddReview = (e: FormEvent) => {
    e.preventDefault();
    if (!newReview.author || !newReview.comment) return;

    const createdItem: ReviewItem = {
      id: 'user-rev-' + Date.now(),
      author: newReview.author,
      role: newReview.role,
      rating: newReview.rating,
      comment: newReview.comment,
      dishRecommended: newReview.dishRecommended || 'Anagha Special',
      date: 'Just now',
      verified: true
    };

    setReviews([createdItem, ...reviews]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsModalOpen(false);
      setNewReview({
        author: '',
        role: 'Dumka Foodie / SKMU Guest',
        rating: 5,
        dishRecommended: '',
        comment: ''
      });
    }, 1500);
  };

  return (
    <section id="reviews" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#080808] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[#d6ad60] text-xs font-semibold tracking-[0.35em] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>What People Say</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-wide mb-3">
            Guest Reviews
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto font-light">
            Real feedback from diners around S K M University, Dighi, and Dumka city.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#d6ad60] to-transparent mx-auto mt-4" />
        </div>

        {/* Overall Rating Banner */}
        <div className="bg-[#121212] border border-[#2a261e] p-6 rounded-sm mb-12 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="text-4xl sm:text-5xl font-serif font-bold text-[#f0d08a]">
              4.9
            </div>
            <div>
              <div className="flex items-center gap-1 text-[#d6ad60]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-[#d6ad60]" />
                ))}
              </div>
              <div className="text-xs text-stone-300 font-medium mt-1">
                Outstanding Dining Experience
              </div>
              <div className="text-[11px] text-stone-500">Based on 27+ reviews on Google & Dineout</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2.5 bg-[#d6ad60] hover:bg-[#f0d08a] text-black font-semibold text-xs uppercase tracking-wider rounded-sm transition-all flex items-center gap-2 shadow-md"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
            <a
              href="https://www.google.com/maps/search/?api=1&query=ANAGHA+RESTAURANTS+Dumka+Jharkhand"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 border border-stone-700 text-stone-300 hover:text-white text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-[#d6ad60] transition-colors"
            >
              Google Reviews
            </a>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#131313] border border-[#262626] hover:border-[#d6ad60]/40 p-6 rounded-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg group relative"
            >
              <div>
                {/* Gold Stars */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#d6ad60]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#d6ad60]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-stone-500">{rev.date}</span>
                </div>

                <p className="text-stone-300 text-sm leading-relaxed mb-4 font-light italic">
                  "{rev.comment}"
                </p>

                {rev.dishRecommended && (
                  <div className="inline-block text-[11px] bg-[#1a1710] border border-[#d6ad60]/30 text-[#f0d08a] px-2.5 py-1 rounded-xs mb-4">
                    ❤️ Recommended: {rev.dishRecommended}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                <div>
                  <strong className="text-white text-sm font-serif block group-hover:text-[#f0d08a] transition-colors">
                    {rev.author}
                  </strong>
                  {rev.role && (
                    <span className="text-[11px] text-stone-400 block">{rev.role}</span>
                  )}
                </div>

                {rev.verified && (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
                    <CheckCircle className="w-3.5 h-3.5" /> Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#d6ad60]/40 rounded-sm max-w-md w-full p-6 shadow-2xl animate-scaleIn">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-4">
              <h3 className="font-serif text-lg text-white font-medium">Leave Your Feedback</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-stone-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-serif text-xl text-white">Thank You for Your Review!</h4>
                <p className="text-stone-400 text-xs">
                  Your feedback helps us continuously elevate our royal dining standards in Dumka.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs text-stone-400 uppercase tracking-wider mb-1">
                    Your Rating
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setNewReview({ ...newReview, rating: s })}
                        className="p-1 text-stone-600 hover:text-[#d6ad60] transition-colors"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            s <= newReview.rating
                              ? 'text-[#d6ad60] fill-[#d6ad60]'
                              : 'text-stone-700'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs text-stone-300 ml-2 font-mono">
                      {newReview.rating} of 5 Stars
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-stone-400 uppercase tracking-wider mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Verma"
                    value={newReview.author}
                    onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                    className="w-full bg-[#181818] border border-stone-700 text-xs text-white p-2.5 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-400 uppercase tracking-wider mb-1">
                    Favourite Dish Ordered
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Butter Chicken, Paneer Tikka"
                    value={newReview.dishRecommended}
                    onChange={(e) =>
                      setNewReview({ ...newReview, dishRecommended: e.target.value })
                    }
                    className="w-full bg-[#181818] border border-stone-700 text-xs text-white p-2.5 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-400 uppercase tracking-wider mb-1">
                    Your Review *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Share your experience about the taste, ambiance, and service near S K M University..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="w-full bg-[#181818] border border-stone-700 text-xs text-white p-2.5 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#d6ad60] hover:bg-[#f0d08a] text-black font-bold uppercase tracking-wider text-xs rounded-sm transition-all"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
