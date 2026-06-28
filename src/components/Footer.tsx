import { Hammer, Mail, MapPin, Globe, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const seoKeywords = [
    'Tukang Surabaya',
    'Renovasi Rumah Surabaya',
    'Bangun Rumah Surabaya',
    'Tukang Harian',
    'Tukang Listrik',
    'Tukang Cat',
    'Kitchen Set Surabaya',
    'Service AC Surabaya',
    'Tukang Plafon Surabaya'
  ];

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
          
          {/* Column 1 - Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleScrollToSection('hero')}>
              <div className="bg-[#F28C28] p-1.5 rounded text-white shadow-sm">
                <Hammer size={18} />
              </div>
              <span className="text-lg font-black text-white font-sans tracking-tight">
                Pak<span className="text-[#F28C28]">tukang</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-500 leading-normal">
              PT Paktukang Teknologi Karyaglobal adalah platform penyedia jasa kontraktor sipil, pertukangan bangunan, renovasi, dan pemeliharaan mechanical-electrical terpercaya di Indonesia.
            </p>
            
            <div className="space-y-2 text-xs pt-2">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-[#F28C28]" />
                <span>Jl. Dupak Bangunsari Tengah 14, Surabaya</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[#F28C28]" />
                <a href="mailto:personalia@paktukang.com" className="hover:text-white transition-colors">
                  personalia@paktukang.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 - Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-black uppercase text-white tracking-widest">Akses Cepat</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button onClick={() => handleScrollToSection('hero')} className="hover:text-white transition-colors cursor-pointer">
                  Beranda
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('tentang')} className="hover:text-white transition-colors cursor-pointer">
                  Tentang Kami
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('layanan')} className="hover:text-white transition-colors cursor-pointer">
                  Layanan Jasa
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('rab-kalkulator')} className="hover:text-white transition-colors cursor-pointer">
                  Kalkulator RAB Pintar
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('portfolio')} className="hover:text-white transition-colors cursor-pointer">
                  Portfolio Proyek
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('faq')} className="hover:text-white transition-colors cursor-pointer">
                  FAQ Tanya Jawab
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 - SEO Keywords section */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-xs font-black uppercase text-white tracking-widest">Layanan Terpopuler</h4>
            <div className="flex flex-wrap gap-2 pt-1" id="seo-keyword-container">
              {seoKeywords.map((keyword, i) => (
                <div
                  key={i}
                  className="bg-slate-900 border border-slate-850 text-[11px] text-slate-500 font-bold px-3 py-1.5 rounded-lg hover:border-orange-500/35 hover:text-orange-400 transition-all cursor-default"
                >
                  #{keyword}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom copyright section */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-600 font-bold space-y-4 sm:space-y-0">
          <p>© 2026 PT Paktukang Teknologi Karyaglobal. Hak Cipta Dilindungi.</p>
          <div className="flex space-x-4">
            <span className="flex items-center gap-1">
              <Globe size={11} /> Bahasa Indonesia (ID)
            </span>
            <span>Syarat & Ketentuan</span>
            <span>Kebijakan Privasi</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
