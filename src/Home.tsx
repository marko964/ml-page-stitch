import React from 'react';
import { cn } from './lib/utils';
import { mockData } from './data/mockData';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

const Hero: React.FC = () => {
  const { hero } = mockData.home;
  return (
    <section className="relative h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={hero.bgImage} alt="Background" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-background/60"></div>
      </div>
      <div className="relative z-20 max-w-6xl mx-auto px-8 text-center">
        <div className="inline-block mb-6 px-4 py-1 rounded-full bg-surface-container-high border border-outline-variant/20">
          <span className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary">{hero.tag}</span>
        </div>
        <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-8 text-white whitespace-pre-line">
          {hero.title}
        </h1>
        <p className="max-w-2xl mx-auto text-secondary text-lg md:text-xl font-light leading-relaxed mb-12">
          {hero.description}
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="w-full md:w-auto px-10 py-4 bg-primary text-primary-foreground rounded-full font-bold tracking-tight hover:opacity-90 transition-all">
            {hero.primaryCta}
          </button>
          <button className="w-full md:w-auto px-10 py-4 border border-outline-variant text-white rounded-full font-bold tracking-tight hover:bg-surface-container transition-all">
            {hero.secondaryCta}
          </button>
        </div>
      </div>
    </section>
  );
};

const Process: React.FC = () => {
  const { process } = mockData.home;
  return (
    <section className="py-32 px-8 bg-surface-container-lowest relative overflow-hidden">
      <div className="max-w-screen-xl mx-auto">
        <div className="mb-20 text-center">
          <span className="font-label text-xs uppercase tracking-[0.4em] text-outline mb-4 block">{process.tag}</span>
          <h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter text-white">{process.title}</h2>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-outline-variant/30 hidden md:block"></div>
          <div className="space-y-24 md:space-y-0">
            {process.steps.map((step, index) => (
              <div key={step.id} className={`relative md:flex items-center justify-between ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className={`md:w-5/12 ${index % 2 === 0 ? 'text-right' : 'text-left'} hidden md:block`}>
                  <span className="font-mono text-4xl text-surface-container-highest/30">{step.id}</span>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 hidden md:block"></div>
                <div className="md:w-5/12 bg-surface-container-low p-8 rounded-2xl border border-outline-variant/10 hover:border-outline-variant/30 transition-colors">
                  <span className="md:hidden font-mono text-xs text-outline mb-2 block">{step.id}</span>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-secondary text-sm font-light">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Benefits: React.FC = () => {
  const { benefits } = mockData.home;
  return (
    <section className="py-32 px-8 bg-background relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="mb-16">
          <span className="font-label text-xs uppercase tracking-[0.4em] text-outline mb-4 block">{benefits.tag}</span>
          <h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter text-white">{benefits.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          {benefits.cards.map((card, idx) => (
            <div 
              key={idx}
              className={cn(
                "rounded-3xl border border-outline-variant/10 group flex p-8 relative overflow-hidden",
                card.size === 'large' ? "md:col-span-2 md:row-span-2 bg-surface-container-low flex-col justify-between" :
                card.size === 'wide' ? "md:col-span-2 md:row-span-1 bg-surface-container items-center gap-8" :
                card.size === 'small' && idx === 2 ? "md:col-span-1 md:row-span-1 bg-surface-container-high flex-col justify-between" :
                "md:col-span-1 md:row-span-1 bg-surface-container flex-col justify-between"
              )}
            >
              <div className={cn("relative z-10", card.size === 'wide' ? "flex items-center gap-6" : "")}>
                <span className={cn("text-primary font-bold material-symbols-outlined", card.size === 'large' ? "text-4xl mb-6" : "text-2xl")}>
                  {card.icon}
                </span>
                <div>
                  <h3 className={cn("font-bold text-white mb-1", card.size === 'large' ? "text-3xl mb-4" : "text-xl")}>{card.title}</h3>
                  <p className={cn("text-muted-foreground font-light", card.size === 'large' ? "text-lg max-w-sm" : "text-sm")}>{card.description}</p>
                </div>
              </div>
              {card.bgIcon && (
                <div className="absolute bottom-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <span className="text-[160px] font-bold material-symbols-outlined">{card.bgIcon}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA: React.FC = () => {
  const { cta } = mockData.home;
  return (
    <section className="py-32 bg-background border-t border-outline-variant/10 relative overflow-hidden" id="kontakt">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img src={cta.bgImage} alt="CTA Background" className="w-full h-full object-cover" />
      </div>
      <div className="max-w-screen-xl mx-auto px-8 text-center relative z-10">
        <div className="mb-8">
          <span className="font-label text-xs uppercase tracking-[0.4em] text-outline">{cta.tag}</span>
        </div>
        <h2 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-8 whitespace-pre-line">
          {cta.title}
        </h2>
        <p className="max-w-xl mx-auto text-secondary text-lg font-light leading-relaxed mb-12">
          {cta.description}
        </p>
        <div className="flex justify-center">
          <a href="#" className="inline-flex items-center gap-4 px-12 py-5 bg-white text-primary-foreground rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 group">
            {cta.label}
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default function Home({ currentPage }: { currentPage: string }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar currentPage={currentPage} />
      <main>
        <Hero />
        <Process />
        <Benefits />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
