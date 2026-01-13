import React, { useState } from 'react';
import { Send, Mail, MapPin, Phone, Loader2, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'Spark',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to send email');

      setFormStatus('success');
      setFormData({ name: '', email: '', type: 'Spark', message: '' });
    } catch (error) {
      console.error(error);
      alert('Failed to send message. Please try again.');
      setFormStatus('idle');
    }
  };

  return (
    <section id="contact" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-6">
              Let's start your project.
            </h2>
            <p className="text-slate-600 text-lg mb-12">
              Ready to move fast? Fill out the form and we'll be in touch within 24 hours to schedule a kickoff call.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="text-yellow-500" size={24} />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold mb-1">Email us</h3>
                  <p className="text-slate-600">hello@salamasivut.agency</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="text-blue-500" size={24} />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold mb-1">Call us</h3>
                  <p className="text-slate-600">+358 40 123 4567</p>
                  <p className="text-xs text-slate-500 mt-1">Mon-Fri, 9am - 5pm EET</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="text-purple-500" size={24} />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold mb-1">Based in</h3>
                  <p className="text-slate-600">Helsinki, Finland</p>
                  <p className="text-xs text-slate-500 mt-1">Serving clients globally</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Container */}
          <div className="glass-card p-8 rounded-3xl relative overflow-hidden min-h-[520px] flex items-center">
            {formStatus === 'success' ? (
              <div className="w-full flex flex-col items-center justify-center text-center animate-fade-in-up">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-500 animate-[bounce_1s_ease-in-out_1]">
                  <CheckCircle2 size={40} strokeWidth={3} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-600 mb-8 max-w-xs mx-auto">
                  Thanks for contacting us. We'll analyze your request and get back to you with lightning speed.
                </p>
                <button
                  onClick={() => setFormStatus('idle')}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl font-bold transition-colors text-sm"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={`space-y-6 w-full transition-all duration-300 ${formStatus === 'submitting' ? 'opacity-50 grayscale' : 'opacity-100'}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-700">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      disabled={formStatus === 'submitting'}
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-colors placeholder:text-slate-400 shadow-sm disabled:bg-slate-50"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      disabled={formStatus === 'submitting'}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-colors placeholder:text-slate-400 shadow-sm disabled:bg-slate-50"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="type" className="text-sm font-medium text-slate-700">Project Type</label>
                  <div className="relative">
                    <select
                      id="type"
                      name="type"
                      disabled={formStatus === 'submitting'}
                      value={formData.type}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 appearance-none focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-colors shadow-sm disabled:bg-slate-50"
                    >
                      <option value="Spark">Spark (Basic Landing Page)</option>
                      <option value="Bolt">Bolt (Standard Business Site)</option>
                      <option value="Thunder">Thunder (Custom/E-commerce)</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    disabled={formStatus === 'submitting'}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-colors resize-none placeholder:text-slate-400 shadow-sm disabled:bg-slate-50"
                    placeholder="Tell us a bit about your project goals..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full flex items-center justify-center gap-2 bg-yellow-400 text-slate-950 font-bold py-4 rounded-xl hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-yellow-400/30 hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;