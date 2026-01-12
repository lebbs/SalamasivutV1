import React from 'react';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const plans = [
    {
      name: "Spark",
      price: "€990",
      description: "Perfect for personal portfolios or small local businesses.",
      features: [
        "1 Page Website (Landing Page)",
        "Mobile Responsive Design",
        "Contact Form Integration",
        "Fast 3-Day Delivery",
        "Basic SEO Setup",
        "1 Month Support"
      ],
      highlight: false
    },
    {
      name: "Bolt",
      price: "€1,990",
      description: "The standard for growing businesses needing more content.",
      features: [
        "Up to 5 Pages",
        "CMS Integration (Manage Content)",
        "Advanced Analytics Setup",
        "Social Media Integration",
        "Fast 7-Day Delivery",
        "Advanced SEO Optimization",
        "3 Months Support"
      ],
      highlight: true,
      tag: "Most Popular"
    },
    {
      name: "Thunder",
      price: "Custom",
      description: "For complex needs, e-commerce, or web applications.",
      features: [
        "Unlimited Pages",
        "E-commerce Functionality",
        "User Authentication",
        "Custom API Integrations",
        "Priority Development",
        "Dedicated Project Manager",
        "12 Months Support"
      ],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-16 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-200/30 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-slate-600">
            No hidden fees. No hourly billing surprises. Just a flat rate for a lightning-fast result.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <div key={index} className="group relative">
              {/* Animated Border Background */}
              <div 
                className={`absolute -inset-[2px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-r ${
                  plan.highlight 
                    ? 'from-yellow-400 via-orange-500 to-yellow-400' 
                    : 'from-blue-400 via-purple-400 to-blue-400'
                } bg-[length:200%_200%] animate-gradient-xy`}
              />
              
              {/* Card Content */}
              <div 
                className={`relative rounded-3xl p-8 border h-full flex flex-col transition-transform duration-300 group-hover:-translate-y-1 ${
                   plan.highlight 
                    ? 'bg-white/90 border-yellow-200 shadow-xl shadow-yellow-500/10' 
                    : 'glass-card'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 text-xs font-bold uppercase tracking-wider rounded-full z-10 shadow-lg shadow-yellow-500/20">
                    {plan.tag}
                  </div>
                )}

                <div className="mb-8">
                  <h3 className={`text-lg font-medium mb-2 ${plan.highlight ? 'text-yellow-600' : 'text-slate-600'}`}>{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                    {plan.price !== "Custom" && <span className="text-slate-500">/project</span>}
                  </div>
                  <p className="mt-4 text-sm text-slate-500 leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                      <Check className={`w-5 h-5 shrink-0 ${plan.highlight ? 'text-yellow-500' : 'text-slate-400 group-hover:text-blue-500 transition-colors'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href="#contact"
                  onClick={(e) => handleScroll(e, '#contact')}
                  className={`block w-full py-3 px-6 text-center rounded-xl font-bold transition-all relative overflow-hidden group/btn ${
                    plan.highlight 
                      ? 'bg-yellow-400 text-slate-900 shadow-lg shadow-yellow-400/30' 
                      : 'bg-slate-900 text-white group-hover:bg-slate-800'
                  }`}
                >
                  <span className="relative z-10">Choose {plan.name}</span>
                  {plan.highlight && <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;