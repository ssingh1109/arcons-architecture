'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowDown, Layers, Eye } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero({ onSelectProject }) {
  const [activeHeroView, setActiveHeroView] = useState('aerial'); // 'aerial' | 'elevation'
  const { t, lang } = useLanguage();

  return (
    <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden bg-sand-50 bg-architectural-grid">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Top Eyebrow & Archival Marker */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sand-300 pb-5 mb-10 md:mb-14">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-clay animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-architectural text-charcoal-muted">
              {t.hero.tag}
            </span>
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px] text-charcoal-muted">
            <span className="hidden sm:inline">{t.hero.coordinates}</span>
            <span className="border-l border-sand-300 pl-6">{t.hero.coaBadge}</span>
            <span className="border-l border-sand-300 pl-6 hidden md:inline">{t.hero.legacyBadge}</span>
          </div>
        </div>

        {/* Hero Title & Firm Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-baseline mb-12 md:mb-16">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-charcoal leading-[1.12] tracking-tight">
              {t.hero.headingStart}{' '}
              <span className="italic font-light text-clay">{t.hero.headingAccent}</span>{' '}
              {t.hero.headingEnd}
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="font-sans text-sm md:text-base text-charcoal-muted leading-relaxed">
              {t.hero.subheading}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-architectural text-charcoal hover:text-clay transition-colors border-b border-charcoal hover:border-clay pb-1"
              >
                <span>{t.hero.exploreWorks}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Large Architectural Feature Showcase */}
        <div className="relative border border-sand-300 bg-sand-100 p-2 md:p-3 shadow-[0_20px_50px_-20px_rgba(24,23,21,0.08)]">
          
          {/* Showcase Viewport */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-sand-200">
            <Image
              src={
                activeHeroView === 'aerial'
                  ? '/assets/mpvm-aerial.jpg'
                  : '/assets/mpvm-elevation.jpg'
              }
              alt="Maharishi Patanjali Vidya Mandir Academic Campus"
              fill
              className="object-cover transition-all duration-700 ease-out"
              priority
            />

            {/* Subtle Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent pointer-events-none" />

            {/* View Switcher Overlay Tabs */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-charcoal/85 backdrop-blur-md p-1 rounded-sm border border-white/10 text-sand-50">
              <button
                type="button"
                onClick={() => setActiveHeroView('aerial')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono tracking-wider transition-colors ${
                  activeHeroView === 'aerial'
                    ? 'bg-clay text-sand-50'
                    : 'text-sand-300 hover:text-sand-50'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>{t.hero.aerialMasterplan}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveHeroView('elevation')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono tracking-wider transition-colors ${
                  activeHeroView === 'elevation'
                    ? 'bg-clay text-sand-50'
                    : 'text-sand-300 hover:text-sand-50'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>{t.hero.streetElevation}</span>
              </button>
            </div>

            {/* Project Badge / Caption */}
            <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 text-sand-50">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] uppercase tracking-architectural text-sand-300 bg-white/10 backdrop-blur-sm px-2 py-0.5 rounded">
                    {t.hero.featuredBadge}
                  </span>
                  <span className="font-mono text-[10px] text-sand-300">{t.hero.locationShort}</span>
                </div>
                <h2 className="font-serif text-lg md:text-2xl font-normal text-sand-50 tracking-wide">
                  {t.hero.heroProjectTitle}
                </h2>
                <p className="font-sans text-xs text-sand-300 line-clamp-1 md:line-clamp-none mt-1">
                  {t.hero.heroProjectDesc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject('mpvm-campus')}
                className="self-start md:self-auto bg-sand-50 text-charcoal hover:bg-clay hover:text-sand-50 transition-colors px-4 py-2 text-xs font-mono tracking-wider uppercase"
              >
                {t.hero.viewCaseStudy}
              </button>
            </div>
          </div>

          {/* Technical Specs Strip beneath hero */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 text-[11px] font-mono text-charcoal-muted">
            {t.hero.specs.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-clay">{item.num}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Pillars Summary Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-16 border-t border-sand-300 mt-16">
          {t.hero.stats.map((stat, idx) => (
            <div key={idx} className="group">
              <div className="font-serif text-3xl md:text-4xl text-charcoal font-light group-hover:text-clay transition-colors">
                {stat.value}
              </div>
              <div className="font-sans text-xs font-semibold text-charcoal mt-1 tracking-wider uppercase">
                {stat.label}
              </div>
              <div className="font-mono text-[11px] text-charcoal-muted mt-0.5">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
