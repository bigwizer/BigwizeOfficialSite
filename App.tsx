
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
import Policy from './pages/Policy';
import { PageRoute } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageRoute>(PageRoute.HOME);

  // Simple scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case PageRoute.HOME:
        return <Home setPage={setCurrentPage} />;
      case PageRoute.ABOUT:
        return <About />;
      case PageRoute.SERVICES:
        return <Services />;
      case PageRoute.CONTACT:
        return <Contact />;
      case PageRoute.PROJECTS:
        return <Projects />;
      case PageRoute.POLICY:
        return <Policy />;
      default:
        return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900 bg-slate-50">
      <Navigation currentPage={currentPage} setPage={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer setPage={setCurrentPage} />
    </div>
  );
};

export default App;
