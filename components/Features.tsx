import React from 'react';
import { Clock, Code2, Rocket, Layout, Search, ShieldCheck } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Clock className="w-6 h-6 text-yellow-600" />,
      title: "Lightning Fast Delivery",
      description: "We don't drag projects out. Get your fully functional website in as little as 3 days."
    },
    {
      icon: <Rocket className="w-6 h-6 text-blue-600" />,
      title: "High Performance",
      description: "Optimized for speed. We aim for 100/100 Google PageSpeed scores to boost your SEO."
    },
    {
      icon: <Layout className="w-6 h-6 text-purple-600" />,
      title: "Modern Design",
      description: "Clean, fresh, and user-centric designs that look great on mobile, tablet, and desktop."
    },
    {
      icon: <Code2 className="w-6 h-6 text-green-600" />,
      title: "Clean Code",
      description: "Built with modern frameworks like React and Tailwind. Scalable and maintainable."
    },
    {
      icon: <Search className="w-6 h-6 text-pink-600" />,
      title: "SEO Ready",
      description: "Built-in SEO best practices to help your customers find you faster on search engines."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-orange-600" />,
      title: "Secure & Reliable",
      description: "Hosted on global CDNs with SSL certificates included. Secure by default."
    }
  ];

  return (
    <section id="features" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4">
            Why choose Salamasivut?
          </h2>
          <p className="text-slate-600">
            We strip away the complexity and bloat of traditional agencies. We focus on what matters: Speed, Design, and Results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative p-8 rounded-2xl bg-white/70 border border-white/60 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/10 hover:bg-white overflow-hidden"
            >
              {/* Colorful gradient wash on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-50/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              {/* Top Border Gradient */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-white border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-yellow-400/20 group-hover:border-yellow-300 transition-all duration-300">
                  <div className="relative z-10">{feature.icon}</div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-900 transition-colors">
                    {feature.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed group-hover:text-slate-700">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;