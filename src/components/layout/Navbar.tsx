import React from 'react';
import { cn } from '../../lib/utils';
import { mockData } from '../../data/mockData';

interface NavbarProps {
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage }) => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-8 py-6 max-w-screen-2xl mx-auto">
        <a href="#home" className="text-2xl font-black tracking-tighter text-white font-headline">
          {mockData.footer.brand}
        </a>
        <div className="hidden md:flex items-center gap-10">
          {mockData.navigation.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className={cn(
                "font-medium transition-colors text-sm tracking-tighter",
                currentPage === item.label ? "text-white border-b-2 border-white pb-1" : "text-muted-foreground hover:text-white"
              )}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="bg-primary text-primary-foreground px-6 py-2 rounded-full font-bold text-sm hover:opacity-80 transition-opacity active:scale-95 duration-200">
          Projekt starten
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
