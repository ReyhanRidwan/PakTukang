import { CheckCircle2, Calculator, CalendarRange, ArrowRight } from 'lucide-react';

interface HeroProps {
  onCtaClick: (sectionId: string) => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative pt-28 md:pt-36 pb-20 md:pb-28 lg:pb-36 bg-slate-950 overflow-hidden text-white"
    >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/bangun_rumah.jpg"
          alt="Latar belakang bangun rumah Paktukang"
          className="w-full h-full object-cover object-center opacity-25"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/65" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left" id="hero-content">
            {/* Service Badge */}
            <div className="inline-flex items-center space-x-2 bg-slate-900/90 border border-orange-500/30 px-3 py-1.5 rounded-full text-[#F28C28] text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#F28C28] animate-pulse" />
              <span>Jasa Kontraktor & Tukang Bergaransi Jawa Timur</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-sans">
              Tukang Profesional untuk{' '}
              <span className="text-[#F28C28] relative inline-block">
                Bangun
                <span className="absolute bottom-1 left-0 w-full h-1.5 bg-orange-500/20 -z-10 rounded" />
              </span>
              ,{' '}
              <span className="text-orange-100 relative inline-block">
                Renovasi
              </span>{' '}
              & Perbaikan Rumah
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Mulai dari renovasi rumah, pembangunan baru, service AC, kelistrikan, plafon, hingga kitchen set dengan sistem RAB transparan dan tenaga profesional berpengalaman.
            </p>

            {/* Benefits Checklist */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center space-x-2 text-slate-200">
                <CheckCircle2 className="text-[#F28C28] h-5 w-5 flex-shrink-0" />
                <span className="text-sm font-medium">RAB Transparan</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-200">
                <CheckCircle2 className="text-[#F28C28] h-5 w-5 flex-shrink-0" />
                <span className="text-sm font-medium">Tukang Profesional</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-200">
                <CheckCircle2 className="text-[#F28C28] h-5 w-5 flex-shrink-0" />
                <span className="text-sm font-medium">Garansi Pekerjaan</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-200">
                <CheckCircle2 className="text-[#F28C28] h-5 w-5 flex-shrink-0" />
                <span className="text-sm font-medium">Survey & Konsultasi Gratis</span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4" id="hero-cta-buttons">
              <button
                id="hero-cta-consult"
                onClick={() => onCtaClick('survey')}
                className="inline-flex justify-center items-center gap-2 bg-[#F28C28] hover:bg-orange-600 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 hover:-translate-y-0.5 transition-all duration-200 text-base cursor-pointer"
              >
                <CalendarRange size={18} />
                Konsultasi Gratis
              </button>
              
              <button
                id="hero-cta-calc"
                onClick={() => onCtaClick('rab-kalkulator')}
                className="inline-flex justify-center items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:-translate-y-0.5 transition-all duration-200 text-base cursor-pointer border border-slate-700"
              >
                <Calculator size={18} />
                Hitung Estimasi Biaya
                <ArrowRight size={16} />
              </button>
            </div>
            
            {/* Trust Badges */}
            <div className="pt-8 border-t border-slate-850 flex items-center gap-6">
              <div>
                <p className="text-2xl font-extrabold text-white leading-none">658+</p>
                <p className="text-xs text-slate-400 font-medium mt-1">Proyek Selesai</p>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div>
                <p className="text-2xl font-extrabold text-white leading-none">4,321+</p>
                <p className="text-xs text-slate-400 font-medium mt-1">Sesi Konsultasi</p>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div>
                <p className="text-2xl font-extrabold text-white leading-none">100%</p>
                <p className="text-xs text-slate-400 font-medium mt-1">RAB Transparan</p>
              </div>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 relative" id="hero-image-wrapper">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#F28C28]/20 to-transparent rounded-2xl -rotate-2 scale-105" />
            <div className="relative bg-slate-900 p-2 rounded-2xl shadow-2xl border border-slate-800">
              <img
                src="/images/hero_banner.jpg"
                alt="Proyek Renovasi Rumah Indonesia Kelas Menengah Paktukang"
                className="w-full h-[320px] sm:h-[400px] object-cover rounded-xl opacity-90"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Badge (Mitra Tukang) */}
              <div className="absolute -bottom-5 -left-5 bg-slate-900 p-4 rounded-xl shadow-xl flex items-center space-x-3 border border-slate-850">
                <div className="bg-orange-500/10 p-2 rounded-lg text-[#F28C28]">
                  <CheckCircle2 size={24} />
                </div>
                <div className="text-left">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Garansi Mutu</p>
                  <p className="text-sm font-extrabold text-white">30-90 Hari Pengerjaan</p>
                </div>
              </div>

              {/* Floating Badge (Sistem RAB) */}
              <div className="absolute -top-5 -right-5 bg-slate-850 text-white p-4 rounded-xl shadow-xl flex items-center space-x-3 border border-slate-700">
                <div className="bg-orange-500 p-2 rounded-lg text-white">
                  <Calculator size={18} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-orange-400 font-bold uppercase">Sistem Pintar</p>
                  <p className="text-xs font-bold">RAB Detil Real-Time</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
