'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Heritage() {
  const { t, lang } = useLanguage();

  const englishMilestones = [
    {
      year: "1997",
      title: "Establishment of ARCONS",
      location: "Taskent Marg, Prayagraj",
      desc: "Founded by Akhileshwar Singh upon completing B.Arch. and Master of Engineering credentials, establishing an independent practice with Council of Architecture (C.O.A.) licensure."
    },
    {
      year: "2005",
      title: "Educational & Institutional Expansion",
      location: "Prayagraj & Eastern UP",
      desc: "Began commanding large-scale institutional commissions, designing multi-acre educational campuses with integrated climate-responsive shading and durable community spaces."
    },
    {
      year: "2015",
      title: "Advancement in Structural Synthesis",
      location: "In-House Engineering Wing",
      desc: "Deepened structural analysis pipelines, providing clients with unified architectural aesthetics and certified structural engineering under one responsible leadership."
    },
    {
      year: "2020",
      title: "Modern Landmark Realizations",
      location: "MPVM Campus & Saraswati Vidya Mandir",
      desc: "Delivered contemporary high-density educational complexes incorporating rooftop solar pergolas, expansive sports arenas, and intricate geometric stone reliefs."
    },
    {
      year: "Present",
      title: "Three Decades of Practice",
      location: "Lotus Apartment, Taskent Marg",
      desc: "A collaborative 3-person architectural and engineering team carrying forward the founding ethos of precision, quiet minimalism, structural integrity, and deep client trust."
    }
  ];

  const hindiMilestones = [
    {
      year: "१९९७",
      title: "आरकॉन्स (ARCONS) की स्थापना",
      location: "ताशकंद मार्ग, प्रयागराज",
      desc: "बी.आर्क. एवं मास्टर ऑफ इंजीनियरिंग उपाधि प्राप्त करने के पश्चात श्री अखिलेश्वर सिंह द्वारा स्वतंत्र वास्तुकला कार्यालय की स्थापना तथा काउंसिल ऑफ आर्किटेक्चर (C.O.A.) पंजीकरण।"
    },
    {
      year: "२००५",
      title: "शैक्षणिक एवं संस्थागत विस्तार",
      location: "प्रयागराज एवं पूर्वांचल",
      desc: "बड़े पैमाने पर शैक्षणिक एवं संस्थागत परिसरों के मास्टरप्लान का कार्य प्रारंभ। जलवायु-अनुकूल शेडिंग, चौड़े बरामदे और टिकाऊ परिसर वास्तुकला का निर्माण।"
    },
    {
      year: "२०१५",
      title: "संरचनात्मक इंजीनियरिंग का सशक्तिकरण",
      location: "इन-हाउस स्ट्रक्चरल विंग",
      desc: "भूकंप रोधी एवं जटिल आरसीसी डिजाइनों का सफल क्रियान्वयन, जिससे ग्राहकों को वास्तुकला और तकनीकी इंजीनियरिंग दोनों का समाधान एक ही स्थान पर मिलना सुनिश्चित हुआ।"
    },
    {
      year: "२०२०",
      title: "आधुनिक लैंडमार्क परिसरों का निर्माण",
      location: "पतंजलि एवं सरस्वती विद्या मंदिर परिसर",
      desc: "छत पर सोलर शेडिंग छतरियां, विस्तृत खेल परिसर और पारंपरिक टेराकोटा नक्काशी पैनलों के साथ आधुनिक बहुमंजिला शैक्षणिक भवनों का निर्माण।"
    },
    {
      year: "वर्तमान",
      title: "तीन दशकों की निरंतर वास्तुकला सेवा",
      location: "लोटस अपार्टमेंट, ताशकंद मार्ग",
      desc: "वास्तुकारों और इंजीनियरों की एक संगठित टीम, जो संस्थापक मूल्यों — गुणवत्ता, परिशुद्धता, संरचनात्मक सुरक्षा और ग्राहकों के विश्वास को आगे बढ़ा रही है।"
    }
  ];

  const milestones = lang === 'hi' ? hindiMilestones : englishMilestones;

  return (
    <section id="heritage" className="py-24 md:py-32 bg-sand-100/70 border-t border-sand-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-sand-300 pb-8 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-architectural text-clay">
                {t.heritage.tag}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-normal">
              {t.heritage.heading}
            </h2>
          </div>
          
          <div className="font-mono text-xs text-charcoal-muted">
            <span>{t.heritage.subheading}</span>
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="relative border-l border-sand-300 ml-4 md:ml-32 space-y-12">
          {milestones.map((m, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12 group">
              
              {/* Year Marker on Left (Desktop) */}
              <div className="md:absolute md:-left-32 md:top-0 md:w-24 md:text-right font-serif text-2xl md:text-3xl text-charcoal font-normal group-hover:text-clay transition-colors">
                {m.year}
              </div>

              {/* Pin on timeline */}
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-sand-50 border-2 border-clay group-hover:bg-clay transition-colors" />

              <div className="bg-sand-50 p-6 border border-sand-200/80 shadow-sm max-w-2xl hover:border-clay/40 transition-colors">
                <div className="font-mono text-[10px] uppercase tracking-architectural text-clay mb-1">
                  {m.location}
                </div>
                <h3 className="font-serif text-xl text-charcoal font-normal mb-2">
                  {m.title}
                </h3>
                <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                  {m.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
