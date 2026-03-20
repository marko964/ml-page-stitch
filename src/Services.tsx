import React from 'react';
import { cn } from './lib/utils';
import { mockData } from './data/mockData';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

export default function Services({ currentPage }: { currentPage: string }) {
  const { services } = mockData;
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar currentPage={currentPage} />
      <main className="pt-32">
        {/* Intro Section */}
        <section className="px-8 max-w-screen-2xl mx-auto mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="font-label text-secondary text-sm tracking-[0.3em] uppercase mb-4 block">{services.intro.tag}</span>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8">
                {services.intro.title.split(' ')[0]} {services.intro.title.split(' ')[1]} <span className="text-secondary">{services.intro.title.split(' ')[2]}</span>
              </h1>
            </div>
            <div className="lg:col-span-4 pb-4">
              <p className="text-muted-foreground text-xl leading-relaxed font-light">
                {services.intro.description}
              </p>
            </div>
          </div>
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-1">
            {services.intro.cards.map((card, idx) => (
              <div key={idx} className="bg-surface-container-low p-12 group hover:bg-surface-container transition-colors duration-500">
                <span className="material-symbols-outlined text-4xl mb-8 block text-primary">{card.icon}</span>
                <h3 className="text-2xl font-bold mb-4 font-headline">{card.title}</h3>
                <p className="text-muted-foreground font-light">{card.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Transformation Section */}
        <section className="mb-32 bg-surface-container-lowest py-32 overflow-hidden">
          <div className="max-w-screen-2xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-8">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter">{services.transformation.title}</h2>
              <p className="font-label text-secondary tracking-widest uppercase text-xs">{services.transformation.tag}</p>
            </div>
            <div className="relative w-full aspect-video rounded-xl overflow-hidden cursor-ew-resize group shadow-2xl">
              <div className="absolute inset-0 z-10 w-1/2 overflow-hidden border-r-2 border-white/50 backdrop-blur-sm">
                <div className="absolute inset-0 w-[200%] bg-neutral-800 flex items-center justify-center">
                  <div className="text-center p-20 opacity-30">
                    <h4 className="text-4xl font-serif italic mb-4">{services.transformation.before.title}</h4>
                    <p>{services.transformation.before.description}</p>
                  </div>
                </div>
                <div className="absolute bottom-8 left-8 bg-black/60 px-4 py-2 rounded font-label text-xs tracking-widest uppercase text-white">{services.transformation.before.label}</div>
              </div>
              <div className="absolute inset-0 z-0 bg-gradient-to-tr from-surface-container-lowest via-surface-container-high to-surface-bright flex items-center justify-center">
                <div className="text-center max-w-2xl px-8">
                  <span className="font-label text-primary text-xs tracking-[0.4em] uppercase block mb-6">{services.transformation.after.tag}</span>
                  <h3 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 italic">{services.transformation.after.title}</h3>
                </div>
                <div className="absolute bottom-8 right-8 bg-white text-black px-4 py-2 rounded font-label text-xs tracking-widest uppercase font-bold">{services.transformation.after.label}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Chatbots Section */}
        <section className="px-8 max-w-screen-2xl mx-auto mb-32">
          <div className="mb-16">
            <span className="font-label text-secondary text-sm tracking-widest uppercase">{services.chatbots.tag}</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mt-4">{services.chatbots.title}</h2>
          </div>
          <div className="flex overflow-x-auto gap-8 pb-12 snap-x scrollbar-hide">
            {services.chatbots.cards.map((card, idx) => (
              <div key={idx} className={cn(
                "min-w-[320px] md:min-w-[450px] snap-center p-8 rounded-xl border relative overflow-hidden flex flex-col h-[400px]",
                card.highlight ? "border-primary/30 shadow-[0_0_40px_rgba(255,255,255,0.05)] bg-[#353434]/40 backdrop-blur-2xl" : "border-white/10 bg-[#353434]/40 backdrop-blur-2xl"
              )}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-xl">{card.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-tighter">{card.title}</h3>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{card.subtitle}</p>
                  </div>
                </div>
                <div className="flex-grow space-y-4">
                  {card.messages.map((m, mIdx) => (
                    <div key={mIdx} className={cn(
                      "p-4 rounded-lg max-w-[80%]",
                      m.type === 'bot' ? "bg-white/5 rounded-tl-none" : "bg-primary text-primary-foreground rounded-tr-none self-end ml-auto"
                    )}>
                      <p className="text-sm font-medium">{m.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center text-muted-foreground">
                  <span className="text-[10px] font-label tracking-widest uppercase">{card.stats}</span>
                  <span className="material-symbols-outlined text-primary text-sm">arrow_forward</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-8 max-w-screen-2xl mx-auto py-32 text-center">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-12">
            Bereit für den <br/>nächsten <span className="text-secondary opacity-30 italic">Level?</span>
          </h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button className="w-full md:w-auto px-12 py-5 bg-primary text-primary-foreground rounded-full font-bold hover:scale-105 transition-transform duration-300">
              {services.cta.primaryLabel}
            </button>
            <button className="w-full md:w-auto px-12 py-5 border border-white/20 rounded-full font-bold hover:bg-white/5 transition-all text-white">
              {services.cta.secondaryLabel}
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
