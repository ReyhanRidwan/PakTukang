import { Shield, Coins, Users, Clock, MapPin, Building, Mail } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Coins,
      title: 'RAB Transparan',
      description: 'Seluruh perhitungan biaya dibuat mendetail per item pekerjaan dan bahan, tanpa biaya siluman di akhir.',
    },
    {
      icon: Shield,
      title: 'Material Berkualitas',
      description: 'Kami bermitra dengan 76+ supplier lokal terpercaya untuk memastikan standar bahan SNI terbaik.',
    },
    {
      icon: Users,
      title: 'Tukang Profesional',
      description: 'Didukung oleh 158+ mitra tukang tersertifikasi dan berpengalaman di bidang konstruksi Indonesia.',
    },
    {
      icon: Clock,
      title: 'Tepat Waktu',
      description: 'Setiap tahapan pekerjaan memiliki jadwal yang disepakati bersama dalam surat perjanjian hitam di atas putih.',
    },
  ];

  const stats = [
    { value: '658+', label: 'Proyek Selesai' },
    { value: '4321+', label: 'Konsultasi RAB' },
    { value: '158+', label: 'Mitra Tukang Ahli' },
    { value: '76+', label: 'Supplier Lokal' },
  ];

  const areas = ['Surabaya', 'Malang', 'Sidoarjo', 'Gresik', 'Sekitarnya'];

  return (
    <section id="tentang" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Intro & Stats */}
          <div className="space-y-6 text-left" id="about-intro">
            <div className="inline-flex items-center space-x-2 bg-orange-50 border border-orange-200/50 px-3 py-1 rounded-full text-[#F28C28] text-xs font-semibold uppercase tracking-wider">
              <span>Tentang Kami</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
              PT Paktukang Teknologi Karyaglobal
            </h2>
            
            <p className="text-slate-600 leading-relaxed text-base">
              Kami adalah platform jasa konstruksi, renovasi, dan pemeliharaan hunian berbasis teknologi modern. Paktukang berkomitmen memecahkan masalah klasik renovasi rumah di Indonesia, seperti pembengkakan biaya, tukang kabur, dan kualitas pekerjaan yang tidak sesuai standar.
            </p>

            <p className="text-slate-600 leading-relaxed text-sm">
              Dengan mengedepankan sistem RAB transparan, pengawasan bertahap, dan jaminan garansi hasil akhir, kami mewujudkan hunian aman dan nyaman bagi ribuan keluarga di Jawa Timur.
            </p>

            {/* Corporate Coordinates */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3 mt-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Building className="text-[#F28C28] h-4 w-4" />
                Informasi Resmi Perusahaan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600 font-medium">
                <div className="flex items-start gap-2">
                  <MapPin className="text-slate-400 h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-700">Kantor Pusat:</p>
                    <p>Jl. Dupak Bangunsari Tengah 14, Surabaya</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="text-slate-400 h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-700">Hubungi Kami:</p>
                    <p>personalia@paktukang.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4" id="about-stats-grid">
              {stats.map((stat, i) => (
                <div key={i} className="bg-orange-50/50 p-4 rounded-xl text-center border border-orange-100/30">
                  <span className="block text-2xl sm:text-3xl font-black text-[#F28C28]">{stat.value}</span>
                  <span className="text-[11px] font-bold text-slate-600 tracking-tight block mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Highlights & Coverage Areas */}
          <div className="space-y-8" id="about-features">
            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl border border-slate-100 hover:border-orange-200/50 hover:shadow-xl transition-all duration-300 bg-white text-left group"
                >
                  <div className="bg-orange-50 text-[#F28C28] p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4 group-hover:bg-[#F28C28] group-hover:text-white transition-colors duration-200">
                    <item.icon size={22} />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-1.5">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Service Coverage map element */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl flex flex-col md:flex-row items-center gap-6 justify-between text-left">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-orange-400">Area Layanan Kami</p>
                <h4 className="text-xl font-bold text-white tracking-tight">Menjangkau Kota-Kota Besar</h4>
                <p className="text-xs text-slate-400">Tim kami siap meluncur ke lokasi Anda untuk survey & estimasi gratis.</p>
              </div>
              <div className="flex flex-wrap gap-2 md:max-w-[280px]">
                {areas.map((area, i) => (
                  <div
                    key={i}
                    className="inline-flex items-center space-x-1.5 bg-slate-800 border border-slate-700/60 text-xs text-white px-3 py-1.5 rounded-full"
                  >
                    <span className="h-1.5 w-1.5 bg-orange-500 rounded-full" />
                    <span className="font-semibold">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
