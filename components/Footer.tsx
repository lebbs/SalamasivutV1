import React from 'react';
import { Zap, Github, Twitter, Linkedin } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms' | 'cookies') => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 pt-12 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6 group" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center text-slate-900 shadow-lg shadow-yellow-400/20 group-hover:scale-105 transition-transform">
                <Zap size={18} fill="currentColor" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Salama<span className="text-yellow-400">sivut</span>
              </span>
            </a>
            <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
              Designing the future of the web at lightning speed. Based in Helsinki, delivering worldwide.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-yellow-400 hover:text-slate-900 hover:-translate-y-1 transition-all duration-300">
                <Github size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-yellow-400 hover:text-slate-900 hover:-translate-y-1 transition-all duration-300">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-yellow-400 hover:text-slate-900 hover:-translate-y-1 transition-all duration-300">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-yellow-400 transition-colors inline-block hover:translate-x-1 duration-200">About</a></li>
              <li><a href="#" className="text-slate-400 hover:text-yellow-400 transition-colors inline-block hover:translate-x-1 duration-200">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-yellow-400 transition-colors inline-block hover:translate-x-1 duration-200">Blog</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-yellow-400 transition-colors inline-block hover:translate-x-1 duration-200">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Legal</h4>
            <ul className="space-y-4">
              <li>
                <button onClick={() => onOpenLegal('privacy')} className="text-slate-400 hover:text-yellow-400 transition-colors inline-block hover:translate-x-1 duration-200 text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('terms')} className="text-slate-400 hover:text-yellow-400 transition-colors inline-block hover:translate-x-1 duration-200 text-left">
                  Terms of Service
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('cookies')} className="text-slate-400 hover:text-yellow-400 transition-colors inline-block hover:translate-x-1 duration-200 text-left">
                  Cookie Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {currentYear} <span className="text-slate-300 hover:text-yellow-400 transition-colors cursor-pointer font-medium">Salamasivut Agency</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-800">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm font-medium text-slate-300">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;