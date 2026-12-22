'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Phone, Mail, Globe } from 'lucide-react';
import { FIRM_DATA } from '@/data/firm';
import { useLanguage } from '@/context/LanguageContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('projects');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { id: 'projects', name: t.nav.projects, href: '#projects', num: '01' },
    { id: 'philosophy', name: t.nav.philosophy, href: '#philosophy', num: '02' },
    { id: 'disciplines', name: t.nav.disciplines, href: '#disciplines', num: '03' },
    { id: 'heritage', name: t.nav.heritage, href: '#heritage', num: '04' },
    { id: 'contact', name: t.nav.contact, href: '#contact', num: '05' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Scroll Spy to determine active section
      const sectionElements = navLinks.map((link) => ({
        id: link.id,
        element: document.getElementById(link.id),
      }));

      const scrollPosition = window.scrollY + 200; // offset for header
      let current = 'projects';

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const item = sectionElements[i];
        if (item.element) {
          const top = item.element.offsetTop;
          if (scrollPosition >= top) {
            current = item.id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF9F6]/95 backdrop-blur-md py-3.5 border-b border-sand-300 shadow-[0_4px_24px_-8px_rgba(24,23,21,0.06)]'
            : 'bg-[#FAF9F6]/80 backdrop-blur-sm py-5 border-b border-sand-300/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-4">
          
          {/* Logo & Identity */}
          <a href="#" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-8 h-8 bg-charcoal rounded-sm p-1.5 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/assets/arcons-logo.jpg"
                alt="ARCONS Logo"
                width={32}
                height={32}
                className="object-contain filter invert"
              />
            </div>
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-serif text-xl tracking-[0.18em] font-semibold text-charcoal leading-none">
                ARCONS
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-charcoal-muted mt-0.5">
                {t.nav.officeBadge}
              </span>
            </div>
          </a>

          {/* Desktop Navigation with Active Scroll Tracking */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`group relative flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] whitespace-nowrap py-1.5 transition-colors duration-200 ${
                    isActive
                      ? 'text-charcoal font-semibold'
                      : 'text-charcoal-muted hover:text-charcoal'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      isActive ? 'text-clay font-bold' : 'text-clay/60 group-hover:text-clay'
                    }`}
                  >
                    {link.num}
                  </span>
                  <span>{link.name}</span>

                  {/* Active bottom accent bar */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-clay animate-in fade-in duration-200" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Section: Language Switcher & Contact info */}
          <div className="hidden lg:flex items-center gap-4 shrink-0 font-mono text-xs text-charcoal-muted whitespace-nowrap">
            
            {/* Language Switcher Pill */}
            <div className="flex items-center border border-sand-300 rounded bg-sand-100/70 p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded-sm transition-all ${
                  lang === 'en'
                    ? 'bg-charcoal text-sand-50 font-medium shadow-xs'
                    : 'text-charcoal-muted hover:text-charcoal'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2 py-0.5 rounded-sm transition-all ${
                  lang === 'hi'
                    ? 'bg-charcoal text-sand-50 font-medium shadow-xs'
                    : 'text-charcoal-muted hover:text-charcoal'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <a
              href="tel:+919415214329"
              className="hidden xl:flex items-center gap-1.5 hover:text-clay transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-clay shrink-0" />
              <span>+91 94152 14329</span>
            </a>

            <a
              href="#contact"
              className="text-[11px] uppercase tracking-[0.14em] text-charcoal hover:text-clay border-b border-charcoal/40 hover:border-clay pb-0.5 transition-colors whitespace-nowrap"
            >
              {t.nav.contactOffice}
            </a>
          </div>

          {/* Mobile Right Bar: Language Switcher & Hamburger */}
          <div className="flex items-center gap-3 md:hidden">
            <div className="flex items-center border border-sand-300 rounded bg-sand-100/70 p-0.5 text-[10px] font-mono">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1.5 py-0.5 rounded-sm transition-all ${
                  lang === 'en'
                    ? 'bg-charcoal text-sand-50 font-medium'
                    : 'text-charcoal-muted'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-1.5 py-0.5 rounded-sm transition-all ${
                  lang === 'hi'
                    ? 'bg-charcoal text-sand-50 font-medium'
                    : 'text-charcoal-muted'
                }`}
              >
                हि
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-charcoal hover:text-clay transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#FAF9F6] pt-24 px-8 flex flex-col justify-between pb-12 md:hidden">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-sand-300 pb-4">
              <span className="font-mono text-xs uppercase tracking-architectural text-clay">
                Navigation
              </span>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-charcoal-muted">Language:</span>
                <button
                  onClick={() => setLang('en')}
                  className={`px-2 py-0.5 border ${lang === 'en' ? 'bg-charcoal text-sand-50' : 'bg-sand-100 text-charcoal'}`}
                >
                  English
                </button>
                <button
                  onClick={() => setLang('hi')}
                  className={`px-2 py-0.5 border ${lang === 'hi' ? 'bg-charcoal text-sand-50' : 'bg-sand-100 text-charcoal'}`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-baseline justify-between border-b border-sand-200 py-3 transition-colors ${
                    isActive ? 'text-clay font-medium' : 'text-charcoal hover:text-clay'
                  }`}
                >
                  <span className="font-serif text-2xl tracking-wide">{link.name}</span>
                  <span className="font-mono text-xs text-clay">{link.num}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-8 border-t border-sand-300 space-y-3 font-mono text-xs text-charcoal-muted">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-clay" />
              <a href="tel:+919415214329" className="hover:text-charcoal">
                {FIRM_DATA.contacts.displayPhone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-clay" />
              <a href="mailto:writetoarcons@gmail.com" className="hover:text-charcoal">
                writetoarcons@gmail.com
              </a>
            </div>
            <p className="text-[11px] text-charcoal-muted pt-2">
              49/G-7, Lotus Apartment, Taskent Marg, Prayagraj
            </p>
          </div>
        </div>
      )}
    </>
  );
}
