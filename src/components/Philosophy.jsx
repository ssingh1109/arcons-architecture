'use client';

import { Compass, Ruler, ShieldCheck, CheckSquare } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Philosophy() {
  const { t } = useLanguage();
  const icons = [Compass, Ruler, CheckSquare, ShieldCheck];

  return (
    <section id="philosophy" className="py-24 md:py-32 bg-sand-100/60 border-t border-sand-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Tag */}
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono text-xs uppercase tracking-architectural text-clay">
            {t.philosophy.tag}
          </span>
        </div>

        {/* Large Editorial Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-normal leading-[1.18]">
              {t.philosophy.quoteStart}{' '}
              <span className="italic font-light text-clay">{t.philosophy.quoteAccent}</span>
              {t.philosophy.quoteEnd}
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-4 text-charcoal-muted font-sans text-sm md:text-base leading-relaxed">
            <p>{t.philosophy.p1}</p>
            <p>{t.philosophy.p2}</p>
          </div>
        </div>

        {/* 4 Architectural Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-sand-300">
          {t.philosophy.principles.map((p, idx) => {
            const Icon = icons[idx] || Compass;
            return (
              <div
                key={idx}
                className="bg-sand-50 p-6 border border-sand-200/80 hover:border-clay/40 transition-colors shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded bg-sand-100 text-clay flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="font-mono text-xs text-clay mb-1">0{idx + 1}.</div>
                  <h3 className="font-serif text-xl text-charcoal font-normal mb-2">
                    {p.title}
                  </h3>
                  <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Archival Callout Strip */}
        <div className="mt-16 p-8 bg-charcoal text-sand-50 border border-charcoal flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-2xl">
            <span className="font-mono text-[10px] uppercase tracking-architectural text-clay">
              {t.philosophy.milestoneTag}
            </span>
            <h4 className="font-serif text-xl md:text-2xl font-normal text-sand-50">
              {t.philosophy.milestoneTitle}
            </h4>
            <p className="font-sans text-xs text-sand-300 leading-relaxed">
              {t.philosophy.milestoneDesc}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right font-mono text-xs text-sand-300 hidden sm:block">
              <div>Est. 1997</div>
              <div className="text-clay">Prayagraj, UP</div>
            </div>
            <a
              href="#contact"
              className="bg-sand-50 text-charcoal hover:bg-clay hover:text-sand-50 transition-colors px-5 py-2.5 text-xs font-mono uppercase tracking-architectural"
            >
              {t.philosophy.milestoneButton}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
