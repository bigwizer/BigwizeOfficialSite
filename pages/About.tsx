import React from 'react';
import { Target, Lightbulb, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-slate-50 border-b border-slate-200 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-50/50 pattern-grid-lg opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl">About BigWize</h1>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            We are architects of the digital future, committed to excellence and innovation.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="prose prose-lg prose-slate mx-auto text-center mb-20 max-w-4xl">
          <p className="text-xl leading-relaxed text-slate-700 font-medium">
            BigWize Solutions, LLP is a forward-thinking software development firm specializing in delivering innovative, scalable, and customized technology solutions. We focus on transforming ideas into efficient software products, leveraging cutting-edge technologies such as AI, cloud computing, and enterprise applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div className="text-center group p-6 rounded-2xl hover:bg-slate-50 transition-colors">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-blue-50 border border-blue-100 text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
              <Target className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-600">
              To empower businesses with intelligent software that drives growth, enhances productivity, and provides a competitive edge in the digital era.
            </p>
          </div>
          <div className="text-center group p-6 rounded-2xl hover:bg-slate-50 transition-colors">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-teal-50 border border-teal-100 text-teal-600 mb-6 group-hover:bg-teal-600 group-hover:text-white transition-all shadow-sm">
              <Lightbulb className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-600">
              To be the global partner of choice for enterprises seeking to navigate the complexities of the digital landscape through wise, scalable technology.
            </p>
          </div>
           <div className="text-center group p-6 rounded-2xl hover:bg-slate-50 transition-colors">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-purple-50 border border-purple-100 text-purple-600 mb-6 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-sm">
              <Award className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Values</h3>
            <p className="text-slate-600">
              Innovation, Integrity, and Excellence. We believe in building systems that are not just functional, but secure, efficient, and future-proof.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-10 sm:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-800 to-slate-900"></div>
          <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          
          <div className="lg:flex lg:items-center lg:justify-between relative z-10">
             <div className="lg:w-1/2">
                <h2 className="text-3xl font-extrabold text-white mb-6">Ready to start your journey?</h2>
                <p className="text-lg text-slate-300 mb-8 lg:mb-0">
                  Whether you need legacy modernization or cutting-edge AI integration, our team is ready to help.
                </p>
             </div>
             <div className="lg:w-auto">
                <a href="mailto:info@bigwize.com" className="inline-block bg-white text-brand-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-100 shadow-lg transition-all transform hover:-translate-y-1">
                  Contact Our Team
                </a>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;