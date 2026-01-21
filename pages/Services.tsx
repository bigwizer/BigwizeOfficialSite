import React from 'react';
import { SERVICES_DATA } from '../constants';
import { Check } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl font-extrabold text-brand-900 sm:text-5xl">Our Services</h1>
          <p className="mt-4 text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive technology solutions designed to modernize your business and accelerate growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:border-brand-200 hover:shadow-2xl transition-all duration-300 flex flex-col hover:-translate-y-2 group relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-400 to-brand-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <div className="p-8 flex-1">
                  
                  {/* Beautiful Icon Container */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center mb-6 shadow-lg shadow-brand-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-brand-900 mb-3 group-hover:text-brand-600 transition-colors">{service.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3 pt-6 border-t border-slate-100">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start">
                        <div className="bg-green-50 rounded-full p-0.5 mt-0.5 mr-3 shrink-0">
                           <Check className="h-3.5 w-3.5 text-green-600" strokeWidth={3} />
                        </div>
                        <span className="text-sm text-slate-700 font-medium">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;