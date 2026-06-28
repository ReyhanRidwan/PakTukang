import { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data';
import { Maximize2, X, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    'Semua',
    'Bangun Rumah',
    'Renovasi Rumah',
    'Cat Rumah',
    'Plafon',
    'Kitchen Set',
    'Interior',
    'Listrik',
    'Service AC',
  ];

  const filteredItems = selectedCategory === 'Semua'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === selectedCategory);

  const openLightbox = (id: number) => {
    const index = PORTFOLIO_ITEMS.findIndex(item => item.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === 0 ? PORTFOLIO_ITEMS.length - 1 : prev! - 1));
    }
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === PORTFOLIO_ITEMS.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12" id="portfolio-header">
          <div className="inline-flex items-center space-x-2 bg-orange-50 border border-orange-200/40 px-3 py-1 rounded-full text-[#F28C28] text-xs font-semibold uppercase tracking-wider">
            <span>Portfolio Proyek</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Dokumentasi Proyek Real Paktukang
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Hasil pengerjaan tim konstruksi kami di lapangan dengan kualitas pengerjaan rapi, presisi, dan material bermutu tinggi di wilayah Jawa Timur.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" id="portfolio-filters">
          {categories.map((category) => (
            <button
              key={category}
              id={`filter-btn-${category.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid of items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="portfolio-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`portfolio-card-${item.id}`}
              className="group bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-350 cursor-pointer flex flex-col h-full text-left"
              onClick={() => openLightbox(item.id)}
            >
              {/* Image box */}
              <div className="relative h-64 overflow-hidden bg-slate-200">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Category tag */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm">
                  <span className="text-[10px] font-black uppercase text-slate-800 tracking-wider">
                    {item.category}
                  </span>
                </div>

                {/* Hover overlay icons */}
                <div className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-[#F28C28] text-white p-3.5 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Maximize2 size={20} />
                  </div>
                </div>
              </div>

              {/* Text body */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#F28C28] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/50 flex items-center justify-between text-[11px] text-slate-400 font-bold">
                  <span className="flex items-center gap-1 text-slate-500">
                    <CheckCircle2 size={13} className="text-[#F28C28]" /> PT Paktukang
                  </span>
                  <span>Jawa Timur</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state if category has no projects */}
        {filteredItems.length === 0 && (
          <div className="py-12 text-center text-slate-400 font-medium">
            Belum ada dokumentasi untuk kategori ini.
          </div>
        )}

      </div>

      {/* --- LIGHTBOX MODAL --- */}
      {lightboxIndex !== null && (
        <div
          id="portfolio-lightbox"
          className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-between items-center py-6 px-4"
        >
          {/* Top Control Bar */}
          <div className="w-full max-w-5xl flex justify-between items-center text-white">
            <span className="text-xs sm:text-sm font-mono tracking-widest uppercase">
              Proyek {lightboxIndex + 1} dari {PORTFOLIO_ITEMS.length}
            </span>
            <button
              onClick={closeLightbox}
              className="text-slate-300 hover:text-white p-2 bg-slate-800/50 hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
            >
              <X size={24} />
            </button>
          </div>

          {/* Main Frame with navigation buttons */}
          <div className="w-full max-w-5xl flex items-center justify-between gap-4 flex-grow my-4">
            
            {/* Prev Button */}
            <button
              onClick={prevImage}
              className="text-slate-300 hover:text-white p-3 bg-slate-800/50 hover:bg-slate-800 rounded-full transition-colors cursor-pointer shrink-0"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Central image container */}
            <div className="max-h-[60vh] sm:max-h-[70vh] max-w-full flex items-center justify-center">
              <img
                src={PORTFOLIO_ITEMS[lightboxIndex].imageUrl}
                alt={PORTFOLIO_ITEMS[lightboxIndex].title}
                className="max-h-full max-w-full object-contain rounded-lg shadow-2xl border border-slate-800"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={nextImage}
              className="text-slate-300 hover:text-white p-3 bg-slate-800/50 hover:bg-slate-800 rounded-full transition-colors cursor-pointer shrink-0"
            >
              <ChevronRight size={24} />
            </button>

          </div>

          {/* Bottom Caption bar */}
          <div className="w-full max-w-3xl text-center text-white space-y-2 bg-slate-900/60 p-5 rounded-2xl border border-slate-800 backdrop-blur-md">
            <div className="inline-block bg-[#F28C28] text-white font-black text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full mb-1">
              {PORTFOLIO_ITEMS[lightboxIndex].category}
            </div>
            <h4 className="text-lg font-bold font-sans">
              {PORTFOLIO_ITEMS[lightboxIndex].title}
            </h4>
            <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
              {PORTFOLIO_ITEMS[lightboxIndex].description}
            </p>
          </div>

        </div>
      )}

    </section>
  );
}
