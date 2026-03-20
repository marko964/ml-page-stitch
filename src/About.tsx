import React from 'react';
import { cn } from './lib/utils';
import { mockData } from './data/mockData';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

export default function About({ currentPage }: { currentPage: string }) {
  const { about } = mockData;
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar currentPage={currentPage} />
      <main>
        {/* Hero Section */}
        <section className="relative pt-40 pb-24 md:pt-56 md:pb-32 overflow-hidden px-8">
          <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row gap-16 items-start">
            <div className="w-full md:w-1/2">
              <span className="font-label text-secondary uppercase tracking-[0.3em] text-xs mb-6 block">{about.hero.tag}</span>
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-[0.9] mb-8 whitespace-pre-line">
                {about.hero.title}
              </h1>
              <p className="text-xl text-secondary max-w-lg leading-relaxed font-light">
                {about.hero.description}
              </p>
            </div>
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container-low grayscale hover:grayscale-0 transition-all duration-700">
                <img src={about.hero.image} alt="Portrait" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-surface-container-high p-6 rounded-lg hidden md:block border border-outline-variant/10">
                <p className="font-label text-[10px] uppercase tracking-widest text-secondary mb-1">Status</p>
                <p className="font-mono text-sm text-primary">{about.hero.status}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section className="py-24 px-8 bg-surface-container-lowest">
          <div className="max-w-screen-2xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <h2 className="text-4xl font-bold tracking-tight text-white mb-4">{about.expertise.title}</h2>
                <p className="text-secondary">{about.expertise.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {about.expertise.cards.map((card, idx) => (
                <div key={idx} className="bg-surface-container p-10 rounded-lg flex flex-col justify-between group transition-all duration-500 hover:bg-surface-container-high">
                  <div>
                    <span className="material-symbols-outlined text-4xl text-primary mb-8 block">{card.icon}</span>
                    <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
                    <p className="text-secondary font-light leading-relaxed">{card.description}</p>
                  </div>
                  <div className="mt-12">
                    <ul className="font-mono text-xs space-y-2 text-primary/60">
                      {card.tags.map((tag, tIdx) => (
                        <li key={tIdx}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-32 px-8">
          <div className="max-w-screen-lg mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-4">
                <h2 className="font-label text-sm uppercase tracking-[0.4em] text-secondary sticky top-32">{about.philosophy.tag}</h2>
              </div>
              <div className="md:col-span-8">
                <div className="space-y-12">
                  <p className="text-3xl font-light leading-snug text-white italic">
                    "{about.philosophy.quote}"
                  </p>
                  <div className="space-y-6 text-secondary leading-loose text-lg font-light">
                    {about.philosophy.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="bg-gradient-to-br from-surface-container-high to-surface-container-lowest rounded-lg p-12 md:p-24 text-center border border-outline-variant/10">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-8">{about.cta.title}</h2>
              <p className="text-secondary text-lg mb-12 max-w-xl mx-auto">{about.cta.description}</p>
              <div className="flex flex-col md:flex-row gap-6 justify-center">
                <button className="bg-primary text-primary-foreground font-bold px-10 py-4 rounded-full text-lg hover:opacity-80 transition-all">
                  {about.cta.primaryLabel}
                </button>
                <button className="border border-outline-variant text-white font-bold px-10 py-4 rounded-full text-lg hover:bg-white hover:text-black transition-all">
                  {about.cta.secondaryLabel}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
