'use client';

import { FIRM_DATA } from '@/data/firm';
import { Building2, Cpu, PenTool, Scale, Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Disciplines({ onInquireService }) {
  const { t, lang } = useLanguage();
  const icons = [Building2, Cpu, PenTool, Scale];

  // Hindi titles & subtitles mappings
  const hindiDisciplines = [
    {
      title: "वास्तुकला डिजाइन (Architectural Design)",
      subtitle: "जलवायु-अनुकूल एवं शाश्वत निर्माण",
      description: "बहु-एकड़ शैक्षणिक परिसरों व सार्वजनिक भवनों से लेकर विशिष्ट आवासीय विला एवं व्यावसायिक केंद्रों तक। हम प्रकाश, वायु-संचार और स्थल-भूगोल के अनुरूप रूपरेखा तैयार करते हैं।",
      scope: ["शैक्षणिक एवं संस्थागत परिसर", "विशिष्ट आवासीय विला एवं कोठियां", "व्यावसायिक संकुल एवं कार्यालय", "मास्टरप्लानिंग एवं साइट विश्लेषण"]
    },
    {
      title: "संरचनात्मक इंजीनियरिंग (Structural Engineering)",
      subtitle: "अडिग मजबूती एवं इंजीनियरिंग परिशुद्धता",
      description: "मास्टर ऑफ इंजीनियरिंग (M.E.) विशेषज्ञता के साथ, हमारे संरचनात्मक रेखांकन पहले दिन से वास्तुकला दृष्टि से जुड़े होते हैं — जिससे भूकंपीय सुरक्षा व सामग्री की मितव्ययिता सुनिश्चित होती है।",
      scope: ["आरसीसी (RCC) एवं स्ट्रक्चरल स्टील डिजाइन", "भूकंप एवं पवन भार (Seismic) विश्लेषण", "नींव एवं भू-तकनीकी इंजीनियरिंग", "साइट निरीक्षण एवं गुणवत्ता नियंत्रण"]
    },
    {
      title: "आंतरिक वास्तुकला (Interior Architecture)",
      subtitle: "प्राकृतिक सामग्री एवं शांत सुरुचि",
      description: "प्राकृतिक पत्थर, काष्ठ-कला (टीकवुड) और ध्वनिक (acoustic) नियंत्रण का संतुलन। हम ऐसे आंतरिक वातावरण की रचना करते हैं जो समय के साथ और अधिक गरिमामय होते हैं।",
      scope: ["कॉर्पोरेट सूट एवं मीटिंग कक्ष", "विशिष्ट पारिवारिक आवासीय सज्जा", "संस्थागत सभागार (Auditoriums) एवं पुस्तकालय", "कस्टम मिलवर्क व लाइटिंग डिजाइन"]
    },
    {
      title: "संपत्ति एवं परिसंपत्ति मूल्यांकन (Valuation)",
      subtitle: "सरकारी एवं सी.ओ.ए. प्रमाणित विशेषज्ञता",
      description: "वित्तीय संस्थानों, बैंकों, विधिक मामलों, पूंजीगत लाभ (Capital Gains) और संपदा नियोजन हेतु सरकारी मान्यता प्राप्त एवं काउंसिल ऑफ आर्किटेक्चर अधिकृत मूल्यांकन।",
      scope: ["बैंक ऋण एवं वित्तीय मूल्यांकन", "विधिक एवं संपदा निर्धारण रिपोर्ट", "पूंजीगत लाभ एवं कराधान मूल्यांकन", "परियोजना व्यवहार्यता एवं भूमि उपयोग अध्ययन"]
    }
  ];

  return (
    <section id="disciplines" className="py-24 md:py-32 bg-[#FAF9F6] border-t border-sand-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-sand-300 pb-8 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-architectural text-clay">
                {t.disciplines.tag}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-normal">
              {t.disciplines.heading}
            </h2>
          </div>
          <p className="font-sans text-sm text-charcoal-muted max-w-md">
            {t.disciplines.subheading}
          </p>
        </div>

        {/* Disciplines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FIRM_DATA.disciplines.map((d, idx) => {
            const Icon = icons[idx] || Building2;
            const item = lang === 'hi' ? (hindiDisciplines[idx] || d) : d;

            return (
              <div
                key={d.id}
                className="bg-sand-100/50 p-8 border border-sand-300/80 hover:border-clay/50 transition-all flex flex-col justify-between group shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-clay">
                      {lang === 'hi' ? `०${idx + 1} / विशेषज्ञता` : `0${idx + 1} / PRACTICE`}
                    </span>
                    <div className="w-10 h-10 rounded-sm bg-sand-200/80 group-hover:bg-charcoal group-hover:text-sand-50 transition-colors flex items-center justify-center text-charcoal">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl text-charcoal font-normal mb-1">
                    {item.title}
                  </h3>
                  <div className="font-mono text-xs text-clay mb-4">
                    {item.subtitle}
                  </div>
                  <p className="font-sans text-sm text-charcoal-muted leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-sand-300/60 mb-8">
                    <span className="block font-mono text-[10px] uppercase tracking-architectural text-charcoal font-semibold mb-2">
                      {t.disciplines.scopeLabel}
                    </span>
                    {item.scope.map((s, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2.5 text-xs text-charcoal-muted font-sans">
                        <Check className="w-3.5 h-3.5 text-clay shrink-0" />
                        <span>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onInquireService}
                  className="self-start text-xs font-mono uppercase tracking-architectural text-charcoal hover:text-clay transition-colors border-b border-charcoal hover:border-clay pb-0.5"
                >
                  {t.disciplines.consultBtn} {item.title.split('(')[0]} &rarr;
                </button>
              </div>
            );
          })}
        </div>

        {/* Note on Typology Exclusion */}
        <div className="mt-8 p-4 bg-sand-100 border border-sand-200 text-center font-mono text-xs text-charcoal-muted">
          <span>{t.disciplines.policyNotice}</span>
        </div>

      </div>
    </section>
  );
}
