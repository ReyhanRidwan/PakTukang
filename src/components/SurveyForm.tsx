import React, { useState } from 'react';
import { Mail, Phone, Calendar, ArrowRight, CheckSquare, Upload, AlertCircle, Sparkles } from 'lucide-react';
import { SurveyData } from '../types';

export default function SurveyForm() {
  const [formData, setFormData] = useState<SurveyData>({
    name: '',
    whatsapp: '',
    location: '',
    workType: 'Renovasi Rumah',
    buildingArea: '',
    budget: '',
    notes: '',
  });

  const [photo, setPhoto] = useState<File | null>(null);
  const [photoName, setPhotoName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const workTypes = [
    'Bangun Rumah',
    'Renovasi Rumah',
    'Tukang Cat',
    'Tukang Plafon',
    'Kitchen Set & Interior',
    'Kanopi & Pagar',
    'Tukang Listrik & Service AC',
    'Tukang Harian / Perbaikan Kecil'
  ];

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhoto(file);
      setPhotoName(file.name);
      setError('');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setPhoto(file);
      setPhotoName(file.name);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Strict Validation
    if (!formData.name.trim()) {
      setError('Nama wajib diisi!');
      return;
    }
    if (!formData.whatsapp.trim()) {
      setError('Nomor WhatsApp wajib diisi!');
      return;
    }
    if (!formData.location.trim()) {
      setError('Lokasi proyek wajib diisi!');
      return;
    }
    if (!formData.buildingArea.trim()) {
      setError('Luas bangunan wajib diisi!');
      return;
    }
    if (!formData.budget.trim()) {
      setError('Estimasi budget wajib diisi!');
      return;
    }

    setError('');
    setIsSuccess(true);

    // Formulate a beautiful WhatsApp text payload
    const message = `*FORMULIR SURVEY LOKASI - PAKTUKANG*
PT Paktukang Teknologi Karyaglobal

• *Nama Pelanggan:* ${formData.name}
• *Nomor WhatsApp:* ${formData.whatsapp}
• *Lokasi Proyek:* ${formData.location}
• *Jenis Pekerjaan:* ${formData.workType}
• *Luas Bangunan:* ${formData.buildingArea} m²
• *Estimasi Budget:* Rp ${formData.budget}
• *Foto Lampiran:* ${photoName ? photoName : 'Tidak ada lampiran'}
• *Catatan Tambahan:* ${formData.notes ? formData.notes : '-'}

Mohon konfirmasi jadwal survey gratis dan draf RAB dari tim arsitek/teknis Paktukang.`;

    const encoded = encodeURIComponent(message);
    
    // Redirect to WhatsApp
    setTimeout(() => {
      window.open(`https://wa.me/6281234567890?text=${encoded}`, '_blank');
      setIsSuccess(false);
    }, 1200);
  };

  return (
    <section id="survey" className="py-20 bg-slate-900 text-white relative overflow-hidden scroll-mt-20">
      
      {/* Decorative Blur BG */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Headline & Banner */}
          <div className="lg:col-span-5 space-y-6 text-left" id="survey-info">
            <div className="inline-flex items-center space-x-2 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-full text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={12} />
              <span>Satu Langkah Menuju Rumah Impian</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight font-sans">
              Jadwalkan Survey Lokasi & Konsultasi Gratis Sekarang!
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Tim kontraktor Paktukang akan datang langsung ke rumah Anda untuk melakukan pengukuran presisi, konsultasi tata ruang, dan penyusunan RAB detail secara 100% GRATIS untuk wilayah Surabaya, Sidoarjo, Gresik, dan Malang.
            </p>

            {/* List coordinates */}
            <div className="space-y-4 pt-4 border-t border-slate-850">
              <div className="flex items-start gap-3.5">
                <div className="bg-orange-500/10 p-2.5 rounded-xl text-[#F28C28] shrink-0">
                  <CheckSquare size={18} />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-white">100% Transparan & Tanpa Komitmen</p>
                  <p className="text-xs text-slate-400">Anda bebas menyetujui, menolak, atau menyesuaikan draf RAB setelah tim kami selesai survey.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="bg-orange-500/10 p-2.5 rounded-xl text-[#F28C28] shrink-0">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-white">Jadwal Fleksibel</p>
                  <p className="text-xs text-slate-400">Survey dijadwalkan mengikuti waktu senggang Anda, termasuk hari Sabtu dan Minggu.</p>
                </div>
              </div>
            </div>

            {/* AI Generated completion photo */}
            <div className="pt-6 relative rounded-2xl overflow-hidden border border-slate-800 shadow-xl group">
              <img
                src="/images/cta_background.jpg"
                alt="Tim konstruksi Paktukang berfoto bersama klien di depan rumah modern"
                className="w-full h-56 object-cover rounded-xl transition-transform duration-500 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-4">
                <p className="text-[10px] font-mono tracking-widest text-orange-400 uppercase font-black leading-relaxed">
                  Serah terima proyek PT Paktukang Teknologi Karyaglobal
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Form Survey */}
          <div className="lg:col-span-7" id="survey-form-container">
            <div className="bg-slate-850 p-6 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl relative text-left">
              
              {isSuccess && (
                <div className="absolute inset-0 bg-slate-900/95 rounded-3xl z-20 flex flex-col items-center justify-center space-y-4 text-center p-6">
                  <div className="bg-orange-500 p-4 rounded-full text-white animate-bounce">
                    <Sparkles size={36} />
                  </div>
                  <h3 className="text-xl font-extrabold text-white">Mengalihkan ke WhatsApp...</h3>
                  <p className="text-xs text-slate-400 max-w-sm">Data survei Anda telah divalidasi. WhatsApp Anda akan otomatis terbuka dalam hitungan detik untuk menghubungi asisten teknis Paktukang.</p>
                </div>
              )}

              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 font-sans">
                Lengkapi Data Survei Lokasi
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Seluruh kolom bertanda bintang (*) wajib diisi lengkap untuk mengaktifkan tombol WhatsApp.
              </p>

              {error && (
                <div className="bg-red-500/10 border border-red-500/40 text-red-200 text-xs p-3.5 rounded-xl flex items-center gap-2 mb-6">
                  <AlertCircle size={16} className="text-red-400 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Nama */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama Anda"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-colors"
                    />
                  </div>

                  {/* WhatsApp */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Nomor WhatsApp Aktif *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Lokasi */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Lokasi Proyek / Alamat Survey *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Rungkut, Surabaya"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-colors"
                    />
                  </div>

                  {/* Jenis Pekerjaan */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Jenis Pekerjaan *</label>
                    <select
                      value={formData.workType}
                      onChange={(e) => setFormData({ ...formData, workType: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-colors cursor-pointer"
                    >
                      {workTypes.map((type) => (
                        <option key={type} value={type} className="bg-slate-900 text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Luas Bangunan */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Luas Bangunan Kasar (m²) *</label>
                    <input
                      type="number"
                      required
                      placeholder="Contoh: 36"
                      value={formData.buildingArea}
                      onChange={(e) => setFormData({ ...formData, buildingArea: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-colors"
                    />
                  </div>

                  {/* Budget */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Estimasi Budget Tersedia (Rp) *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 15.000.000"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-colors"
                    />
                  </div>
                </div>

                {/* File Upload Drag & Drop */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Unggah Foto Lokasi / Kerusakan (Opsional)</label>
                  <div
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className="border-2 border-dashed border-slate-800 rounded-2xl p-6 text-center hover:border-orange-500/50 transition-colors bg-slate-900 cursor-pointer group relative"
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center space-y-2">
                      <Upload className="text-slate-500 h-8 w-8 group-hover:text-[#F28C28] transition-colors" />
                      <p className="text-xs text-slate-300 font-semibold">
                        {photoName ? `Terunggah: ${photoName}` : 'Tarik foto kesini atau klik untuk mencari'}
                      </p>
                      <p className="text-[10px] text-slate-500">Mendukung format JPG, PNG up to 5MB</p>
                    </div>
                  </div>
                </div>

                {/* Catatan */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Catatan Pekerjaan / Keinginan Khusus (Opsional)</label>
                  <textarea
                    rows={3}
                    placeholder="Contoh: Tolong ganti kusen kamar lapuk dengan alumunium, dan rapihkan kabel AC yang melintang."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  id="survey-submit-button"
                  className="w-full bg-[#F28C28] hover:bg-orange-600 text-white font-extrabold text-xs sm:text-sm py-4 rounded-xl shadow-lg shadow-orange-500/10 hover:shadow-orange-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  Kirim Data & Konsultasi Via WhatsApp
                  <ArrowRight size={16} />
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
