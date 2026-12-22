'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, CATEGORIES } from '@/data/projects';
import { useLanguage } from '@/context/LanguageContext';

export default function ProjectsGallery({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const { t, lang } = useLanguage();

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.categorySlug === activeCategory);

  return (
    <section id="projects" className="py-24 md:py-32 bg-[#FAF9F6] border-t border-sand-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-sand-300 pb-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-architectural text-clay">
                {t.projects.tag}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-normal">
              {t.projects.heading}
            </h2>
          </div>
          <p className="font-sans text-sm text-charcoal-muted max-w-md">
            {t.projects.subheading}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const count = cat.id === 'all'
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.categorySlug === cat.id).length;

            const isActive = activeCategory === cat.id;
            const categoryLabel = t.projects.categories[cat.id] || cat.label;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-architectural transition-all ${
                  isActive
                    ? 'bg-charcoal text-sand-50 shadow-sm'
                    : 'bg-sand-100/80 text-charcoal-muted hover:text-charcoal hover:bg-sand-200 border border-sand-300/80'
                }`}
              >
                <span>{categoryLabel}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-clay text-sand-50' : 'bg-sand-300/60 text-charcoal'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Architectural Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {filteredProjects.map((project, idx) => {
            const isWide = project.featured && (idx === 0 || idx === 3);

            return (
              <div
                key={project.id}
                onClick={() => onSelectProject(project.id)}
                className={`group cursor-pointer flex flex-col justify-between border border-sand-300/80 bg-sand-100/40 p-3 hover:border-clay/60 hover:bg-sand-100 transition-all duration-300 shadow-[0_4px_20px_-8px_rgba(24,23,21,0.03)] hover:shadow-[0_12px_32px_-12px_rgba(24,23,21,0.08)] ${
                  isWide ? 'md:col-span-2' : 'col-span-1'
                }`}
              >
                <div>
                  {/* Image Container with Cad corner marks */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand-200 mb-4">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Architectural crosshair overlays on corners */}
                    <span className="absolute top-2 left-2 font-mono text-[9px] text-white/70 select-none pointer-events-none drop-shadow">
                      +
                    </span>
                    <span className="absolute top-2 right-2 font-mono text-[9px] text-white/70 select-none pointer-events-none drop-shadow">
                      +
                    </span>

                    {/* Category Pill */}
                    <div className="absolute bottom-3 left-3 bg-charcoal/85 backdrop-blur-sm text-sand-50 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider">
                      {t.projects.categories[project.categorySlug] || project.category}
                    </div>

                    {/* Hover Inspect Icon */}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-sand-50/90 text-charcoal flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shadow">
                      <ArrowUpRight className="w-4 h-4 text-clay" />
                    </div>
                  </div>

                  {/* Metadata Header */}
                  <div className="flex items-center justify-between text-charcoal-muted font-mono text-[11px] mb-1.5">
                    <span>{project.location}</span>
                    <span>{project.year}</span>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-normal group-hover:text-clay transition-colors leading-snug">
                    {project.title}
                  </h3>

                  {/* Short Tagline */}
                  <p className="font-sans text-xs text-charcoal-muted mt-2 line-clamp-2 leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                {/* Footer specs strip */}
                <div className="pt-4 mt-4 border-t border-sand-200 flex items-center justify-between font-mono text-[11px] text-charcoal-muted">
                  <span className="truncate max-w-[200px]">{project.scope.split(',')[0]}</span>
                  <span className="text-clay group-hover:underline flex items-center gap-1">
                    {t.projects.inspectSpecs} <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
