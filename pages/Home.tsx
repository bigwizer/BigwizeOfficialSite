import React from 'react';
import { ArrowRight, Activity, Shield, Zap, CheckCircle2 } from 'lucide-react';
import { PageRoute } from '../types';

interface HomeProps {
  setPage: (page: PageRoute) => void;
}

const Home: React.FC<HomeProps> = ({ setPage }) => {
  return (
    <div className="flex flex-col bg-white">
      {/* Hero Section with Big Banner Image */}
      <section className="relative h-screen max-h-[850px] min-h-[650px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" 
            alt="Modern Office Technology" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/70 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-sm font-medium mb-8 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-green-400 mr-2.5 animate-pulse"></span>
              Next-Gen Software Solutions
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
              Big Vision. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-white">Wise Solution.</span>
            </h1>
            <p className="mt-6 text-xl text-slate-100 max-w-2xl mx-auto leading-relaxed drop-shadow-md font-medium">
              Empowering businesses with intelligent software, cloud modernization, and AI-driven insights to gain a competitive edge in the digital era.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">
              <button
                onClick={() => setPage(PageRoute.SERVICES)}
                className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-600/30 transition-all hover:scale-105"
              >
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Why Choose BigWize?</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">We blend technical expertise with strategic vision to deliver software that matters.</p>
          </div>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:border-brand-200 hover:shadow-2xl transition-all group duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-500/30 group-hover:scale-110 transition-transform duration-300">
                <Activity className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Scalable Architecture</h3>
              <p className="text-slate-600 leading-relaxed">From startup prototypes to enterprise systems, we build software using microservices and cloud-native patterns that grow with you.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:border-accent-200 hover:shadow-2xl transition-all group duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-accent-500/30 group-hover:scale-110 transition-transform duration-300">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AI & Performance</h3>
              <p className="text-slate-600 leading-relaxed">Leveraging Generative AI, Machine Learning, and deep optimization to give your applications a massive speed boost.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:border-indigo-200 hover:shadow-2xl transition-all group duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Secure by Design</h3>
              <p className="text-slate-600 leading-relaxed">Security is integral to our SDLC. We implement strict compliance frameworks and vulnerability assessments to protect your data.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Highlight Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-12 lg:mb-0">
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
                Transforming Ideas into <br/>
                <span className="text-brand-600">Efficient Software Products</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                BigWize Solutions, LLP is a forward-thinking software development firm specializing in delivering innovative, scalable, and customized technology solutions.
              </p>
              <ul className="space-y-5">
                {[
                  'Cloud Migration & Modernization', 
                  'AI/ML Model Development', 
                  'High-Performance Computing'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700 font-medium bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                    <CheckCircle2 className="h-6 w-6 text-brand-600 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <button onClick={() => setPage(PageRoute.ABOUT)} className="text-brand-700 bg-white border border-slate-200 hover:bg-slate-50 px-6 py-3 rounded-full font-bold transition-colors flex items-center shadow-sm">
                  Learn more about us <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="relative rounded-2xl shadow-2xl overflow-hidden border border-slate-200 group">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                alt="Data Analytics" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;