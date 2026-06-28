/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import RABCalculator from './components/RABCalculator';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import SurveyForm from './components/SurveyForm';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Smooth scroll handler
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll spy to update active navigation item dynamically
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'tentang', 'layanan', 'rab-kalkulator', 'portfolio', 'faq', 'survey'];
      const scrollPosition = window.scrollY + 150; // Offset for navbar

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-[#F28C28]/20 selection:text-slate-900 overflow-x-hidden antialiased">
      {/* Premium Top Navigation Bar */}
      <Navbar onNavClick={handleNavClick} activeSection={activeSection} />

      {/* Main Single-Page Sections Container */}
      <main className="flex-grow">
        {/* 1. Hero Banner */}
        <Hero onCtaClick={handleNavClick} />

        {/* 2. Tentang Kami Profile */}
        <About />

        {/* 3. Jasa & Layanan Cards */}
        <Services />

        {/* 4. Interactive RAB Calculator (Split Screen + Stepper in the middle) */}
        <RABCalculator />

        {/* 5. Masonry Grid Portfolio & Lightbox */}
        <Portfolio />

        {/* 6. Slider Testimonial Reviews */}
        <Testimonials />

        {/* 7. FAQ Accordions */}
        <FAQ />

        {/* 8. Mandatory Survey Validation Form with WhatsApp Redirect */}
        <SurveyForm />
      </main>

      {/* 9. SEO & Contact Coordinates Footer */}
      <Footer />
    </div>
  );
}
