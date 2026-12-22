'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProjectsGallery from '@/components/ProjectsGallery';
import Philosophy from '@/components/Philosophy';
import Disciplines from '@/components/Disciplines';
import Heritage from '@/components/Heritage';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ProjectModal from '@/components/ProjectModal';
import { PROJECTS } from '@/data/projects';
import { LanguageProvider } from '@/context/LanguageContext';

export default function Home() {
  const [activeProjectId, setActiveProjectId] = useState(null);

  const activeProject = activeProjectId
    ? PROJECTS.find((p) => p.id === activeProjectId)
    : null;

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <LanguageProvider>
      <main className="min-h-screen bg-[#FAF9F6] text-[#181715]">
        {/* Top Navigation with Auto-Active Section Tracking on Scroll & Bilingual Switcher */}
        <Header />

        {/* Hero Showcase */}
        <Hero onSelectProject={(id) => setActiveProjectId(id)} />

        {/* Projects Gallery with Filtering */}
        <ProjectsGallery onSelectProject={(id) => setActiveProjectId(id)} />

        {/* Firm Philosophy & Collaborative Practice */}
        <Philosophy />

        {/* 4 Core Disciplines */}
        <Disciplines onInquireService={scrollToContact} />

        {/* 30 Years Heritage Timeline */}
        <Heritage />

        {/* Office Coordinates & Direct Contact */}
        <ContactSection />

        {/* Editorial Footer */}
        <Footer />

        {/* Project Detail Modal */}
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProjectId(null)}
          />
        )}
      </main>
    </LanguageProvider>
  );
}
