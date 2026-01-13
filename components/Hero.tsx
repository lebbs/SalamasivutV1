import React from 'react';
import { ArrowRight, Star, Smartphone, Monitor } from 'lucide-react';

const Hero: React.FC = () => {
   const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const targetId = href.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
         const yOffset = -80;
         const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
         window.scrollTo({ top: y, behavior: 'smooth' });
      }
   };

   return (
      <section className="relative pt-28 pb-12 lg:pt-36 lg:pb-24 overflow-visible">
         <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

               {/* Text Content */}
               <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-6 animate-fade-in-up">
                     <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                     <span className="text-xs font-bold text-slate-600 tracking-wide uppercase">Available for new projects</span>
                  </div>

                  <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl leading-[1.1] mb-6 tracking-tight text-slate-900">
                     Websites built at the speed of <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500 glow-text">Lightning.</span>
                  </h1>

                  <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                     We build ultra-fast, modern websites that convert. From concept to launch in days, not months. Stop waiting, start growing.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                     <a
                        href="#contact"
                        onClick={(e) => handleScroll(e, '#contact')}
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-slate-950 bg-yellow-400 rounded-xl hover:bg-yellow-300 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_20px_30px_-10px_rgba(250,204,21,0.6)] active:scale-95 group"
                     >
                        Get free demo
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                     </a>
                     <a
                        href="#pricing"
                        onClick={(e) => handleScroll(e, '#pricing')}
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-105 active:scale-95 hover:shadow-slate-900/30"
                     >
                        View Pricing
                     </a>
                  </div>

                  <div className="mt-8 flex items-center gap-4 text-sm font-medium text-slate-500">
                     <div className="flex -space-x-2">
                        {[1, 2, 3, 4].map((i) => (
                           <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="Avatar" className="w-full h-full" />
                           </div>
                        ))}
                     </div>
                     <p>Trusted by <span className="text-slate-900 font-bold">50+ businesses</span></p>
                  </div>
               </div>

               {/* Visual Content - Agency Portfolio Showcase */}
               <div className="relative lg:h-[600px] flex items-center justify-center mt-12 lg:mt-0 perspective-[1000px] group">
                  {/* Ambient Background Glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/40 to-purple-200/40 blur-[80px] rounded-full animate-pulse-slow"></div>

                  {/* Main Visual Container */}
                  <div className="relative w-full max-w-[550px] aspect-[4/3] transition-all duration-700 ease-out transform group-hover:rotate-x-2 group-hover:rotate-y-[-2deg] rotate-y-[5deg] rotate-x-[5deg] hover:scale-[1.02] [transform-style:preserve-3d]">

                     {/* Layer 1: The "Desktop" View (Mockup of a sleek dark mode site) */}
                     <div className="absolute inset-0 bg-slate-900 rounded-xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col ring-1 ring-white/10 z-10">
                        {/* Fake Browser Bar */}
                        <div className="h-10 bg-slate-800/50 border-b border-white/5 flex items-center px-4 gap-2">
                           <div className="flex gap-1.5">
                              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                           </div>
                           <div className="ml-4 w-1/3 h-4 bg-slate-700/50 rounded-full"></div>
                        </div>

                        {/* Mock Content */}
                        <div className="p-8 relative flex-1 overflow-hidden">
                           {/* Decorative Background for mock */}
                           <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-bl from-purple-500/20 to-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                           {/* Mock Nav */}
                           <div className="flex justify-between items-center mb-12">
                              <div className="w-8 h-8 rounded-lg bg-indigo-500"></div>
                              <div className="flex gap-4">
                                 <div className="w-16 h-2 bg-slate-700 rounded-full"></div>
                                 <div className="w-16 h-2 bg-slate-700 rounded-full"></div>
                                 <div className="w-16 h-2 bg-slate-700 rounded-full"></div>
                              </div>
                           </div>

                           {/* Mock Hero */}
                           <div className="space-y-6 max-w-sm">
                              <div className="w-24 h-6 bg-indigo-500/20 text-indigo-400 rounded-full text-[10px] flex items-center justify-center font-bold uppercase tracking-wider border border-indigo-500/20">New Arrival</div>
                              <div className="space-y-3">
                                 <div className="w-full h-8 bg-gradient-to-r from-white to-slate-500 rounded-lg opacity-90"></div>
                                 <div className="w-3/4 h-8 bg-gradient-to-r from-white to-slate-500 rounded-lg opacity-90"></div>
                              </div>
                              <div className="w-full h-20 bg-slate-800/50 rounded-lg border border-white/5 mt-4"></div>
                              <div className="flex gap-3 pt-2">
                                 <div className="w-32 h-10 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-600/20"></div>
                                 <div className="w-32 h-10 bg-slate-700 rounded-lg"></div>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Layer 2: The "Mobile" View (Floating phone mockup) */}
                     <div className="absolute -right-6 -bottom-8 w-28 h-56 bg-white rounded-[2rem] border-[6px] border-slate-800 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.3)] z-20 overflow-hidden animate-float" style={{ animationDelay: '1s' }}>
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-slate-800 rounded-b-xl z-30"></div>
                        <div className="w-full h-full bg-slate-50 relative p-3 pt-8 flex flex-col gap-2">
                           <div className="w-8 h-8 rounded-lg bg-indigo-500 mb-2"></div>
                           <div className="w-full h-16 rounded-lg bg-slate-200"></div>
                           <div className="w-full h-8 rounded-lg bg-slate-200/50"></div>
                           <div className="flex-1 rounded-lg bg-indigo-50 border border-indigo-100 p-2">
                              <div className="w-full h-full rounded bg-white/50"></div>
                           </div>
                        </div>
                     </div>

                     {/* Floating Badge: Design */}
                     <div className="absolute -left-8 top-20 animate-float z-30 will-change-transform [transform:translateZ(50px)]" style={{ animationDelay: '0.5s' }}>
                        <div className="glass-card p-3 rounded-xl flex items-center gap-3 pr-5">
                           <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                              <Monitor size={20} />
                           </div>
                           <div>
                              <p className="text-[10px] text-slate-500 font-bold uppercase">Design</p>
                              <p className="text-sm font-bold text-slate-900">Pixel Perfect</p>
                           </div>
                        </div>
                     </div>

                     {/* Floating Badge: Responsive */}
                     <div className="absolute right-8 top-6 animate-float z-30 will-change-transform [transform:translateZ(50px)]" style={{ animationDelay: '2s' }}>
                        <div className="glass-card p-3 rounded-xl flex items-center gap-3 pr-5">
                           <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center text-pink-600">
                              <Smartphone size={20} />
                           </div>
                           <div>
                              <p className="text-[10px] text-slate-500 font-bold uppercase">Responsive</p>
                              <p className="text-sm font-bold text-slate-900">Mobile First</p>
                           </div>
                        </div>
                     </div>

                     {/* Floating Badge: Rating */}
                     <div className="absolute left-12 -bottom-4 animate-float z-30 will-change-transform [transform:translateZ(50px)]" style={{ animationDelay: '1.5s' }}>
                        <div className="glass-card p-2 px-4 rounded-full flex items-center gap-2">
                           <div className="flex text-yellow-400">
                              <Star size={14} fill="currentColor" />
                              <Star size={14} fill="currentColor" />
                              <Star size={14} fill="currentColor" />
                              <Star size={14} fill="currentColor" />
                              <Star size={14} fill="currentColor" />
                           </div>
                           <span className="text-xs font-bold text-slate-900">5.0</span>
                        </div>
                     </div>

                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Hero;