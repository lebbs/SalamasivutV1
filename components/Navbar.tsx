import React, { useState, useEffect } from 'react';
import { Zap, Menu, X } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // If we are very close to the top, clear active section
      if (window.scrollY < 50) {
        setActiveSection('');
        return;
      }

      // Check if we are at the bottom of the page
      if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 50) {
        setActiveSection('contact');
        return;
      }

      const sections = navLinks.map(link => link.href.replace('#', ''));
      // Offset to account for the fixed navbar height (approx 80px) + some breathing room
      const scrollOffset = 100; 
      const scrollPosition = window.scrollY + scrollOffset;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      setIsOpen(false);
      // Manually set active section immediately for instant feedback
      setActiveSection(targetId);
      // Use a custom offset calculation for smoother landing
      const yOffset = -80; // Navbar height
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-white/90 backdrop-blur-xl border-b border-white/50 shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-slate-950 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-yellow-400/30">
              <Zap size={24} fill="currentColor" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-slate-900">
              Salama<span className="text-yellow-500">sivut</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`relative group text-sm font-bold transition-colors cursor-pointer py-2 ${
                    isActive ? 'text-yellow-600' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.name}
                  <span 
                    className={`absolute bottom-0 left-0 h-0.5 bg-yellow-400 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  ></span>
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="px-6 py-2.5 text-sm font-bold text-slate-950 bg-yellow-400 rounded-xl hover:bg-yellow-300 transition-all duration-300 cursor-pointer shadow-lg shadow-yellow-400/20 hover:-translate-y-0.5 hover:shadow-yellow-400/40"
            >
              Start Project
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Dropdown - Compact & Animated */}
      <div 
        className={`md:hidden absolute w-full left-0 top-20 bg-white border-b border-slate-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="block py-3 text-lg font-bold text-slate-600 hover:text-yellow-500 hover:bg-slate-50 rounded-lg px-4 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 pb-2">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="block w-full text-center px-5 py-3 text-base font-bold text-slate-950 bg-yellow-400 rounded-xl hover:bg-yellow-300 transition-colors shadow-lg active:scale-95"
            >
              Start Project
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;