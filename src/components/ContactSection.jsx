'use client';

import { Mail, Phone, MapPin, Clock, ArrowUpRight, ShieldCheck, UserCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactSection() {
  const { t, lang } = useLanguage();
  const c = t.contact;

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#FAF9F6] border-t border-sand-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-sand-300 pb-8 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-architectural text-clay">
                {c.tag}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-normal">
              {c.heading}
            </h2>
          </div>
          <p className="font-sans text-sm text-charcoal-muted max-w-md">
            {c.subheading}
          </p>
        </div>

        {/* Clean 2-Column Architectural Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          
          {/* Left Column: Office Identity & Credentials */}
          <div className="lg:col-span-6 bg-sand-100/60 border border-sand-300 p-8 md:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-architectural text-clay block mb-1">
                  {c.officeTag}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-charcoal font-normal">
                  ARCONS
                </h3>
                <p className="font-sans text-xs text-charcoal-muted mt-1">
                  {lang === 'hi' 
                    ? 'वास्तुकार • इंजीनियर • इंटीरियर डिजाइनर एवं मूल्यांकनकर्ता' 
                    : 'Architect, Engineer, Interior Designer & Valuer'}
                </p>
              </div>

              {/* Leadership & Credentials */}
              <div className="pt-6 border-t border-sand-300/80 space-y-3">
                <div className="flex items-start gap-3">
                  <UserCheck className="w-4 h-4 text-clay shrink-0 mt-0.5" />
                  <div>
                    <div className="font-serif text-base text-charcoal font-medium">
                      {lang === 'hi' ? 'अखिलेश्वर सिंह' : 'Akhileshwar Singh'}
                    </div>
                    <div className="font-mono text-xs text-clay">
                      B.Arch., M.E., C.O.A.
                    </div>
                    <div className="font-sans text-xs text-charcoal-muted mt-0.5">
                      {c.architectTitle}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <ShieldCheck className="w-4 h-4 text-clay shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-xs text-charcoal">
                      {c.coaText}
                    </div>
                    <div className="font-sans text-xs text-charcoal-muted">
                      {c.practiceYears}
                    </div>
                  </div>
                </div>
              </div>

              {/* Practice Note */}
              <div className="pt-6 border-t border-sand-300/80">
                <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                  {c.teamNote}
                </p>
              </div>
            </div>

            {/* Office Timings */}
            <div className="pt-8 border-t border-sand-300/80 mt-6 flex items-start gap-3">
              <Clock className="w-4 h-4 text-clay shrink-0 mt-0.5" />
              <div className="font-mono text-xs">
                <div className="text-charcoal font-medium">{c.officeHoursTitle}</div>
                <div className="text-charcoal-muted">{c.officeHoursVal}</div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Contact Channels */}
          <div className="lg:col-span-6 bg-sand-100/60 border border-sand-300 p-8 md:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-architectural text-clay block mb-1">
                  {c.directCorrespondence}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-charcoal font-normal">
                  {lang === 'hi' ? 'सीधा संपर्क' : 'Connect Directly'}
                </h3>
                <p className="font-sans text-xs text-charcoal-muted mt-1">
                  {c.connectSub}
                </p>
              </div>

              {/* Contact list */}
              <div className="pt-6 border-t border-sand-300/80 space-y-5 font-mono text-xs">
                
                {/* Physical Address */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-clay shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase text-charcoal-muted tracking-wider">
                      {c.addressLabel}
                    </span>
                    <div className="text-sm font-sans font-medium text-charcoal mt-0.5">
                      {lang === 'hi' 
                        ? '४९/जी-७, लोटस अपार्टमेंट, ताशकंद मार्ग' 
                        : '49/G-7, Lotus Apartment, Taskent Marg'}
                    </div>
                    <div className="text-xs text-charcoal-muted">
                      {lang === 'hi' ? 'प्रयागराज, उत्तर प्रदेश, भारत' : 'Prayagraj, Uttar Pradesh, India'}
                    </div>
                    <a
                      href="https://maps.google.com/?q=Taskent+Marg+Prayagraj"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-clay hover:underline mt-1.5"
                    >
                      <span>{c.viewMaps}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-3.5 pt-2">
                  <Phone className="w-4 h-4 text-clay shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase text-charcoal-muted tracking-wider">
                      {c.phoneLabel}
                    </span>
                    <a
                      href="tel:+919415214329"
                      className="text-base font-sans font-semibold text-charcoal hover:text-clay transition-colors block mt-0.5"
                    >
                      +91 94152 14329
                    </a>
                  </div>
                </div>

                {/* Email Channels */}
                <div className="flex items-start gap-3.5 pt-2">
                  <Mail className="w-4 h-4 text-clay shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase text-charcoal-muted tracking-wider">
                      {c.emailLabel}
                    </span>
                    <a
                      href="mailto:writetoarcons@gmail.com"
                      className="text-sm font-sans font-medium text-charcoal hover:text-clay transition-colors block mt-0.5"
                    >
                      writetoarcons@gmail.com
                    </a>
                    <a
                      href="mailto:arconsteam@gmail.com"
                      className="text-xs font-sans text-charcoal-muted hover:text-clay transition-colors block mt-0.5"
                    >
                      arconsteam@gmail.com
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-8 border-t border-sand-300/80 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="mailto:writetoarcons@gmail.com"
                className="bg-charcoal text-sand-50 hover:bg-clay transition-colors py-3 px-4 text-xs font-mono uppercase tracking-architectural text-center flex items-center justify-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{c.sendEmailBtn}</span>
              </a>
              <a
                href="tel:+919415214329"
                className="bg-sand-200 text-charcoal hover:bg-clay hover:text-sand-50 transition-colors py-3 px-4 text-xs font-mono uppercase tracking-architectural text-center border border-sand-300 flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{c.callOfficeBtn}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
