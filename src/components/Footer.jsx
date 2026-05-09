import React from 'react';
import { Globe, Mail, MessageSquare } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-100 border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <span className="text-2xl font-bold text-slate-900 tracking-tight block mb-2">
            Buy<span className="text-blue-500">Sense</span>
          </span>
          <p className="text-slate-600 text-sm">
            © 2026 Ecommerce Buy Predictor | Thesis Project
          </p>
        </div>
        
       
      </div>
    </footer>
  );
};

export default Footer;
