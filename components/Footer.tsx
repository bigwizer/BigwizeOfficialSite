import React from 'react';
import { Linkedin, Youtube, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { PageRoute } from '../types';

interface FooterProps {
  setPage: (page: PageRoute) => void;
}

const Footer: React.FC<FooterProps> = ({ setPage }) => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
               <div className="text-white">
                 {/* Official Checkmark Logo - White for Footer */}
                 <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="5" y="5" width="90" height="90" rx="20" fill="currentColor" />
                    <path d="M28 50 L44 68 L72 32" stroke="#0f172a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                 </svg>
              </div>
              <div className="flex flex-col justify-center">
                <div className="font-bold text-3xl tracking-tight leading-none text-white">
                  BigWize
                </div>
                <span className="text-[0.7rem] uppercase tracking-[0.2em] text-slate-300 font-bold leading-none mt-1">
                  SOLUTIONS
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Big Vision. Wise Solution. <br/>
              Transforming ideas into efficient software products with cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600 transition-all duration-300">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href={CONTACT_INFO.youtube} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:bg-red-600 transition-all duration-300">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 border-l-4 border-brand-500 pl-3">Company</h3>
            <ul className="space-y-3">
              <li><button onClick={() => setPage(PageRoute.HOME)} className="text-slate-400 hover:text-white hover:translate-x-1 transition-all text-sm">Home</button></li>
              <li><button onClick={() => setPage(PageRoute.SERVICES)} className="text-slate-400 hover:text-white hover:translate-x-1 transition-all text-sm">Services</button></li>
              <li><button onClick={() => setPage(PageRoute.PROJECTS)} className="text-slate-400 hover:text-white hover:translate-x-1 transition-all text-sm">Success Stories</button></li>
              <li><button onClick={() => setPage(PageRoute.ABOUT)} className="text-slate-400 hover:text-white hover:translate-x-1 transition-all text-sm">About Us</button></li>
              <li><button onClick={() => setPage(PageRoute.CONTACT)} className="text-slate-400 hover:text-white hover:translate-x-1 transition-all text-sm">Contact</button></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 border-l-4 border-brand-500 pl-3">Expertise</h3>
            <ul className="space-y-3">
              <li className="text-slate-400 text-sm">Software Development</li>
              <li className="text-slate-400 text-sm">Cloud Architecture</li>
              <li className="text-slate-400 text-sm">AI & Machine Learning</li>
              <li className="text-slate-400 text-sm">DevSecOps & Security</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 border-l-4 border-brand-500 pl-3">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <Mail className="h-5 w-5 text-brand-500 shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors break-all">{CONTACT_INFO.email}</a>
              </li>
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <Phone className="h-5 w-5 text-brand-500 shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-600 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} BigWize Solutions, LLP. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <button onClick={() => setPage(PageRoute.POLICY)} className="text-slate-600 hover:text-white text-sm text-xs">Privacy Policy</button>
            <span className="text-slate-800 text-xs">|</span>
            <button className="text-slate-600 hover:text-white text-sm text-xs">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;