import * as Icons from 'lucide-react';
import { SERVICES } from '../data';

export default function Services() {
  // Safe icon resolver
  const getIcon = (name: string) => {
    const LucideIcon = (Icons as any)[name];
    if (!LucideIcon) return <Icons.Wrench className="h-5 w-5" />;
    return <LucideIcon className="h-5 w-5" />;
  };

  return (
    <section id="layanan" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16" id="services-header">
          <div className="inline-flex items-center space-x-2 bg-orange-50 border border-orange-200/40 px-3 py-1 rounded-full text-[#F28C28] text-xs font-semibold uppercase tracking-wider">
            <span>Layanan Kami</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Solusi Lengkap Konstruksi & Maintenance Rumah
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Dari pembongkaran minor, perawatan AC rutin, perapian kabel, hingga renovasi besar dan pembangunan baru dari nol. Kami hadirkan tim ahli untuk setiap kebutuhan Anda.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-orange-200/40 transition-all duration-300 group flex flex-col h-full text-left"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Floating Icon */}
                <div className="absolute top-4 left-4 bg-[#F28C28] text-white p-3 rounded-xl shadow-lg flex items-center justify-center transition-transform group-hover:scale-110 duration-350">
                  {getIcon(service.icon)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#F28C28] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                {/* Micro CTA link */}
                <div className="pt-2 border-t border-slate-50 flex justify-between items-center text-xs font-bold text-[#F28C28] group-hover:text-orange-600">
                  <span>Konsultasikan Spesifikasi</span>
                  <Icons.ArrowUpRight size={14} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
