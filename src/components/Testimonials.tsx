import { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimoni" className="py-20 bg-slate-50 overflow-hidden relative border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16" id="testimonials-header">
          <div className="inline-flex items-center space-x-2 bg-orange-50 border border-orange-200/40 px-3 py-1 rounded-full text-[#F28C28] text-xs font-semibold uppercase tracking-wider">
            <span>Ulasan Pelanggan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Apa Kata Mereka Tentang Paktukang?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Kepuasan ribuan keluarga di Jawa Timur adalah prioritas utama kami. Berikut adalah kisah sukses renovasi nyata dari para pemilik rumah.
          </p>
        </div>

        {/* Testimonial slider viewport */}
        <div className="relative max-w-4xl mx-auto" id="testimonials-slider-container">
          
          {/* Decorative Quote Icon */}
          <div className="absolute top-0 left-6 text-orange-200/40 -z-10 translate-y-[-20%] pointer-events-none">
            <Quote size={120} className="fill-orange-50" />
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 p-8 sm:p-12 shadow-xl text-left relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* User Avatar & Coordinates */}
              <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-3">
                <img
                  src={TESTIMONIALS[currentIndex].avatarUrl}
                  alt={TESTIMONIALS[currentIndex].name}
                  className="w-20 h-20 rounded-full object-cover ring-4 ring-orange-100 shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-extrabold text-slate-900 text-lg">{TESTIMONIALS[currentIndex].name}</h4>
                  <p className="text-xs text-slate-500 font-bold">{TESTIMONIALS[currentIndex].role}</p>
                  <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{TESTIMONIALS[currentIndex].location}</p>
                </div>
              </div>

              {/* Review Text */}
              <div className="md:col-span-8 space-y-4">
                
                {/* Rating Stars */}
                <div className="flex justify-center md:justify-start space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < TESTIMONIALS[currentIndex].rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-base sm:text-lg text-slate-700 italic leading-relaxed font-serif">
                  "{TESTIMONIALS[currentIndex].comment}"
                </p>

                <div className="flex items-center space-x-2 text-xs font-bold text-[#F28C28] uppercase tracking-wider">
                  <span className="h-1.5 w-1.5 bg-[#F28C28] rounded-full" />
                  <span>Klien Terverifikasi Paktukang</span>
                </div>
              </div>

            </div>
          </div>

          {/* Slider Navigation Controls */}
          <div className="flex justify-between items-center mt-8 max-w-xs mx-auto">
            <button
              onClick={prevSlide}
              className="bg-slate-900 hover:bg-slate-800 text-white p-2.5 rounded-full shadow-md transition-all cursor-pointer"
              id="slider-control-prev"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Slider Dots indicators */}
            <div className="flex space-x-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === i ? 'w-6 bg-[#F28C28]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  id={`slider-dot-${i}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="bg-slate-900 hover:bg-slate-800 text-white p-2.5 rounded-full shadow-md transition-all cursor-pointer"
              id="slider-control-next"
            >
              <ChevronRight size={20} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
