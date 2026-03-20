import React from 'react';
import { cn } from './lib/utils';
import { mockData } from './data/mockData';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

export default function FAQ({ currentPage }: { currentPage: string }) {
  const { faq } = mockData;
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar currentPage={currentPage} />
      <main className="pt-32 pb-24 px-6 md:px-12">
        {/* Hero Section */}
        <section className="max-w-screen-xl mx-auto text-center mb-24">
          <span className="font-label text-xs uppercase tracking-[0.3em] text-secondary mb-6 block">{faq.hero.tag}</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-white mb-8 whitespace-pre-line">
            {faq.hero.title}
          </h1>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg leading-relaxed">
            {faq.hero.description}
          </p>
        </section>

        {/* Bento FAQ Grid */}
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
          {faq.categories.map((cat, idx) => {
            if (cat.type === 'card') {
              return (
                <div key={idx} className="md:col-span-4 bg-surface-container-low p-10 rounded-lg flex flex-col justify-between aspect-square md:aspect-auto">
                  <div>
                    <span className="material-symbols-outlined text-4xl mb-6 text-primary">{cat.icon}</span>
                    <h3 className="font-headline text-2xl font-bold text-white mb-4">{cat.title}</h3>
                    <p className="text-muted-foreground text-sm font-label">{cat.description}</p>
                  </div>
                  <div className="font-label text-[10px] uppercase tracking-widest text-secondary mt-4">Kategorie {cat.id}</div>
                </div>
              );
            }
            if (cat.type === 'questions') {
              return (
                <div key={idx} className="md:col-span-8 bg-surface-container p-10 rounded-lg flex flex-col justify-center">
                  <div className="flex flex-col gap-10">
                    {cat.items?.map((item, iIdx) => (
                      <div key={iIdx} className="group border-b border-outline-variant/20 pb-8 cursor-pointer">
                        <div className="flex justify-between items-center gap-4">
                          <h4 className="font-headline text-xl font-bold text-white group-hover:text-primary transition-colors">{item.q}</h4>
                          <span className="material-symbols-outlined text-secondary group-hover:rotate-45 transition-transform">add</span>
                        </div>
                        <div className="mt-4 text-muted-foreground leading-relaxed max-w-2xl">
                          {item.a}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            if (cat.type === 'tech') {
               return (
                <div key={idx} className="md:col-span-7 bg-surface-container-high p-10 rounded-lg">
                  <div className="flex flex-col gap-10">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="material-symbols-outlined text-white">{cat.icon}</span>
                      <h3 className="font-headline text-2xl font-bold text-white">{cat.title}</h3>
                    </div>
                    {cat.items?.map((item, iIdx) => (
                      <div key={iIdx} className="group border-b border-outline-variant/20 pb-8 cursor-pointer">
                        <div className="flex justify-between items-center gap-4">
                          <h4 className="font-headline text-lg font-bold text-white group-hover:text-primary transition-colors">{item.q}</h4>
                          <span className="material-symbols-outlined text-secondary group-hover:rotate-45 transition-transform">add</span>
                        </div>
                        <div className={cn("mt-4 text-muted-foreground leading-relaxed", iIdx === 0 ? "text-sm font-label uppercase tracking-wider" : "")}>
                          {item.a}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            if (cat.type === 'cta') {
              return (
                <div key={idx} className="md:col-span-5 bg-surface-bright/10 p-10 rounded-lg flex flex-col justify-end relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-[120px] text-white">{cat.icon}</span>
                  </div>
                  <div className="relative z-10">
                    <h3 className="font-headline text-3xl font-black text-white mb-4">{cat.title}</h3>
                    <p className="text-muted-foreground mb-8">{cat.description}</p>
                    <button className="w-full bg-white text-surface-container-lowest py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-muted transition-colors">
                      {cat.buttonLabel}
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        {/* Featured Resource */}
        <section className="max-w-screen-xl mx-auto mt-32 relative py-24 rounded-lg overflow-hidden bg-neutral-900">
          <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: `url(${faq.resource.bgImage})` }}></div>
          <div className="relative z-10 px-12 text-center">
            <h2 className="font-headline text-4xl font-bold text-white mb-6">{faq.resource.title}</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-10">{faq.resource.description}</p>
            <a href="#" className="inline-flex items-center gap-3 font-label text-sm uppercase tracking-widest text-white border border-white/20 px-10 py-4 rounded-full hover:bg-white hover:text-surface-container-lowest transition-all">
              {faq.resource.label}
              <span className="material-symbols-outlined text-sm">{faq.resource.icon}</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
