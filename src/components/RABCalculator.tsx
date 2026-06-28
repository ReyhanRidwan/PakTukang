import { useState, useEffect } from 'react';
import { 
  Calculator, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Printer, 
  Layers, 
  Hammer, 
  Zap, 
  FileText, 
  MessageCircle,
  HelpCircle,
  Info
} from 'lucide-react';

export default function RABCalculator() {
  // --- STATE FOR SPLIT SCREEN CALCULATOR ---
  const [wallA, setWallA] = useState<number>(1.45); // top (width)
  const [wallB, setWallB] = useState<number>(6.00); // right (height)
  const [wallC, setWallC] = useState<number>(1.45); // bottom
  const [wallD, setWallD] = useState<number>(6.00); // left
  const [ceilingHeight, setCeilingHeight] = useState<number>(2.80);

  // Sync basic Room length and width based on average of walls
  const [panjangRuangan, setPanjangRuangan] = useState<number>(6.00);
  const [lebarRuangan, setLebarRuangan] = useState<number>(1.45);

  useEffect(() => {
    // Determine average length (Y axis) and width (X axis)
    const avgLen = (wallB + wallD) / 2;
    const avgWid = (wallA + wallC) / 2;
    setPanjangRuangan(parseFloat(avgLen.toFixed(2)));
    setLebarRuangan(parseFloat(avgWid.toFixed(2)));
  }, [wallA, wallB, wallC, wallD]);

  // --- STATE FOR STEPPER ---
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Step 2 Pekerjaan Arsitektur & Dinding Checkboxes & Slider values
  const [isPlesterChecked, setIsPlesterChecked] = useState(true);
  const [pricePlester, setPricePlester] = useState(65000); // Rp 50k - 150k

  const [isCatChecked, setIsCatChecked] = useState(true);
  const [priceCat, setPriceCat] = useState(35000); // Rp 25k - 80k

  const [isKeramikChecked, setIsKeramikChecked] = useState(true);
  const [priceKeramik, setPriceKeramik] = useState(150000); // Rp 100k - 350k

  // Step 3 Bongkaran & Pintu Inputs
  const [pintuQty, setPintuQty] = useState<number>(1);
  const [pintuWidth, setPintuWidth] = useState<number>(0.8);
  const [pintuHeight, setPintuHeight] = useState<number>(2.1);
  const [specCatPintu, setSpecCatPintu] = useState<'Melamik' | 'Duco'>('Melamik');

  const [isBongkarChecked, setIsBongkarChecked] = useState(false);
  const [priceBongkar, setPriceBongkar] = useState(45000); // Rp 30k - 100k

  const [isCatKusenChecked, setIsCatKusenChecked] = useState(true);
  const [priceCatKusen, setPriceCatKusen] = useState(55000); // Rp 40k - 90k

  // Step 4 MEP Inputs
  const [isLampuChecked, setIsLampuChecked] = useState(true);
  const [lampuQty, setLampuQty] = useState<number>(4);
  const [lampuSize, setLampuSize] = useState<'3 Inch' | '4 Inch' | '5 Inch'>('4 Inch');
  const [priceLampu, setPriceLampu] = useState(35000); // Rp 15k - 100k

  const [isSaklarChecked, setIsSaklarChecked] = useState(true);
  const [saklarQty, setSaklarQty] = useState<number>(3);
  const [priceSaklar, setPriceSaklar] = useState(25000); // Rp 15k - 50k

  const [isExhaustChecked, setIsExhaustChecked] = useState(false);
  const [exhaustQty, setExhaustQty] = useState<number>(1);
  const [priceExhaust, setPriceExhaust] = useState(450000); // Rp 200k - 1.5M

  const [isInstalasiChecked, setIsInstalasiChecked] = useState(true);
  const [instalasiQty, setInstalasiQty] = useState<number>(6); // Titik
  const [priceInstalasi, setPriceInstalasi] = useState(220000); // Rp 150k - 350k

  // --- CALCULATION FORMULAS ---
  const volumeDindingKotor = ((panjangRuangan * 2) + (lebarRuangan * 2)) * ceilingHeight;
  const volumeLantai = panjangRuangan * lebarRuangan;

  // Cat kusen pintu volume: ((Tinggi Pintu * 2) + Lebar Pintu) * Jumlah Pintu
  const volumeCatKusen = ((pintuHeight * 2) + pintuWidth) * pintuQty;

  // Calculate items
  const costPlester = isPlesterChecked ? volumeDindingKotor * pricePlester : 0;
  const costCat = isCatChecked ? volumeDindingKotor * priceCat : 0;
  const costKeramik = isKeramikChecked ? volumeLantai * priceKeramik : 0;

  const costBongkar = isBongkarChecked ? volumeLantai * priceBongkar : 0;
  const additionalCatPintu = specCatPintu === 'Duco' ? 200000 * pintuQty : 0;
  const costCatKusen = isCatKusenChecked ? (volumeCatKusen * priceCatKusen) + additionalCatPintu : 0;

  const costLampu = isLampuChecked ? lampuQty * priceLampu : 0;
  const costSaklar = isSaklarChecked ? saklarQty * priceSaklar : 0;
  const costExhaust = isExhaustChecked ? exhaustQty * priceExhaust : 0;
  const costInstalasi = isInstalasiChecked ? instalasiQty * priceInstalasi : 0;

  const grandTotal = 
    costPlester + 
    costCat + 
    costKeramik + 
    costBongkar + 
    costCatKusen + 
    costLampu + 
    costSaklar + 
    costExhaust + 
    costInstalasi;

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(num);
  };

  const handlePrint = () => {
    window.print();
  };

  // SVG Scaled calculations for Reactive Diagram
  const maxPixel = 180;
  const scale = Math.min(maxPixel / Math.max(wallA, wallB, wallC, wallD, 1), 35);
  
  // Center alignment offset
  const svgW = 280;
  const svgH = 280;
  const cx = svgW / 2;
  const cy = svgH / 2;

  // Draw rectangle representing the room
  // Top Width (A), Right Height (B), Bottom Width (C), Left Height (D)
  const drawW = Math.max(wallA, wallC) * scale;
  const drawH = Math.max(wallB, wallD) * scale;
  const xStart = cx - drawW / 2;
  const yStart = cy - drawH / 2;

  // Float button click handler
  const handleCSClick = () => {
    const message = `Halo Paktukang, saya ingin konsultasi mengenai perhitungan RAB ruangan saya dengan ukuran rata-rata ${lebarRuangan}m x ${panjangRuangan}m, Tinggi Plafond ${ceilingHeight}m. Estimasi Grand Total: ${formatRupiah(grandTotal)}. Mohon jadwalkan survey gratis!`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/6281234567890?text=${encoded}`, '_blank');
  };

  return (
    <section id="rab-kalkulator" className="py-20 bg-slate-50 border-y border-slate-200/60 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16" id="rab-header">
          <div className="inline-flex items-center space-x-2 bg-amber-50 border border-amber-200/50 px-3 py-1 rounded-full text-amber-600 text-xs font-semibold uppercase tracking-wider">
            <span>Kalkulator Pintar</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Kalkulator RAB Ruang & MEP Interaktif
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Sesuaikan ukuran dinding dan tinggi plafond, lalu pilih item pekerjaan interior untuk melihat estimasi Rencana Anggaran Biaya (RAB) secara real-time.
          </p>
        </div>

        {/* =========================================
            PART A: SPLIT SCREEN DIMENSION VISUALIZER
            ========================================= */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden mb-12">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3 text-left">
              <Layers className="text-[#F28C28]" size={20} />
              <div>
                <h3 className="font-bold text-sm sm:text-base">1. Visualisasi Denah & Tinggi Ruang</h3>
                <p className="text-[10px] sm:text-xs text-slate-300">Sesuaikan dimensi fisik ruangan dalam meter</p>
              </div>
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase bg-[#F28C28] text-white px-2.5 py-1 rounded-md font-semibold">
              Real-time Drawing
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* PANEL KIRI: VISUALISASI & DIAGRAM */}
            <div className="lg:col-span-7 bg-slate-100/50 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-slate-200/50 flex flex-col justify-between items-center space-y-8 min-h-[420px]">
              
              {/* Box 1: Denah Layout (Top) */}
              <div className="w-full max-w-[320px] flex flex-col items-center">
                <p className="text-xs font-bold text-slate-600 mb-2 uppercase tracking-wider">Diagram Denah Ruang (Top View)</p>
                <div className="relative bg-white border border-slate-200/60 rounded-2xl shadow-inner w-full flex items-center justify-center p-4">
                  
                  {/* SVG drawing reacting to the states */}
                  <svg width={svgW} height={svgH} className="overflow-visible">
                    {/* Grid background for technical style */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />

                    {/* Room rectangle with black outline as requested */}
                    <rect
                      x={xStart}
                      y={yStart}
                      width={drawW}
                      height={drawH}
                      fill="none"
                      stroke="#0f172a"
                      strokeWidth="3.5"
                      strokeLinejoin="round"
                    />

                    {/* Dinding A Label & Dimension (Top) */}
                    <text
                      x={cx}
                      y={yStart - 12}
                      textAnchor="middle"
                      className="text-[11px] font-bold fill-slate-800 font-mono"
                    >
                      Dinding A: {wallA.toFixed(2)}m
                    </text>
                    
                    {/* Dinding B Label & Dimension (Right) */}
                    <text
                      x={xStart + drawW + 12}
                      y={cy}
                      textAnchor="start"
                      dominantBaseline="middle"
                      className="text-[11px] font-bold fill-slate-800 font-mono"
                    >
                      Dinding B: {wallB.toFixed(2)}m
                    </text>

                    {/* Dinding C Label & Dimension (Bottom) */}
                    <text
                      x={cx}
                      y={yStart + drawH + 20}
                      textAnchor="middle"
                      className="text-[11px] font-bold fill-slate-800 font-mono"
                    >
                      Dinding C: {wallC.toFixed(2)}m
                    </text>

                    {/* Dinding D Label & Dimension (Left) */}
                    <text
                      x={xStart - 12}
                      y={cy}
                      textAnchor="end"
                      dominantBaseline="middle"
                      className="text-[11px] font-bold fill-slate-800 font-mono"
                    >
                      Dinding D: {wallD.toFixed(2)}m
                    </text>
                  </svg>
                </div>
              </div>

              {/* Box 2: Potongan Vertikal (Bottom) */}
              <div className="w-full max-w-[340px] bg-white p-4 rounded-xl border border-slate-200/50 shadow-sm text-left">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Diagram Potongan Vertikal (Side View)</p>
                
                {/* Horizontal lines representing Floor & Ceiling */}
                <div className="space-y-4 font-mono relative pt-4 pb-2">
                  {/* Plafond Line */}
                  <div className="border-t-2 border-dashed border-slate-400 pt-1 flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-700 uppercase tracking-tight text-[10px]">▲ PLAFOND GYPSUM / PVC</span>
                    <span className="text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded text-[11px]">Tinggi: {ceilingHeight.toFixed(2)}m</span>
                  </div>

                  {/* Vertical height indicator line */}
                  <div className="absolute left-6 top-5 bottom-6 w-0.5 border-l-2 border-slate-300 flex items-center justify-center">
                    <div className="bg-slate-800 text-white text-[9px] font-bold py-0.5 px-1.5 rounded rotate-0">
                      {ceilingHeight.toFixed(2)}m
                    </div>
                  </div>

                  {/* Wall body representation */}
                  <div className="h-16 bg-slate-50/50 border-x border-slate-300 flex items-center justify-center">
                    <span className="text-[10px] text-slate-400 font-sans uppercase font-semibold">Dinding Plester + Cat</span>
                  </div>

                  {/* Floor Line */}
                  <div className="border-t-4 border-slate-800 pt-1 flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 uppercase tracking-tight text-[10px]">▼ LANTAI KERAMIK / VINYL</span>
                    <span className="text-slate-400 text-[10px] font-semibold">Elevasi 0.00</span>
                  </div>
                </div>
              </div>

            </div>

            {/* PANEL KANAN: FORM INPUT */}
            <div className="lg:col-span-5 p-6 sm:p-10 bg-slate-50/20 text-left space-y-6">
              <div>
                <h4 className="text-lg font-bold text-slate-900 font-sans">Masukkan ukuran dalam-dalam ruang!</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Isi ukuran masing-masing sisi dinding ruang dalam meter untuk melatih diagram presisi.
                </p>
              </div>

              <div className="space-y-4">
                
                {/* Input Wall A */}
                <div className="bg-[#FAF9F6] p-4 rounded-xl border border-slate-100 flex flex-col space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold text-slate-800 flex items-center gap-1.5">
                      <span className="bg-slate-900 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">A</span>
                      Dinding Atas (Sisi A)
                    </label>
                    <span className="text-[10px] text-slate-500">Rentang: 0.95 - 6.00 m</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0.95"
                      max="6.00"
                      step="0.05"
                      value={wallA}
                      onChange={(e) => setWallA(parseFloat(e.target.value))}
                      className="w-full accent-purple-400"
                    />
                    <input
                      type="number"
                      min="0.95"
                      max="6.00"
                      step="0.05"
                      value={wallA}
                      onChange={(e) => {
                        let val = parseFloat(e.target.value) || 0.95;
                        if (val < 0.95) val = 0.95;
                        if (val > 6.00) val = 6.00;
                        setWallA(val);
                      }}
                      className="w-20 bg-white border border-slate-200 rounded px-2 py-1 text-xs font-mono text-right focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-200"
                    />
                    <span className="text-xs font-semibold text-slate-500">m</span>
                  </div>
                </div>

                {/* Input Wall B */}
                <div className="bg-[#FAF9F6] p-4 rounded-xl border border-slate-100 flex flex-col space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold text-slate-800 flex items-center gap-1.5">
                      <span className="bg-slate-900 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">B</span>
                      Dinding Kanan (Sisi B)
                    </label>
                    <span className="text-[10px] text-slate-500">Rentang: 0.95 - 6.00 m</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0.95"
                      max="6.00"
                      step="0.05"
                      value={wallB}
                      onChange={(e) => setWallB(parseFloat(e.target.value))}
                      className="w-full accent-purple-400"
                    />
                    <input
                      type="number"
                      min="0.95"
                      max="6.00"
                      step="0.05"
                      value={wallB}
                      onChange={(e) => {
                        let val = parseFloat(e.target.value) || 0.95;
                        if (val < 0.95) val = 0.95;
                        if (val > 6.00) val = 6.00;
                        setWallB(val);
                      }}
                      className="w-20 bg-white border border-slate-200 rounded px-2 py-1 text-xs font-mono text-right focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-200"
                    />
                    <span className="text-xs font-semibold text-slate-500">m</span>
                  </div>
                </div>

                {/* Input Wall C */}
                <div className="bg-[#FAF9F6] p-4 rounded-xl border border-slate-100 flex flex-col space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold text-slate-800 flex items-center gap-1.5">
                      <span className="bg-slate-900 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">C</span>
                      Dinding Bawah (Sisi C)
                    </label>
                    <span className="text-[10px] text-slate-500">Rentang: 0.95 - 6.00 m</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0.95"
                      max="6.00"
                      step="0.05"
                      value={wallC}
                      onChange={(e) => setWallC(parseFloat(e.target.value))}
                      className="w-full accent-purple-400"
                    />
                    <input
                      type="number"
                      min="0.95"
                      max="6.00"
                      step="0.05"
                      value={wallC}
                      onChange={(e) => {
                        let val = parseFloat(e.target.value) || 0.95;
                        if (val < 0.95) val = 0.95;
                        if (val > 6.00) val = 6.00;
                        setWallC(val);
                      }}
                      className="w-20 bg-white border border-slate-200 rounded px-2 py-1 text-xs font-mono text-right focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-200"
                    />
                    <span className="text-xs font-semibold text-slate-500">m</span>
                  </div>
                </div>

                {/* Input Wall D */}
                <div className="bg-[#FAF9F6] p-4 rounded-xl border border-slate-100 flex flex-col space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold text-slate-800 flex items-center gap-1.5">
                      <span className="bg-slate-900 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">D</span>
                      Dinding Kiri (Sisi D)
                    </label>
                    <span className="text-[10px] text-slate-500">Rentang: 0.95 - 6.00 m</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0.95"
                      max="6.00"
                      step="0.05"
                      value={wallD}
                      onChange={(e) => setWallD(parseFloat(e.target.value))}
                      className="w-full accent-purple-400"
                    />
                    <input
                      type="number"
                      min="0.95"
                      max="6.00"
                      step="0.05"
                      value={wallD}
                      onChange={(e) => {
                        let val = parseFloat(e.target.value) || 0.95;
                        if (val < 0.95) val = 0.95;
                        if (val > 6.00) val = 6.00;
                        setWallD(val);
                      }}
                      className="w-20 bg-white border border-slate-200 rounded px-2 py-1 text-xs font-mono text-right focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-200"
                    />
                    <span className="text-xs font-semibold text-slate-500">m</span>
                  </div>
                </div>

                {/* Tinggi Plafond */}
                <div className="bg-[#FAF9F6] p-4 rounded-xl border border-slate-100 flex flex-col space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold text-slate-800 flex items-center gap-1.5">
                       Tinggi Plafond Ruangan
                    </label>
                    <span className="text-[10px] text-slate-500">Rentang: 2.50 - 3.30 m</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="2.50"
                      max="3.30"
                      step="0.05"
                      value={ceilingHeight}
                      onChange={(e) => setCeilingHeight(parseFloat(e.target.value))}
                      className="w-full accent-purple-400"
                    />
                    <input
                      type="number"
                      min="2.50"
                      max="3.30"
                      step="0.05"
                      value={ceilingHeight}
                      onChange={(e) => {
                        let val = parseFloat(e.target.value) || 2.50;
                        if (val < 2.50) val = 2.50;
                        if (val > 3.30) val = 3.30;
                        setCeilingHeight(val);
                      }}
                      className="w-20 bg-white border border-slate-200 rounded px-2 py-1 text-xs font-mono text-right focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-200"
                    />
                    <span className="text-xs font-semibold text-slate-500">m</span>
                  </div>
                </div>

              </div>
              
              <div className="bg-amber-50 text-amber-800 p-3.5 rounded-xl border border-amber-200/50 flex gap-2.5 text-xs">
                <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="leading-normal">
                  Rata-rata dimensi terhitung:{' '}
                  <strong>{lebarRuangan}m x {panjangRuangan}m</strong> (Luas lantai:{' '}
                  <strong>{volumeLantai.toFixed(2)} m²</strong>, Volume dinding kotor:{' '}
                  <strong>{volumeDindingKotor.toFixed(2)} m²</strong>). Ukuran ini akan langsung mensinkronkan perhitungan kalkulator di bawah ini!
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================
            PART B: MULTI-STEP INTERIOR & MEP CALCULATOR
            ========================================= */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden text-left">
          
          {/* Form Header with Stepper Progress */}
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-extrabold text-base sm:text-lg flex items-center gap-2">
                  <Calculator size={20} />
                  2. Kalkulator Rincian RAB Interior & MEP
                </h3>
                <p className="text-xs text-orange-50">Estimasi real-time otomatis saat Anda memilih pekerjaan</p>
              </div>
              
              {/* Stepper Steps UI */}
              <div className="flex items-center space-x-1 sm:space-x-2 text-xs">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold font-mono text-[11px] transition-colors ${
                      currentStep === step 
                        ? 'bg-slate-900 text-white ring-2 ring-white shadow'
                        : currentStep > step 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-amber-700/50 text-amber-200'
                    }`}>
                      {step}
                    </div>
                    {step < 5 && <div className={`w-4 sm:w-6 h-0.5 ${currentStep > step ? 'bg-amber-100' : 'bg-amber-700/50'}`} />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* STEPPER MAIN VIEWPORT */}
          <div className="p-6 sm:p-10 min-h-[380px]">
            
            {/* TAHAP 1: DIMENSI RUANGAN */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h4 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Tahap 1: Konfirmasi Dimensi Ruang</h4>
                  <p className="text-xs text-slate-500 mt-1">Variabel dasar yang diambil otomatis dari diagram panel atas untuk rumus pengali volume.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Panjang */}
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Panjang Ruangan (Rata-rata)</p>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-3xl font-black text-slate-800">{panjangRuangan}</span>
                      <span className="text-sm font-semibold text-slate-500">meter</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium">Ditentukan otomatis dari rata-rata Dinding B & D</p>
                  </div>

                  {/* Lebar */}
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lebar Ruangan (Rata-rata)</p>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-3xl font-black text-slate-800">{lebarRuangan}</span>
                      <span className="text-sm font-semibold text-slate-500">meter</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium">Ditentukan otomatis dari rata-rata Dinding A & C</p>
                  </div>

                  {/* Tinggi Plafond */}
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tinggi Plafond</p>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-3xl font-black text-slate-800">{ceilingHeight}</span>
                      <span className="text-sm font-semibold text-slate-500">meter</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium">Digunakan untuk menghitung tinggi dinding vertikal</p>
                  </div>
                </div>

                {/* Calculated volumes highlights */}
                <div className="bg-amber-50/50 border border-amber-200/40 p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
                  <div className="space-y-1">
                    <p className="font-bold text-slate-600 uppercase tracking-wider text-[10px]">Luas Bidang Lantai (Lantai & Keramik)</p>
                    <p className="text-base font-extrabold text-slate-900">{volumeLantai.toFixed(2)} m²</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-600 uppercase tracking-wider text-[10px]">Luas Bidang Dinding Kotor (Plester & Cat)</p>
                    <p className="text-base font-extrabold text-slate-900">{volumeDindingKotor.toFixed(2)} m²</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAHAP 2: PEKERJAAN ARSITEKTUR & DINDING */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h4 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Tahap 2: Pekerjaan Arsitektur & Dinding</h4>
                  <p className="text-xs text-slate-500 mt-1">Gunakan checkbox untuk mengaktifkan item pekerjaan dan geser harga satuan per m² sesuai standar kualitas material yang Anda inginkan.</p>
                </div>

                <div className="space-y-5">
                  {/* 1. Plester & Aci Dinding */}
                  <div className={`p-5 rounded-2xl border transition-all ${isPlesterChecked ? 'border-amber-200 bg-amber-50/10 shadow-sm' : 'border-slate-100 bg-white/50'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="check-plester"
                          checked={isPlesterChecked}
                          onChange={(e) => setIsPlesterChecked(e.target.checked)}
                          className="w-5 h-5 accent-amber-500 rounded cursor-pointer"
                        />
                        <label htmlFor="check-plester" className="font-bold text-slate-800 text-sm sm:text-base cursor-pointer">
                          Plester & Aci Dinding
                        </label>
                      </div>
                      <span className="text-xs bg-slate-100 px-2.5 py-1 rounded text-slate-600 font-bold">
                        Volume: {volumeDindingKotor.toFixed(2)} m²
                      </span>
                    </div>
                    {isPlesterChecked && (
                      <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Kualitas Material (Harga per m²)</span>
                          <span className="font-bold text-amber-600">{formatRupiah(pricePlester)} / m²</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] text-slate-400">Rp 50.000</span>
                          <input
                            type="range"
                            min="50000"
                            max="150000"
                            step="5000"
                            value={pricePlester}
                            onChange={(e) => setPricePlester(parseInt(e.target.value))}
                            className="w-full accent-amber-500"
                          />
                          <span className="text-[10px] text-slate-400">Rp 150.000</span>
                        </div>
                        <p className="text-right text-xs font-extrabold text-slate-700">Subtotal: {formatRupiah(volumeDindingKotor * pricePlester)}</p>
                      </div>
                    )}
                  </div>

                  {/* 2. Pengecatan Dinding */}
                  <div className={`p-5 rounded-2xl border transition-all ${isCatChecked ? 'border-amber-200 bg-amber-50/10 shadow-sm' : 'border-slate-100 bg-white/50'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="check-cat"
                          checked={isCatChecked}
                          onChange={(e) => setIsCatChecked(e.target.checked)}
                          className="w-5 h-5 accent-amber-500 rounded cursor-pointer"
                        />
                        <label htmlFor="check-cat" className="font-bold text-slate-800 text-sm sm:text-base cursor-pointer">
                          Pengecatan Dinding
                        </label>
                      </div>
                      <span className="text-xs bg-slate-100 px-2.5 py-1 rounded text-slate-600 font-bold">
                        Volume: {volumeDindingKotor.toFixed(2)} m²
                      </span>
                    </div>
                    {isCatChecked && (
                      <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Kualitas Cat / Merk (Harga per m²)</span>
                          <span className="font-bold text-amber-600">{formatRupiah(priceCat)} / m²</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] text-slate-400">Rp 25.000</span>
                          <input
                            type="range"
                            min="25000"
                            max="80000"
                            step="2000"
                            value={priceCat}
                            onChange={(e) => setPriceCat(parseInt(e.target.value))}
                            className="w-full accent-amber-500"
                          />
                          <span className="text-[10px] text-slate-400">Rp 80.000</span>
                        </div>
                        <p className="text-right text-xs font-extrabold text-slate-700">Subtotal: {formatRupiah(volumeDindingKotor * priceCat)}</p>
                      </div>
                    )}
                  </div>

                  {/* 3. Pemasangan Keramik Lantai */}
                  <div className={`p-5 rounded-2xl border transition-all ${isKeramikChecked ? 'border-amber-200 bg-amber-50/10 shadow-sm' : 'border-slate-100 bg-white/50'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="check-keramik"
                          checked={isKeramikChecked}
                          onChange={(e) => setIsKeramikChecked(e.target.checked)}
                          className="w-5 h-5 accent-amber-500 rounded cursor-pointer"
                        />
                        <label htmlFor="check-keramik" className="font-bold text-slate-800 text-sm sm:text-base cursor-pointer">
                          Pemasangan Keramik Lantai (60x60 cm / SPC / Granite)
                        </label>
                      </div>
                      <span className="text-xs bg-slate-100 px-2.5 py-1 rounded text-slate-600 font-bold">
                        Volume: {volumeLantai.toFixed(2)} m²
                      </span>
                    </div>
                    {isKeramikChecked && (
                      <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Jenis Keramik (Harga per m²)</span>
                          <span className="font-bold text-amber-600">{formatRupiah(priceKeramik)} / m²</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] text-slate-400">Rp 100.000</span>
                          <input
                            type="range"
                            min="100000"
                            max="350000"
                            step="10000"
                            value={priceKeramik}
                            onChange={(e) => setPriceKeramik(parseInt(e.target.value))}
                            className="w-full accent-amber-500"
                          />
                          <span className="text-[10px] text-slate-400">Rp 350.000</span>
                        </div>
                        <p className="text-right text-xs font-extrabold text-slate-700">Subtotal: {formatRupiah(volumeLantai * priceKeramik)}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAHAP 3: BONGKARAN & PINTU */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h4 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Tahap 3: Pembongkaran & Finishing Kusen Pintu</h4>
                  <p className="text-xs text-slate-500 mt-1">Mengukur biaya bongkaran lantai lama dan finishing kusen kayu berdasarkan dimensi pintu.</p>
                </div>

                {/* Row inputs for Door dimensions */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Jumlah Pintu (Unit)</label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={pintuQty}
                      onChange={(e) => setPintuQty(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Lebar Pintu (Meter)</label>
                    <input
                      type="number"
                      min="0.5"
                      max="2.5"
                      step="0.1"
                      value={pintuWidth}
                      onChange={(e) => setPintuWidth(Math.max(0.5, parseFloat(e.target.value) || 0.8))}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Tinggi Pintu (Meter)</label>
                    <input
                      type="number"
                      min="1.5"
                      max="3.0"
                      step="0.1"
                      value={pintuHeight}
                      onChange={(e) => setPintuHeight(Math.max(1.5, parseFloat(e.target.value) || 2.1))}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Spesifikasi Cat Pintu</label>
                    <select
                      value={specCatPintu}
                      onChange={(e) => setSpecCatPintu(e.target.value as 'Melamik' | 'Duco')}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"
                    >
                      <option value="Melamik">Melamik (Standard)</option>
                      <option value="Duco">Duco (+ Rp 200.000 / Unit)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* 1. Bongkar Lantai Lama */}
                  <div className={`p-5 rounded-2xl border transition-all ${isBongkarChecked ? 'border-amber-200 bg-amber-50/10 shadow-sm' : 'border-slate-100 bg-white/50'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="check-bongkar"
                          checked={isBongkarChecked}
                          onChange={(e) => setIsBongkarChecked(e.target.checked)}
                          className="w-5 h-5 accent-amber-500 rounded cursor-pointer"
                        />
                        <label htmlFor="check-bongkar" className="font-bold text-slate-800 text-sm sm:text-base cursor-pointer">
                          Pembongkaran Lantai Lama (Ubin/Keramik)
                        </label>
                      </div>
                      <span className="text-xs bg-slate-100 px-2.5 py-1 rounded text-slate-600 font-bold">
                        Volume: {volumeLantai.toFixed(2)} m²
                      </span>
                    </div>
                    {isBongkarChecked && (
                      <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Kesulitan Bongkar & Pembuangan Puing (Harga per m²)</span>
                          <span className="font-bold text-amber-600">{formatRupiah(priceBongkar)} / m²</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] text-slate-400">Rp 30.000</span>
                          <input
                            type="range"
                            min="30000"
                            max="100000"
                            step="5000"
                            value={priceBongkar}
                            onChange={(e) => setPriceBongkar(parseInt(e.target.value))}
                            className="w-full accent-amber-500"
                          />
                          <span className="text-[10px] text-slate-400">Rp 100.000</span>
                        </div>
                        <p className="text-right text-xs font-extrabold text-slate-700">Subtotal: {formatRupiah(volumeLantai * priceBongkar)}</p>
                      </div>
                    )}
                  </div>

                  {/* 2. Cat Kusen Pintu */}
                  <div className={`p-5 rounded-2xl border transition-all ${isCatKusenChecked ? 'border-amber-200 bg-amber-50/10 shadow-sm' : 'border-slate-100 bg-white/50'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="check-catkusen"
                          checked={isCatKusenChecked}
                          onChange={(e) => setIsCatKusenChecked(e.target.checked)}
                          className="w-5 h-5 accent-amber-500 rounded cursor-pointer"
                        />
                        <label htmlFor="check-catkusen" className="font-bold text-slate-800 text-sm sm:text-base cursor-pointer">
                          Cat & Finishing Kusen Pintu Kayu
                        </label>
                      </div>
                      <span className="text-xs bg-slate-100 px-2.5 py-1 rounded text-slate-600 font-bold">
                        Volume: {volumeCatKusen.toFixed(2)} m'
                      </span>
                    </div>
                    {isCatKusenChecked && (
                      <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Tingkat Kerapian finishing (Harga per m')</span>
                          <span className="font-bold text-amber-600">{formatRupiah(priceCatKusen)} / m'</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] text-slate-400">Rp 40.000</span>
                          <input
                            type="range"
                            min="40000"
                            max="90000"
                            step="2000"
                            value={priceCatKusen}
                            onChange={(e) => setPriceCatKusen(parseInt(e.target.value))}
                            className="w-full accent-amber-500"
                          />
                          <span className="text-[10px] text-slate-400">Rp 90.000</span>
                        </div>
                        <p className="text-xs text-slate-400">
                          * Tambahan Finishing Duco ({pintuQty} pintu): <strong>{formatRupiah(additionalCatPintu)}</strong>
                        </p>
                        <p className="text-right text-xs font-extrabold text-slate-700">Subtotal: {formatRupiah((volumeCatKusen * priceCatKusen) + additionalCatPintu)}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAHAP 4: MEKANIKAL, ELEKTRIKAL, PLUMBING (MEP) */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h4 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Tahap 4: Mekanikal, Elektrikal, Plumbing (MEP)</h4>
                  <p className="text-xs text-slate-500 mt-1">Estimasi biaya pasang lampu, instalasi jalur kabel, saklar kontak, dan ventilator exhaust.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Item 1: Lampu */}
                  <div className={`p-5 rounded-2xl border transition-all ${isLampuChecked ? 'border-amber-200 bg-amber-50/10' : 'border-slate-100'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="check-lampu"
                          checked={isLampuChecked}
                          onChange={(e) => setIsLampuChecked(e.target.checked)}
                          className="w-5 h-5 accent-amber-500 cursor-pointer"
                        />
                        <label htmlFor="check-lampu" className="font-bold text-slate-800 text-sm cursor-pointer">Lampu LED Baru</label>
                      </div>
                    </div>
                    {isLampuChecked && (
                      <div className="space-y-3 pt-2 border-t border-slate-100/60 text-xs">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-slate-500 font-bold mb-1 uppercase text-[9px]">Jumlah (Unit)</label>
                            <input
                              type="number"
                              min="1"
                              value={lampuQty}
                              onChange={(e) => setLampuQty(Math.max(1, parseInt(e.target.value) || 1))}
                              className="w-full bg-white border border-slate-200 rounded p-1.5 font-mono text-center focus:outline-none focus:border-amber-500"
                            />
                          </div>
                          <div>
                            <label className="block text-slate-500 font-bold mb-1 uppercase text-[9px]">Ukuran Downlight</label>
                            <select
                              value={lampuSize}
                              onChange={(e) => setLampuSize(e.target.value as any)}
                              className="w-full bg-white border border-slate-200 rounded p-1.5 focus:outline-none focus:border-amber-500"
                            >
                              <option value="3 Inch">3 Inch</option>
                              <option value="4 Inch">4 Inch</option>
                              <option value="5 Inch">5 Inch</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] text-slate-500">
                            <span>Harga per unit (LED + Jasa pasang)</span>
                            <span className="font-bold text-amber-600">{formatRupiah(priceLampu)}</span>
                          </div>
                          <input
                            type="range"
                            min="15000"
                            max="100000"
                            step="5000"
                            value={priceLampu}
                            onChange={(e) => setPriceLampu(parseInt(e.target.value))}
                            className="w-full accent-amber-500 mt-1"
                          />
                        </div>
                        <p className="text-right font-extrabold text-slate-700">Subtotal: {formatRupiah(lampuQty * priceLampu)}</p>
                      </div>
                    )}
                  </div>

                  {/* Item 2: Saklar */}
                  <div className={`p-5 rounded-2xl border transition-all ${isSaklarChecked ? 'border-amber-200 bg-amber-50/10' : 'border-slate-100'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="check-saklar"
                          checked={isSaklarChecked}
                          onChange={(e) => setIsSaklarChecked(e.target.checked)}
                          className="w-5 h-5 accent-amber-500 cursor-pointer"
                        />
                        <label htmlFor="check-saklar" className="font-bold text-slate-800 text-sm cursor-pointer">Saklar & Stop Kontak</label>
                      </div>
                    </div>
                    {isSaklarChecked && (
                      <div className="space-y-3 pt-2 border-t border-slate-100/60 text-xs">
                        <div>
                          <label className="block text-slate-500 font-bold mb-1 uppercase text-[9px]">Jumlah (Unit)</label>
                          <input
                            type="number"
                            min="1"
                            value={saklarQty}
                            onChange={(e) => setSaklarQty(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-32 bg-white border border-slate-200 rounded p-1.5 font-mono text-center focus:outline-none focus:border-amber-500"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] text-slate-500">
                            <span>Harga per saklar (Panasonic/Broco)</span>
                            <span className="font-bold text-amber-600">{formatRupiah(priceSaklar)}</span>
                          </div>
                          <input
                            type="range"
                            min="15000"
                            max="50000"
                            step="1000"
                            value={priceSaklar}
                            onChange={(e) => setPriceSaklar(parseInt(e.target.value))}
                            className="w-full accent-amber-500 mt-1"
                          />
                        </div>
                        <p className="text-right font-extrabold text-slate-700">Subtotal: {formatRupiah(saklarQty * priceSaklar)}</p>
                      </div>
                    )}
                  </div>

                  {/* Item 3: Exhaust Fan */}
                  <div className={`p-5 rounded-2xl border transition-all ${isExhaustChecked ? 'border-amber-200 bg-amber-50/10' : 'border-slate-100'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="check-exhaust"
                          checked={isExhaustChecked}
                          onChange={(e) => setIsExhaustChecked(e.target.checked)}
                          className="w-5 h-5 accent-amber-500 cursor-pointer"
                        />
                        <label htmlFor="check-exhaust" className="font-bold text-slate-800 text-sm cursor-pointer">Exhaust Fan (KDK/Maspion)</label>
                      </div>
                    </div>
                    {isExhaustChecked && (
                      <div className="space-y-3 pt-2 border-t border-slate-100/60 text-xs">
                        <div>
                          <label className="block text-slate-500 font-bold mb-1 uppercase text-[9px]">Jumlah (Unit)</label>
                          <input
                            type="number"
                            min="1"
                            value={exhaustQty}
                            onChange={(e) => setExhaustQty(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-32 bg-white border border-slate-200 rounded p-1.5 font-mono text-center focus:outline-none focus:border-amber-500"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] text-slate-500">
                            <span>Harga Exhaust per Unit</span>
                            <span className="font-bold text-amber-600">{formatRupiah(priceExhaust)}</span>
                          </div>
                          <input
                            type="range"
                            min="200000"
                            max="1500000"
                            step="50000"
                            value={priceExhaust}
                            onChange={(e) => setPriceExhaust(parseInt(e.target.value))}
                            className="w-full accent-amber-500 mt-1"
                          />
                        </div>
                        <p className="text-right font-extrabold text-slate-700">Subtotal: {formatRupiah(exhaustQty * priceExhaust)}</p>
                      </div>
                    )}
                  </div>

                  {/* Item 4: Instalasi Listrik */}
                  <div className={`p-5 rounded-2xl border transition-all ${isInstalasiChecked ? 'border-amber-200 bg-amber-50/10' : 'border-slate-100'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="check-instalasi"
                          checked={isInstalasiChecked}
                          onChange={(e) => setIsInstalasiChecked(e.target.checked)}
                          className="w-5 h-5 accent-amber-500 cursor-pointer"
                        />
                        <label htmlFor="check-instalasi" className="font-bold text-slate-800 text-sm cursor-pointer">Instalasi Listrik (Kabel & Pipa)</label>
                      </div>
                    </div>
                    {isInstalasiChecked && (
                      <div className="space-y-3 pt-2 border-t border-slate-100/60 text-xs">
                        <div>
                          <label className="block text-slate-500 font-bold mb-1 uppercase text-[9px]">Jumlah Titik (Ttk)</label>
                          <input
                            type="number"
                            min="1"
                            value={instalasiQty}
                            onChange={(e) => setInstalasiQty(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-32 bg-white border border-slate-200 rounded p-1.5 font-mono text-center focus:outline-none focus:border-amber-500"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] text-slate-500">
                            <span>Harga Instalasi per Titik (Kabel Supreme/Eterna)</span>
                            <span className="font-bold text-amber-600">{formatRupiah(priceInstalasi)}</span>
                          </div>
                          <input
                            type="range"
                            min="150000"
                            max="350000"
                            step="10000"
                            value={priceInstalasi}
                            onChange={(e) => setPriceInstalasi(parseInt(e.target.value))}
                            className="w-full accent-amber-500 mt-1"
                          />
                        </div>
                        <p className="text-right font-extrabold text-slate-700">Subtotal: {formatRupiah(instalasiQty * priceInstalasi)}</p>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            )}

            {/* TAHAP 5: HALAMAN HASIL (REKAPITULASI) */}
            {currentStep === 5 && (
              <div id="print-area" className="space-y-6">
                <div className="border-b border-slate-200 pb-4 flex justify-between items-start flex-wrap gap-4">
                  <div className="text-left">
                    <h4 className="text-xl font-extrabold text-slate-900 font-sans uppercase">Rekapitulasi Estimasi RAB Ruangan</h4>
                    <p className="text-xs text-slate-500 mt-1">Dihasilkan secara instan dan akurat oleh PT Paktukang Teknologi Karyaglobal</p>
                  </div>
                  
                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <Printer size={14} />
                    Cetak RAB / Simpan PDF
                  </button>
                </div>

                {/* Info Room Summary Header for PDF */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-slate-600">
                  <div>
                    <span className="block font-sans text-[10px] font-bold text-slate-400">LEBAR (AVG)</span>
                    <span className="font-bold text-slate-800">{lebarRuangan} meter</span>
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] font-bold text-slate-400">PANJANG (AVG)</span>
                    <span className="font-bold text-slate-800">{panjangRuangan} meter</span>
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] font-bold text-slate-400">TINGGI CEILING</span>
                    <span className="font-bold text-slate-800">{ceilingHeight} meter</span>
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] font-bold text-slate-400">TANGGAL ESTIMASI</span>
                    <span className="font-bold text-slate-800">2026-06-28</span>
                  </div>
                </div>

                {/* Table for calculations */}
                <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-sm">
                  <table className="w-full text-sm text-left text-slate-500">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-100 font-mono">
                      <tr>
                        <th className="px-4 py-3">Nama Item Pekerjaan</th>
                        <th className="px-4 py-3 text-center">Volume</th>
                        <th className="px-4 py-3 text-center">Satuan</th>
                        <th className="px-4 py-3 text-right">Harga Satuan</th>
                        <th className="px-4 py-3 text-right">Total Biaya</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      
                      {/* Plester aci */}
                      {isPlesterChecked && (
                        <tr>
                          <td className="px-4 py-3 font-bold text-slate-800">Plester & Aci Dinding kotor</td>
                          <td className="px-4 py-3 text-center font-mono">{volumeDindingKotor.toFixed(2)}</td>
                          <td className="px-4 py-3 text-center">m²</td>
                          <td className="px-4 py-3 text-right font-mono">{formatRupiah(pricePlester)}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono">{formatRupiah(costPlester)}</td>
                        </tr>
                      )}

                      {/* Cat */}
                      {isCatChecked && (
                        <tr>
                          <td className="px-4 py-3 font-bold text-slate-800">Pengecatan Dinding Interior</td>
                          <td className="px-4 py-3 text-center font-mono">{volumeDindingKotor.toFixed(2)}</td>
                          <td className="px-4 py-3 text-center">m²</td>
                          <td className="px-4 py-3 text-right font-mono">{formatRupiah(priceCat)}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono">{formatRupiah(costCat)}</td>
                        </tr>
                      )}

                      {/* Keramik */}
                      {isKeramikChecked && (
                        <tr>
                          <td className="px-4 py-3 font-bold text-slate-800">Pemasangan Ubin Keramik / SPC</td>
                          <td className="px-4 py-3 text-center font-mono">{volumeLantai.toFixed(2)}</td>
                          <td className="px-4 py-3 text-center">m²</td>
                          <td className="px-4 py-3 text-right font-mono">{formatRupiah(priceKeramik)}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono">{formatRupiah(costKeramik)}</td>
                        </tr>
                      )}

                      {/* Bongkar */}
                      {isBongkarChecked && (
                        <tr>
                          <td className="px-4 py-3 font-bold text-slate-800">Pembongkaran Lantai Lama + Buang Puing</td>
                          <td className="px-4 py-3 text-center font-mono">{volumeLantai.toFixed(2)}</td>
                          <td className="px-4 py-3 text-center">m²</td>
                          <td className="px-4 py-3 text-right font-mono">{formatRupiah(priceBongkar)}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono">{formatRupiah(costBongkar)}</td>
                        </tr>
                      )}

                      {/* Cat Kusen Pintu */}
                      {isCatKusenChecked && (
                        <tr>
                          <td className="px-4 py-3 font-bold text-slate-800">
                            Cat Kusen Pintu ({pintuQty} unit, {specCatPintu})
                          </td>
                          <td className="px-4 py-3 text-center font-mono">{volumeCatKusen.toFixed(2)}</td>
                          <td className="px-4 py-3 text-center">m'</td>
                          <td className="px-4 py-3 text-right font-mono">{formatRupiah(priceCatKusen)}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono">{formatRupiah(costCatKusen)}</td>
                        </tr>
                      )}

                      {/* Lampu */}
                      {isLampuChecked && (
                        <tr>
                          <td className="px-4 py-3 font-bold text-slate-800">Pasang Lampu LED Downlight ({lampuSize})</td>
                          <td className="px-4 py-3 text-center font-mono">{lampuQty}</td>
                          <td className="px-4 py-3 text-center">Unit</td>
                          <td className="px-4 py-3 text-right font-mono">{formatRupiah(priceLampu)}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono">{formatRupiah(costLampu)}</td>
                        </tr>
                      )}

                      {/* Saklar */}
                      {isSaklarChecked && (
                        <tr>
                          <td className="px-4 py-3 font-bold text-slate-800">Pemasangan Saklar & Stop Kontak</td>
                          <td className="px-4 py-3 text-center font-mono">{saklarQty}</td>
                          <td className="px-4 py-3 text-center">Unit</td>
                          <td className="px-4 py-3 text-right font-mono">{formatRupiah(priceSaklar)}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono">{formatRupiah(costSaklar)}</td>
                        </tr>
                      )}

                      {/* Exhaust */}
                      {isExhaustChecked && (
                        <tr>
                          <td className="px-4 py-3 font-bold text-slate-800">Pemasangan Exhaust Ventilator Fan</td>
                          <td className="px-4 py-3 text-center font-mono">{exhaustQty}</td>
                          <td className="px-4 py-3 text-center">Unit</td>
                          <td className="px-4 py-3 text-right font-mono">{formatRupiah(priceExhaust)}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono">{formatRupiah(costExhaust)}</td>
                        </tr>
                      )}

                      {/* Instalasi Listrik */}
                      {isInstalasiChecked && (
                        <tr>
                          <td className="px-4 py-3 font-bold text-slate-800">Instalasi Jalur Kabel & Pipa baru</td>
                          <td className="px-4 py-3 text-center font-mono">{instalasiQty}</td>
                          <td className="px-4 py-3 text-center">Titik</td>
                          <td className="px-4 py-3 text-right font-mono">{formatRupiah(priceInstalasi)}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono">{formatRupiah(costInstalasi)}</td>
                        </tr>
                      )}

                      {/* Grand total row */}
                      <tr className="bg-amber-50 font-bold text-slate-900 text-base border-t-2 border-slate-300">
                        <td colSpan={4} className="px-4 py-4 text-right">Grand Total RAB Keseluruhan:</td>
                        <td className="px-4 py-4 text-right text-lg text-amber-600 font-mono font-black">
                          {formatRupiah(grandTotal)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-xs text-slate-500 leading-normal">
                  <p>
                    * Estimasi di atas merupakan estimasi awal berdasarkan volume kerja kasar. Biaya final dapat berubah setelah dilakukan survey lokasi fisik (Gratis) oleh tim PT Paktukang Teknologi Karyaglobal untuk mendeteksi kesikuan dinding, kelembaban, dan struktur material dasar.
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Stepper Navigation Buttons footer */}
          <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex justify-between items-center">
            <button
              id="stepper-prev"
              onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
              disabled={currentStep === 1}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                currentStep === 1 
                  ? 'text-slate-300 bg-slate-100 cursor-not-allowed' 
                  : 'text-slate-700 bg-white hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <ArrowLeft size={14} />
              Kembali
            </button>

            {/* Step indicators */}
            <div className="hidden sm:block text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
              Langkah {currentStep} dari 5
            </div>

            {currentStep < 5 ? (
              <button
                id="stepper-next"
                onClick={() => setCurrentStep(prev => Math.min(5, prev + 1))}
                className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Berikutnya
                <ArrowRight size={14} />
              </button>
            ) : (
              <a
                href="#survey"
                className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Jadwalkan Survey Lokasi
                <Check size={14} />
              </a>
            )}
          </div>

        </div>

      </div>

      {/* FLOATING CUSTOMER SERVICE BUTTON (BOTTOM RIGHT) */}
      <button
        onClick={handleCSClick}
        className="fixed bottom-6 right-6 bg-slate-900 hover:bg-slate-800 text-white p-3.5 sm:p-4 rounded-full shadow-2xl z-40 flex items-center justify-center border border-slate-800/80 hover:scale-105 transition-all group cursor-pointer animate-bounce"
        title="Hubungi Customer Service via WhatsApp"
        id="floating-cs-button"
      >
        <MessageCircle size={24} className="text-orange-400 fill-orange-400 group-hover:rotate-12 transition-transform" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-300 ease-out inline-block text-xs font-bold font-sans tracking-wide ml-0 group-hover:ml-2 text-white">
          Konsultasi WA
        </span>
      </button>

    </section>
  );
}
