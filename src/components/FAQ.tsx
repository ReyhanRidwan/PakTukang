import { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-white border-t border-slate-100 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16" id="faq-header">
          <div className="inline-flex items-center space-x-2 bg-orange-50 border border-orange-200/40 px-3 py-1 rounded-full text-[#F28C28] text-xs font-semibold uppercase tracking-wider">
            <span>Tanya Jawab</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Pertanyaan Yang Sering Diajukan (FAQ)
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Masih bingung mengenai cara kerja, estimasi biaya, atau garansi? Temukan semua jawaban penting yang Anda butuhkan di bawah ini.
          </p>
        </div>

        {/* Accordions List */}
        <div className="space-y-4 text-left" id="faq-accordion-list">
          {FAQS.map((faq) => (
            <div
              key={faq.id}
              id={`faq-item-${faq.id}`}
              className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:border-orange-200/40 transition-colors"
            >
              {/* Question Header */}
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full flex justify-between items-center px-6 py-5 bg-slate-50/50 hover:bg-slate-50 text-left font-bold text-slate-800 text-sm sm:text-base transition-colors duration-200 cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <HelpCircle className="text-[#F28C28] h-5 w-5 shrink-0" />
                  {faq.question}
                </span>
                {openId === faq.id ? (
                  <ChevronUp className="text-[#F28C28] h-5 w-5 shrink-0" />
                ) : (
                  <ChevronDown className="text-slate-400 h-5 w-5 shrink-0" />
                )}
              </button>

              {/* Answer Content */}
              <div
                className={`transition-all duration-300 ease-in-out ${
                  openId === faq.id ? 'max-h-96 border-t border-slate-100 bg-white' : 'max-h-0'
                } overflow-hidden`}
              >
                <div className="px-6 py-5 text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
