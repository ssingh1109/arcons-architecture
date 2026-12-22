'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ProjectModal({ project, onClose }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  const images = project.gallery || [project.heroImage];
  const m = t.projects.modal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-charcoal/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-sand-50 border border-sand-300 shadow-2xl overflow-y-auto z-10 flex flex-col">
        
        {/* Top Sticky Header */}
        <div className="sticky top-0 z-20 bg-sand-50/95 backdrop-blur-md px-6 py-4 border-b border-sand-300 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-architectural text-clay bg-sand-100 px-2 py-0.5 border border-sand-300">
              {t.projects.categories[project.categorySlug] || project.category}
            </span>
            <span className="font-mono text-xs text-charcoal-muted">
              {project.year} • {project.location}
            </span>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="p-1.5 text-charcoal-muted hover:text-charcoal hover:bg-sand-200 transition-colors rounded-sm"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-10 space-y-8">
          
          {/* Main Visual Display */}
          <div className="space-y-3">
            <div className="relative aspect-[16/10] md:aspect-[16/9] w-full overflow-hidden bg-sand-200 border border-sand-300">
              <Image
                src={images[selectedImage]}
                alt={project.title}
                fill
                className="object-cover transition-opacity duration-300"
                priority
              />
            </div>

            {/* Gallery Thumbnail Strip (if multiple images) */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 pt-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-24 h-16 border overflow-hidden transition-all ${
                      selectedImage === idx
                        ? 'border-clay ring-2 ring-clay/20'
                        : 'border-sand-300 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`View ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Title & Tagline */}
          <div className="border-b border-sand-300 pb-6">
            <h2 className="font-serif text-2xl md:text-4xl text-charcoal font-normal leading-snug">
              {project.title}
            </h2>
            <p className="font-sans text-base text-clay font-medium mt-2">
              {project.tagline}
            </p>
          </div>

          {/* Architectural Specs Ledger Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-sand-100 border border-sand-200 font-mono text-xs text-charcoal">
            <div>
              <span className="block text-[10px] uppercase text-charcoal-muted tracking-wider mb-1">
                {m.location}
              </span>
              <span className="font-medium">{project.location}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase text-charcoal-muted tracking-wider mb-1">
                {m.typology}
              </span>
              <span className="font-medium">{t.projects.categories[project.categorySlug] || project.category}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase text-charcoal-muted tracking-wider mb-1">
                {m.timeline}
              </span>
              <span className="font-medium">{project.year}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase text-charcoal-muted tracking-wider mb-1">
                {m.scale}
              </span>
              <span className="font-medium">{project.area || "Custom"}</span>
            </div>
          </div>

          {/* Narrative & Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
            
            {/* Left: Design Narrative */}
            <div className="md:col-span-7 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-architectural text-charcoal font-semibold">
                {m.narrativeHeading}
              </h3>
              <p className="font-sans text-sm md:text-base text-charcoal-muted leading-relaxed whitespace-pre-line">
                {project.description}
              </p>

              <div className="pt-4">
                <span className="block font-mono text-xs uppercase tracking-architectural text-charcoal font-semibold mb-2">
                  {m.scopeHeading}
                </span>
                <p className="font-sans text-sm text-charcoal bg-sand-100 p-3 border-l-2 border-clay">
                  {project.scope}
                </p>
              </div>
            </div>

            {/* Right: Highlights & Materials */}
            <div className="md:col-span-5 space-y-6">
              {/* Highlights */}
              {project.highlights && (
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-architectural text-charcoal font-semibold mb-3">
                    {m.highlightsHeading}
                  </h3>
                  <ul className="space-y-2 text-xs font-sans text-charcoal-muted">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-clay mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Material Palette */}
              {project.materials && (
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-architectural text-charcoal font-semibold mb-3">
                    {m.materialsHeading}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.materials.map((mat, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-[11px] bg-sand-200/80 text-charcoal px-2.5 py-1 border border-sand-300"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Office CTA button */}
              <div className="pt-4 border-t border-sand-300">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-charcoal text-sand-50 hover:bg-clay transition-colors py-3 px-4 text-xs font-mono uppercase tracking-architectural flex items-center justify-center gap-2"
                >
                  <span>{m.contactCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
