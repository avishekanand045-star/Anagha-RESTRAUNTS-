import { useState, MouseEvent } from 'react';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/restaurantData';
import { GalleryPhoto } from '../types';

export default function GallerySection() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'ambiance' | 'food' | 'celebration' | 'desserts'>('all');

  const filteredPhotos = GALLERY_PHOTOS.filter(
    (photo) => filter === 'all' || photo.category === filter
  );

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((prev) => (prev! > 0 ? prev! - 1 : filteredPhotos.length - 1));
    }
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((prev) => (prev! < filteredPhotos.length - 1 ? prev! + 1 : 0));
    }
  };

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0c0c0c] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[#d6ad60] text-xs font-semibold tracking-[0.35em] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The ANAGHA Experience</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-wide mb-3">
            Visual Gallery
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto font-light">
            Take a visual tour through our ambient dining halls, sizzling tandoori grills, and festive celebrations.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#d6ad60] to-transparent mx-auto mt-4" />
        </div>

        {/* Gallery Filters */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'ambiance', label: 'Dining Ambiance' },
            { id: 'food', label: 'Royal Delicacies' },
            { id: 'celebration', label: 'Parties & Events' },
            { id: 'desserts', label: 'Desserts & Drinks' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-sm transition-all whitespace-nowrap border ${
                filter === tab.id
                  ? 'bg-[#d6ad60] text-black border-[#d6ad60] font-bold shadow'
                  : 'bg-[#151515] text-stone-400 border-stone-800 hover:border-stone-700 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhotoIndex(index)}
              className="relative h-72 sm:h-80 rounded-sm overflow-hidden bg-[#181818] border border-stone-800/80 group cursor-pointer shadow-lg hover:border-[#d6ad60]/50 transition-all duration-300"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Overlay Content */}
              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="self-end">
                  <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-[#d6ad60]/40 text-[#d6ad60] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#d6ad60] font-semibold block mb-1">
                    {photo.category}
                  </span>
                  <h4 className="font-serif text-white text-lg font-medium group-hover:text-[#f0d08a] transition-colors">
                    {photo.title}
                  </h4>
                  {photo.description && (
                    <p className="text-stone-300 text-xs line-clamp-1 mt-0.5 opacity-90">
                      {photo.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedPhotoIndex !== null && filteredPhotos[selectedPhotoIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <button
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-[#d6ad60] text-white hover:text-black border border-stone-700 transition-all z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-[#d6ad60] text-white hover:text-black border border-stone-700 transition-all z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full bg-[#121212] border border-[#d6ad60]/40 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[70vh] bg-black flex items-center justify-center">
              <img
                src={filteredPhotos[selectedPhotoIndex].imageUrl}
                alt={filteredPhotos[selectedPhotoIndex].title}
                className="max-h-[70vh] w-auto object-contain mx-auto"
              />
            </div>
            <div className="p-5 bg-[#161616] border-t border-stone-800 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#d6ad60] font-semibold">
                  {filteredPhotos[selectedPhotoIndex].category}
                </span>
                <h4 className="font-serif text-white text-lg font-medium">
                  {filteredPhotos[selectedPhotoIndex].title}
                </h4>
                {filteredPhotos[selectedPhotoIndex].description && (
                  <p className="text-stone-400 text-xs mt-0.5">
                    {filteredPhotos[selectedPhotoIndex].description}
                  </p>
                )}
              </div>
              <div className="text-xs text-stone-500 font-mono">
                {selectedPhotoIndex + 1} / {filteredPhotos.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
