import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

interface CookieConsentProps {
  onOpenPolicy: () => void;
}

const CookieConsent: React.FC<CookieConsentProps> = ({ onOpenPolicy }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem('salamasivut-cookie-consent');
    if (!consent) {
      // Small delay to make it feel natural
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('salamasivut-cookie-consent', 'true');
    setIsVisible(false);
  };

  const handleDecline = () => {
    // In a real app, you would handle decline logic here (disable analytics)
    localStorage.setItem('salamasivut-cookie-consent', 'false');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-fade-in-up">
      <div className="max-w-7xl mx-auto">
        <div className="bg-slate-900/95 backdrop-blur-md border border-slate-800 p-6 rounded-2xl shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-slate-800 rounded-xl shrink-0">
              <Cookie className="text-yellow-400" size={24} />
            </div>
            <div>
              <h3 className="text-white font-bold mb-1">We use cookies</h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
                <button 
                  onClick={onOpenPolicy}
                  className="ml-1 text-yellow-400 hover:text-yellow-300 underline underline-offset-2 transition-colors"
                >
                  Read our Cookie Policy
                </button>
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
            <button 
              onClick={handleDecline}
              className="flex-1 md:flex-none px-4 py-2.5 text-slate-300 font-medium hover:text-white transition-colors"
            >
              Decline
            </button>
            <button 
              onClick={handleAccept}
              className="flex-1 md:flex-none px-6 py-2.5 bg-yellow-400 text-slate-900 font-bold rounded-xl hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-400/20"
            >
              Accept Cookies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;