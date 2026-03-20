import React from 'react';
import { mockData } from '../../data/mockData';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-16 border-t border-outline-variant/10 bg-surface-container-lowest">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 w-full max-w-screen-2xl mx-auto gap-8">
        <div className="text-white font-bold">{mockData.footer.brand}</div>
        <div className="flex gap-8">
          {mockData.footer.links.map((link) => (
            <a key={link.label} href={link.href} className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {mockData.footer.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
