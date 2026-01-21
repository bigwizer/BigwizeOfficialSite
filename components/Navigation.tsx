
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';

interface NavigationProps {
  currentPage: PageRoute;
  setPage: (page: PageRoute) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', value: PageRoute.HOME },
    { name: 'Services', value: PageRoute.SERVICES },
    { name: 'Success Stories', value: PageRoute.PROJECTS },
    { name: 'About', value: PageRoute.ABOUT },
    { name: 'Contact', value: PageRoute.CONTACT },
  ];

  const handleNav = (page: PageRoute) => {
    setPage(page);
    setIsOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-slate-200' 
        : 'bg-white border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav(PageRoute.HOME)}>
            <div className="flex-shrink-0 flex items-center gap-3">
              {/* Official Checkmark Logo */}
              <div className="text-brand-600">
                 <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="5" y="5" width="90" height="90" rx="20" fill="currentColor" />
                    <path d="M28 50 L44 68 L72 32" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                 </svg>
              </div>

              <div className="flex flex-col justify-center">
                <div className="font-bold text-3xl tracking-tight leading-none text-brand-900">
                  BigWize
                </div>
                <span className="text-[0.7rem] uppercase tracking-[0.2em] text-brand-800 font-bold leading-none mt-1">
                  SOLUTIONS
                </span>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => handleNav(link.value)}
                className={`${
                  currentPage === link.value
                    ? 'text-brand-600 font-semibold'
                    : 'text-slate-600 hover:text-brand-600'
                } px-1 py-2 text-sm font-medium transition-colors duration-200 relative group`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-brand-600 transition-all duration-300 ${currentPage === link.value ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            ))}
            <button 
              onClick={() => handleNav(PageRoute.CONTACT)}
              className="bg-brand-900 hover:bg-brand-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-brand-500/30 hover:-translate-y-0.5"
            >
              Get Started
            </button>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-500 hover:text-brand-600 hover:bg-slate-100 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => handleNav(link.value)}
                className={`${
                  currentPage === link.value
                    ? 'text-brand-600 bg-slate-50 font-semibold'
                    : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                } block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
