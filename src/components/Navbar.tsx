import { useState, useEffect } from 'react';
import { Menu, X, Hammer, Calculator } from 'lucide-react';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'rab-kalkulator', label: 'Hitung RAB', icon: Calculator },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'faq', label: 'FAQ' },
    { id: 'survey', label: 'Survey Lokasi' },
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-gray-100'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            id="navbar-logo"
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => handleItemClick('hero')}
          >
            <div className="bg-[#F28C28] p-2 rounded-lg text-white shadow-sm transition-transform group-hover:rotate-12 duration-200">
              <Hammer size={24} />
            </div>
            <div>
              <span className="text-xl font-bold font-sans tracking-tight text-slate-900">
                Pak<span className="text-[#F28C28]">tukang</span>
              </span>
              <p className="text-[9px] font-mono tracking-wider text-slate-500 uppercase leading-none">
                PT Paktukang Teknologi Karyaglobal
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[#F28C28] bg-orange-50'
                    : 'text-slate-600 hover:text-[#F28C28] hover:bg-slate-50'
                }`}
              >
                {item.icon && <item.icon size={15} />}
                {item.label}
              </button>
            ))}
            <button
              id="nav-cta-button"
              onClick={() => handleItemClick('survey')}
              className="ml-4 bg-[#F28C28] hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              Survey Gratis
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 p-1.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden bg-white border-b border-gray-200 shadow-xl overflow-hidden transition-all duration-300"
        >
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-item-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium flex items-center gap-2 ${
                  activeSection === item.id
                    ? 'text-[#F28C28] bg-orange-50 font-semibold'
                    : 'text-slate-600 hover:text-[#F28C28] hover:bg-slate-50'
                }`}
              >
                {item.icon && <item.icon size={18} />}
                {item.label}
              </button>
            ))}
            <div className="px-4 pt-4 border-t border-gray-100">
              <button
                id="mobile-nav-cta"
                onClick={() => handleItemClick('survey')}
                className="w-full bg-[#F28C28] hover:bg-orange-600 text-white py-3 rounded-lg text-center font-bold shadow-md transition-colors"
              >
                Konsultasi & Survey Gratis
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
