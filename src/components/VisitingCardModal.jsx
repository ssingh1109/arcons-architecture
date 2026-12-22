'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { X, ExternalLink, Download } from 'lucide-react';
import { FIRM_DATA } from '@/data/firm';

export default function VisitingCardModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-charcoal/85 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl bg-sand-50 border border-sand-300 shadow-2xl z-10 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-sand-100 border-b border-sand-300 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-architectural text-clay">
              Studio Archive &bull; Original Identity
            </span>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="p-1 text-charcoal-muted hover:text-charcoal transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6">
          
          <div className="text-center max-w-lg mx-auto">
            <h3 className="font-serif text-2xl text-charcoal font-normal">
              ARCONS Credentials &amp; Practice Card
            </h3>
            <p className="font-sans text-xs text-charcoal-muted mt-1">
              Archival visiting card of Principal Architect &amp; Valuer Akhileshwar Singh, documenting the firm's foundational credentials and Taskent Marg office.
            </p>
          </div>

          {/* Physical Card Render */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[1.8/1] overflow-hidden rounded border border-sand-300 bg-white shadow-inner p-2 flex items-center justify-center">
            <div className="relative w-full h-full">
              <Image
                src="/assets/visiting-card.jpg"
                alt="ARCONS Physical Visiting Card"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Extracted Details & Verification */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-sand-100 border border-sand-200 font-mono text-xs text-charcoal">
            <div>
              <span className="block text-[10px] text-clay uppercase tracking-wider mb-0.5">
                Principal Architect &amp; Valuer
              </span>
              <span className="font-medium text-sm">Akhileshwar Singh</span>
              <span className="block text-charcoal-muted text-[11px] mt-0.5">
                B.Arch., M.E., C.O.A.
              </span>
            </div>

            <div>
              <span className="block text-[10px] text-clay uppercase tracking-wider mb-0.5">
                Office Coordinates
              </span>
              <span>49/G-7, Lotus Apartment,</span>
              <span className="block text-charcoal-muted">Taskent Marg, Prayagraj</span>
            </div>

            <div>
              <span className="block text-[10px] text-clay uppercase tracking-wider mb-0.5">
                Registered Contact
              </span>
              <a href="tel:+919415214329" className="hover:text-clay">
                +91 94152 14329
              </a>
            </div>

            <div>
              <span className="block text-[10px] text-clay uppercase tracking-wider mb-0.5">
                Direct Correspondence
              </span>
              <a href="mailto:writetoarcons@gmail.com" className="hover:text-clay block">
                writetoarcons@gmail.com
              </a>
              <a href="mailto:arconsteam@gmail.com" className="text-charcoal-muted hover:text-clay block text-[11px]">
                arconsteam@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <a
              href="/assets/visiting-card.jpg"
              download="ARCONS-Visiting-Card.jpg"
              className="text-xs font-mono uppercase tracking-architectural text-charcoal hover:text-clay transition-colors flex items-center gap-1.5 border border-sand-300 px-4 py-2 bg-sand-100"
            >
              <Download className="w-3.5 h-3.5 text-clay" />
              <span>Save Card Copy</span>
            </a>

            <button
              onClick={onClose}
              className="bg-charcoal text-sand-50 hover:bg-clay transition-colors px-5 py-2 text-xs font-mono uppercase tracking-architectural"
            >
              Return to Site
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
