import { useState, useEffect } from 'react';
import Home from './Home';
import About from './About';
import Services from './Services';
import FAQ from './FAQ';
import Contact from './Contact';
import { mockData } from './data/mockData';

export default function App() {
  const [currentPage, setCurrentPage] = useState('Home');

  // Sync state with URL hash if any
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase() || 'home';
      const item = (mockData.navigation as any[]).find((n: any) => n.slug === hash);
      if (item) {
        setCurrentPage(item.label);
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'Home': return <Home currentPage={currentPage} />;
      case 'Über mich': return <About currentPage={currentPage} />;
      case 'Leistungen': return <Services currentPage={currentPage} />;
      case 'FAQ': return <FAQ currentPage={currentPage} />;
      case 'Kontakt': return <Contact currentPage={currentPage} />;
      default: return <Home currentPage={currentPage} />;
    }
  };

  return (
    <div className="font-sans antialiased text-foreground bg-background">
      {renderPage()}
    </div>
  );
}
