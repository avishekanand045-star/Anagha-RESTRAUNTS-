import { useState, useMemo } from 'react';
import { Search, Sparkles, Flame, Plus, Minus, Check, Star, Info, Utensils, Heart, Filter } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';
import { MenuItem, DietaryType } from '../types';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  getItemQuantity: (itemId: string) => number;
  onOpenCart: () => void;
}

export default function MenuSection({
  onAddToCart,
  onUpdateQuantity,
  getItemQuantity,
  onOpenCart
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg' | 'chef-special' | 'bestseller'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  // Filtered Menu Items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category check
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      // Dietary / Special Filter
      if (dietaryFilter === 'veg' && item.dietary !== 'veg') return false;
      if (dietaryFilter === 'non-veg' && item.dietary !== 'non-veg') return false;
      if (dietaryFilter === 'chef-special' && !item.isChefSpecial) return false;
      if (dietaryFilter === 'bestseller' && !item.isBestseller) return false;

      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesHindi = item.hindiName?.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesTag = item.tags?.some(t => t.toLowerCase().includes(query));
        if (!matchesName && !matchesHindi && !matchesDesc && !matchesTag) return false;
      }

      return true;
    });
  }, [activeCategory, dietaryFilter, searchQuery]);

  return (
    <section id="menu" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#080808] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Title matching user's template */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[#d6ad60] text-xs font-semibold tracking-[0.35em] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Selection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-wide mb-3">
            Menu Highlights
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto font-light">
            Indulge in freshly prepared charcoal delicacies, slow-cooked royal gravies, and student-friendly combos.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#d6ad60] to-transparent mx-auto mt-4" />
        </div>

        {/* Quick Highlights Summary Row (Directly honoring user's 5 exact original items) */}
        <div className="bg-[#111] border border-[#262626] rounded-sm p-6 mb-12 max-w-4xl mx-auto shadow-2xl">
          <div className="text-xs uppercase tracking-widest text-[#d6ad60] font-semibold mb-4 text-center">
            ★ Popular Quick Picks from Our Kitchen
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 text-center">
            <div className="p-3 bg-[#181818] border border-stone-800 rounded-sm hover:border-[#d6ad60]/40 transition-colors">
              <div className="text-xs text-stone-400">Signature Starter</div>
              <div className="font-serif text-white font-medium text-sm mt-1">Chef Selected</div>
              <div className="text-[#d6ad60] font-bold text-base mt-1">₹149</div>
            </div>
            <div className="p-3 bg-[#181818] border border-stone-800 rounded-sm hover:border-[#d6ad60]/40 transition-colors">
              <div className="text-xs text-stone-400">Special Main Course</div>
              <div className="font-serif text-white font-medium text-sm mt-1">Rich Flavours</div>
              <div className="text-[#d6ad60] font-bold text-base mt-1">₹249</div>
            </div>
            <div className="p-3 bg-[#181818] border border-stone-800 rounded-sm hover:border-[#d6ad60]/40 transition-colors">
              <div className="text-xs text-stone-400">Restaurant Special</div>
              <div className="font-serif text-white font-medium text-sm mt-1">Guest Favourite</div>
              <div className="text-[#d6ad60] font-bold text-base mt-1">₹299</div>
            </div>
            <div className="p-3 bg-[#181818] border border-stone-800 rounded-sm hover:border-[#d6ad60]/40 transition-colors">
              <div className="text-xs text-stone-400">Family Meal</div>
              <div className="font-serif text-white font-medium text-sm mt-1">Feast for Sharing</div>
              <div className="text-[#d6ad60] font-bold text-base mt-1">₹499</div>
            </div>
            <div className="p-3 bg-[#181818] border border-stone-800 rounded-sm hover:border-[#d6ad60]/40 transition-colors">
              <div className="text-xs text-stone-400">Dessert & Sweets</div>
              <div className="font-serif text-white font-medium text-sm mt-1">Sweet Ending</div>
              <div className="text-[#d6ad60] font-bold text-base mt-1">₹99</div>
            </div>
          </div>
        </div>

        {/* Search Bar & Dietary Filter Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-[#101010] p-4 rounded-sm border border-stone-800">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dish, biryani, paneer..."
              className="w-full bg-[#181818] border border-stone-700 text-sm text-white pl-10 pr-4 py-2.5 rounded-sm focus:outline-none focus:border-[#d6ad60] placeholder-stone-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {/* Dietary Filters */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-start md:justify-end">
            <button
              onClick={() => setDietaryFilter('all')}
              className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all ${
                dietaryFilter === 'all'
                  ? 'bg-[#d6ad60] text-black font-semibold'
                  : 'bg-[#181818] text-stone-300 hover:bg-stone-800'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setDietaryFilter('veg')}
              className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all flex items-center gap-1.5 ${
                dietaryFilter === 'veg'
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'bg-[#181818] text-emerald-400 hover:bg-stone-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Pure Veg
            </button>
            <button
              onClick={() => setDietaryFilter('non-veg')}
              className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all flex items-center gap-1.5 ${
                dietaryFilter === 'non-veg'
                  ? 'bg-rose-700 text-white font-semibold'
                  : 'bg-[#181818] text-rose-400 hover:bg-stone-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Non-Veg
            </button>
            <button
              onClick={() => setDietaryFilter('chef-special')}
              className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all flex items-center gap-1 ${
                dietaryFilter === 'chef-special'
                  ? 'bg-amber-600 text-white font-semibold'
                  : 'bg-[#181818] text-amber-300 hover:bg-stone-800'
              }`}
            >
              <Star className="w-3 h-3 fill-amber-300" />
              Chef Special
            </button>
            <button
              onClick={() => setDietaryFilter('bestseller')}
              className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all flex items-center gap-1 ${
                dietaryFilter === 'bestseller'
                  ? 'bg-orange-600 text-white font-semibold'
                  : 'bg-[#181818] text-orange-400 hover:bg-stone-800'
              }`}
            >
              <Flame className="w-3 h-3 fill-orange-400" />
              Bestseller
            </button>
          </div>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-sm text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-2 border ${
                  isActive
                    ? 'bg-[#d6ad60] text-black border-[#d6ad60] font-bold shadow-md shadow-[#d6ad60]/10'
                    : 'bg-[#141414] text-stone-300 border-stone-800 hover:border-[#d6ad60]/40 hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#111] border border-stone-800 rounded-sm">
            <Utensils className="w-10 h-10 text-stone-600 mx-auto mb-3" />
            <h3 className="text-lg font-serif text-white mb-1">No Dishes Found</h3>
            <p className="text-stone-400 text-xs mb-4">
              Try adjusting your search query or dietary filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
                setActiveCategory('all');
              }}
              className="px-4 py-2 bg-[#d6ad60] text-black text-xs font-semibold uppercase tracking-wider rounded-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((dish) => {
              const qty = getItemQuantity(dish.id);
              return (
                <div
                  key={dish.id}
                  className="bg-[#121212] border border-[#242424] hover:border-[#d6ad60]/40 transition-all duration-300 rounded-sm overflow-hidden flex flex-col justify-between group shadow-xl hover:shadow-2xl"
                >
                  <div>
                    {/* Dish Image Container */}
                    <div className="relative h-48 overflow-hidden bg-[#181818]">
                      {dish.image ? (
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#1a1a1a] text-stone-600">
                          <Utensils className="w-8 h-8" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span
                          className={`w-5 h-5 rounded-xs border flex items-center justify-center bg-black/70 backdrop-blur-sm ${
                            dish.dietary === 'veg'
                              ? 'border-emerald-500 text-emerald-400'
                              : 'border-rose-500 text-rose-500'
                          }`}
                          title={dish.dietary === 'veg' ? '100% Vegetarian' : 'Non-Vegetarian'}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              dish.dietary === 'veg' ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                        </span>

                        {dish.isBestseller && (
                          <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase tracking-wider bg-orange-600/90 text-white backdrop-blur-sm flex items-center gap-1 shadow">
                            <Flame className="w-3 h-3 fill-white" /> Bestseller
                          </span>
                        )}

                        {dish.isChefSpecial && (
                          <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase tracking-wider bg-[#d6ad60] text-black backdrop-blur-sm flex items-center gap-1 shadow">
                            <Star className="w-3 h-3 fill-black" /> Chef Special
                          </span>
                        )}
                      </div>

                      {/* Price Tag Overlay */}
                      <div className="absolute bottom-3 right-3 bg-[#0a0a0a]/90 backdrop-blur-md border border-[#d6ad60]/50 px-3 py-1 rounded-sm text-[#f0d08a] font-serif font-bold text-lg shadow-lg">
                        ₹{dish.price}
                      </div>

                      {/* Portion info */}
                      {dish.portionSize && (
                        <div className="absolute bottom-3 left-3 text-[11px] text-stone-300 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-xs">
                          {dish.portionSize}
                        </div>
                      )}
                    </div>

                    {/* Dish Info Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-serif text-lg text-white font-medium group-hover:text-[#f0d08a] transition-colors leading-snug">
                          {dish.name}
                        </h3>
                      </div>

                      {dish.hindiName && (
                        <div className="text-xs text-[#d6ad60]/80 font-normal mb-2">
                          {dish.hindiName}
                        </div>
                      )}

                      <p className="text-stone-400 text-xs leading-relaxed line-clamp-2 mb-3">
                        {dish.description}
                      </p>

                      {/* Tags */}
                      {dish.tags && dish.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {dish.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] px-2 py-0.5 bg-[#1a1a1a] text-stone-400 border border-stone-800 rounded-xs"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Add to Order / Quantity Controls Footer */}
                  <div className="p-4 pt-0 border-t border-stone-800/60 mt-auto flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedDish(dish)}
                      className="text-xs text-stone-400 hover:text-[#d6ad60] flex items-center gap-1 underline underline-offset-4"
                    >
                      <Info className="w-3 h-3" /> Details
                    </button>

                    {qty > 0 ? (
                      <div className="flex items-center gap-2 bg-[#1b1710] border border-[#d6ad60] px-2 py-1 rounded-sm">
                        <button
                          onClick={() => onUpdateQuantity(dish.id, -1)}
                          className="w-6 h-6 rounded-xs bg-stone-800 text-white hover:bg-stone-700 flex items-center justify-center transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-[#f0d08a] w-4 text-center">
                          {qty}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(dish.id, 1)}
                          className="w-6 h-6 rounded-xs bg-[#d6ad60] text-black hover:bg-[#f0d08a] flex items-center justify-center font-bold transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => onAddToCart(dish)}
                        className="px-3.5 py-1.5 bg-[#1a1710] hover:bg-[#d6ad60] text-[#f0d08a] hover:text-black border border-[#d6ad60]/50 hover:border-[#d6ad60] text-xs font-semibold uppercase tracking-wider rounded-sm transition-all flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Order</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* View Cart / Floating summary trigger */}
        <div className="mt-14 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-[#141414] border border-[#d6ad60]/30 p-4 sm:px-8 rounded-sm shadow-xl">
            <div className="text-left">
              <div className="text-xs uppercase tracking-widest text-[#d6ad60] font-semibold">
                Table Order & Takeaway Planner
              </div>
              <div className="text-sm text-stone-300 mt-0.5">
                Calculate your food bill and place your order directly via WhatsApp or Phone.
              </div>
            </div>
            <button
              onClick={onOpenCart}
              className="px-6 py-2.5 bg-[#d6ad60] hover:bg-[#f0d08a] text-black font-bold uppercase tracking-wider text-xs rounded-sm transition-all flex items-center gap-2 whitespace-nowrap shadow-md"
            >
              <span>View Table Order</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dish Quick Details Modal */}
      {selectedDish && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#d6ad60]/40 rounded-sm max-w-lg w-full overflow-hidden shadow-2xl animate-scaleIn">
            <div className="relative h-56 bg-stone-900">
              <img
                src={selectedDish.image}
                alt={selectedDish.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/80 text-stone-300 hover:text-white flex items-center justify-center"
              >
                ✕
              </button>
              <div className="absolute bottom-3 left-3 bg-[#d6ad60] text-black text-sm font-serif font-bold px-3 py-1 rounded-sm">
                ₹{selectedDish.price}
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-2xl font-serif text-white font-medium">
                  {selectedDish.name}
                </h3>
                {selectedDish.hindiName && (
                  <p className="text-sm text-[#d6ad60]">{selectedDish.hindiName}</p>
                )}
              </div>

              <p className="text-stone-300 text-sm leading-relaxed">
                {selectedDish.description}
              </p>

              <div className="grid grid-cols-2 gap-3 py-3 border-y border-stone-800 text-xs">
                <div>
                  <span className="text-stone-500 block">Dietary Preference</span>
                  <span className="text-white font-medium capitalize">
                    {selectedDish.dietary === 'veg' ? '🟢 100% Pure Vegetarian' : '🔴 Non-Vegetarian'}
                  </span>
                </div>
                <div>
                  <span className="text-stone-500 block">Portion / Serving</span>
                  <span className="text-white font-medium">{selectedDish.portionSize || 'Regular Serving'}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setSelectedDish(null)}
                  className="text-xs text-stone-400 hover:text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onAddToCart(selectedDish);
                    setSelectedDish(null);
                  }}
                  className="px-6 py-2.5 bg-[#d6ad60] text-black font-bold uppercase tracking-wider text-xs rounded-sm hover:bg-[#f0d08a]"
                >
                  + Add to Table Bill (₹{selectedDish.price})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
