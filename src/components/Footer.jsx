'use client';

import Image from 'next/image';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-sand-50 pt-20 pb-12 border-t border-sand-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Top Tier */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 bg-sand-50 rounded-sm p-1 flex items-center justify-center">
                <Image
                  src="/assets/arcons-logo.jpg"
                  alt="ARCONS"
                  width={30}
                  height={30}
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-2xl tracking-[0.2em] font-semibold text-sand-50">
                ARCONS
              </span>
            </div>

            <p className="font-sans text-xs text-sand-300 max-w-sm leading-relaxed">
              {t.footer.desc}
            </p>

            <div className="pt-1 font-mono text-[11px] text-clay">
              {t.footer.leadership}
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <span className="text-[10px] uppercase tracking-architectural text-clay block mb-2">
              {t.nav.officeBadge.split('•')[0]}
            </span>
            <ul className="space-y-2 text-sand-300">
              <li><a href="#projects" className="hover:text-sand-50 transition-colors">01. {t.nav.projects}</a></li>
              <li><a href="#philosophy" className="hover:text-sand-50 transition-colors">02. {t.nav.philosophy}</a></li>
              <li><a href="#disciplines" className="hover:text-sand-50 transition-colors">03. {t.nav.disciplines}</a></li>
              <li><a href="#heritage" className="hover:text-sand-50 transition-colors">04. {t.nav.heritage}</a></li>
              <li><a href="#contact" className="hover:text-sand-50 transition-colors">05. {t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Practice Details */}
          <div className="md:col-span-4 space-y-3 font-mono text-xs text-sand-300">
            <span className="text-[10px] uppercase tracking-architectural text-clay block mb-2">
              {t.footer.registeredSeat}
            </span>
            <p className="text-sand-300 leading-relaxed">
              49/G-7, Lotus Apartment, Taskent Marg, Prayagraj, UP, India
            </p>
            <div className="space-y-1 pt-1 text-[11px]">
              <div>Phone: <a href="tel:+919415214329" className="text-sand-100 hover:text-clay">+91 94152 14329</a></div>
              <div>Inquiries: <a href="mailto:writetoarcons@gmail.com" className="text-sand-100 hover:text-clay">writetoarcons@gmail.com</a></div>
              <div>Team: <a href="mailto:arconsteam@gmail.com" className="text-sand-100 hover:text-clay">arconsteam@gmail.com</a></div>
            </div>
          </div>

        </div>

        {/* Bottom Tier */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-sand-300/80">
          <div>
            &copy; {new Date().getFullYear()} {t.footer.rights}
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-sand-300 hover:text-clay transition-colors uppercase tracking-wider"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
