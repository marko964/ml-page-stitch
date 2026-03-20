import React from 'react';
import { cn } from './lib/utils';
import { mockData } from './data/mockData';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

export default function Contact({ currentPage }: { currentPage: string }) {
  const { contact } = mockData;
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar currentPage={currentPage} />
      <main className="pt-32 pb-24 px-6 md:px-12 max-w-screen-2xl mx-auto">
        {/* Hero Header */}
        <header className="mb-24">
          <div className="inline-block px-4 py-1.5 mb-6 bg-surface-container-high rounded-full">
            <span className="font-label text-xs uppercase tracking-widest text-secondary">{contact.hero.bagde}</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white max-w-4xl leading-[0.9]">
            Lass uns etwas <span className="text-muted-foreground/30">Bedeutendes</span> bauen.
          </h1>
        </header>

        {/* Asymmetric Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Form Section */}
          <section className="lg:col-span-7 space-y-12">
            <div className="bg-surface-container-low p-10 md:p-16 rounded-xl border border-outline-variant/10">
              <h2 className="font-headline text-3xl font-bold mb-10 text-white">{contact.form.title}</h2>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {contact.form.fields.map((field, idx) => (
                    <div key={idx} className="space-y-2">
                      <label className="font-label text-xs uppercase tracking-widest text-secondary ml-1">{field.label}</label>
                      <input 
                        type={field.type} 
                        className="w-full bg-surface-container-highest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground/50 transition-all outline-none" 
                        placeholder={field.placeholder}
                      />
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest text-secondary ml-1">{contact.form.selectLabel}</label>
                  <select className="w-full bg-surface-container-highest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary text-foreground appearance-none transition-all outline-none">
                    {contact.form.options.map((opt, idx) => (
                      <option key={idx}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest text-secondary ml-1">{contact.form.messageLabel}</label>
                  <textarea 
                    className="w-full bg-surface-container-highest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground/50 transition-all outline-none resize-none" 
                    placeholder={contact.form.messagePlaceholder} 
                    rows={5}
                  />
                </div>
                <button className="w-full md:w-auto bg-primary text-primary-foreground px-12 py-5 rounded-full font-bold text-lg hover:opacity-80 transition-all flex items-center justify-center gap-3">
                  {contact.form.buttonLabel}
                  <span className="material-symbols-outlined text-xl">arrow_forward</span>
                </button>
              </form>
            </div>

            {/* Technical Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {contact.info.map((info, idx) => (
                <div key={idx} className={cn(
                  "bg-surface-container-lowest p-8 rounded-xl border-l-2",
                  info.color === 'primary' ? "border-primary" : "border-outline-variant"
                )}>
                  <span className="font-label text-xs text-secondary block mb-2">{info.label}</span>
                  <p className="font-headline text-xl font-bold text-white">{info.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Cal.com Placeholder */}
          <section className="lg:col-span-5 lg:sticky lg:top-36">
            <div className="bg-surface-container-high rounded-xl overflow-hidden shadow-2xl border border-outline-variant/10">
              <div className="bg-surface-container-highest px-6 py-4 flex items-center justify-between border-b border-white/5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/40"></div>
                </div>
                <span className="font-label text-[10px] uppercase tracking-widest text-secondary">{contact.calendar.tag}</span>
                <div className="w-12"></div>
              </div>
              <div className="aspect-[4/5] bg-surface-container flex flex-col p-8 items-center justify-center text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                <div className="relative z-10 space-y-8 max-w-xs">
                  <div className="w-20 h-20 bg-surface-container-highest rounded-full mx-auto flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-primary">calendar_today</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{contact.calendar.title}</h3>
                    <p className="text-sm text-secondary leading-relaxed">{contact.calendar.description}</p>
                  </div>
                  <div className="space-y-3">
                    <div className="w-full h-12 bg-surface-container-low rounded-lg animate-pulse"></div>
                    <div className="w-full h-12 bg-surface-container-low rounded-lg animate-pulse"></div>
                    <div className="w-full h-12 bg-surface-container-low rounded-lg animate-pulse"></div>
                  </div>
                  <button className="w-full border border-outline-variant text-white py-4 rounded-lg font-bold hover:bg-white hover:text-black transition-all">
                    {contact.calendar.buttonLabel}
                  </button>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
              {contact.trust.map((badge, idx) => (
                <img key={idx} src={badge.logo} alt={badge.name} className="h-6" />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
