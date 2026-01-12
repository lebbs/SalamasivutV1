import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import CookieConsent from './components/CookieConsent';
import { Zap } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openLegal = (type: 'privacy' | 'terms' | 'cookies') => {
    setLegalType(type);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-yellow-400 selection:text-slate-950 overflow-x-hidden relative">
      <Navbar scrolled={scrolled} />
      
      <main className="relative z-10">
        <Hero />
        <Features />
        <Pricing />
        <Contact />
      </main>

      <Footer onOpenLegal={openLegal} />
      
      {/* Global Modals & Overlays */}
      <LegalModal 
        isOpen={!!legalType} 
        onClose={() => setLegalType(null)} 
        type={legalType} 
      />
      
      <CookieConsent onOpenPolicy={() => openLegal('cookies')} />

      {/* Background Ambience - Light Theme */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Colorful blobs for glass effect */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400/20 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-yellow-400/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-purple-400/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  );
};

export default App;