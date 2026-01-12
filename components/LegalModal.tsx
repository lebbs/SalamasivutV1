import React, { useEffect } from 'react';
import { X, Shield, FileText, Cookie } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'privacy' | 'terms' | 'cookies' | null;
}

const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, type }) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !type) return null;

  const getIcon = () => {
    switch (type) {
      case 'privacy': return <Shield className="w-6 h-6 text-green-500" />;
      case 'terms': return <FileText className="w-6 h-6 text-blue-500" />;
      case 'cookies': return <Cookie className="w-6 h-6 text-orange-500" />;
      default: return null;
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'privacy': return 'Privacy Policy';
      case 'terms': return 'Terms of Service';
      case 'cookies': return 'Cookie Policy';
      default: return '';
    }
  };

  const getContent = () => {
    switch (type) {
      case 'privacy':
        return (
          <div className="space-y-4">
            <p>Last updated: October 2023</p>
            
            <h4 className="text-lg font-bold text-slate-900 mt-6">1. Information We Collect</h4>
            <p>At Salamasivut, we collect information that you provide directly to us. This includes:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Contact information (name, email address, phone number) when you fill out our forms.</li>
              <li>Project details and preferences provided during consultation.</li>
              <li>Usage data when you visit our website (via cookies).</li>
            </ul>

            <h4 className="text-lg font-bold text-slate-900 mt-6">2. How We Use Information</h4>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Respond to your inquiries and provide customer service.</li>
              <li>Send you technical notices, updates, and administrative messages.</li>
              <li>Communicate with you about products, services, offers, and events.</li>
            </ul>

            <h4 className="text-lg font-bold text-slate-900 mt-6">3. Data Protection</h4>
            <p>We implement reasonable security measures to protect your personal information. However, no security system is impenetrable and we cannot guarantee the security of our systems 100%.</p>
          </div>
        );
      case 'terms':
        return (
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-slate-900 mt-6">1. Acceptance of Terms</h4>
            <p>By accessing and using the Salamasivut website and services, you accept and agree to be bound by the terms and provision of this agreement.</p>

            <h4 className="text-lg font-bold text-slate-900 mt-6">2. Service Description</h4>
            <p>Salamasivut provides web design and development services. Specific deliverables, timelines, and costs are defined in individual project proposals or contracts.</p>

            <h4 className="text-lg font-bold text-slate-900 mt-6">3. Intellectual Property</h4>
            <p>Upon full payment, the client owns the final website design and code. Salamasivut retains the right to use the finished project for portfolio and marketing purposes unless a non-disclosure agreement (NDA) is signed.</p>

            <h4 className="text-lg font-bold text-slate-900 mt-6">4. Limitation of Liability</h4>
            <p>In no event shall Salamasivut be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use our services.</p>
          </div>
        );
      case 'cookies':
        return (
          <div className="space-y-4">
            <p>This Cookie Policy explains how Salamasivut uses cookies and similar technologies to recognize you when you visit our website.</p>

            <h4 className="text-lg font-bold text-slate-900 mt-6">1. What are cookies?</h4>
            <p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. They are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>

            <h4 className="text-lg font-bold text-slate-900 mt-6">2. Why do we use cookies?</h4>
            <p>We use cookies for several reasons:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Essential Cookies:</strong> These are strictly necessary to provide you with services available through our website.</li>
              <li><strong>Analytics Cookies:</strong> These collect information that is used either in aggregate form to help us understand how our website is being used or how effective our marketing campaigns are.</li>
            </ul>

            <h4 className="text-lg font-bold text-slate-900 mt-6">3. How can you control cookies?</h4>
            <p>You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[85vh] flex flex-col overflow-hidden animate-fade-in-up transform transition-all">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
              {getIcon()}
            </div>
            <h3 className="text-xl font-display font-bold text-slate-900">{getTitle()}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto text-slate-600 space-y-4 leading-relaxed text-sm md:text-base">
          {getContent()}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10 active:scale-95"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;