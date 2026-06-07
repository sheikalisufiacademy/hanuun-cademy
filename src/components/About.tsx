import { useState } from 'react';
import { CheckCircle2, Quote, BookOpen, Volume2, Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { quranQuotes } from '../data';

export default function About() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

  const rotateQuote = () => {
    setAnimating(true);
    setTimeout(() => {
      setQuoteIdx((prev) => (prev + 1) % quranQuotes.length);
      setAnimating(false);
    }, 200);
  };

  const activeQuote = quranQuotes[quoteIdx];

  return (
    <section id="about" className="py-16 md:py-24 bg-[#f3f4f5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Green Callout Panel */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="bg-primary p-10 md:p-14 rounded-[40px] text-white shadow-2xl relative overflow-hidden group">
              {/* Background decorative watermark */}
              <div className="absolute top-0 right-0 p-8 opacity-5 transition-transform duration-700 group-hover:scale-110 pointer-events-none">
                <BookOpen className="w-48 h-48" />
              </div>
              
              <div className="relative z-10 space-y-6">
                <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-white">
                  Naga Mid Ah / About Us
                </h2>
                <p className="text-sm sm:text-base opacity-90 leading-relaxed font-sans font-normal">
                  Hanuun Quran Academy serves Somali-speaking students worldwide. Our mission is to bridge the gap between traditional spiritual education and modern professional learning. We inspire trust in students and parents through an authoritative, serene, and welcoming environment.
                </p>

                {/* Checklist of features */}
                <div className="pt-6 border-t border-white/10 space-y-4">
                  <div className="flex items-center gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-secondary-container" />
                    <span className="font-sans font-medium text-sm sm:text-base text-on-primary-container">
                      Teachers with ijazas and long experience
                    </span>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-secondary-container" />
                    <span className="font-sans font-medium text-sm sm:text-base text-on-primary-container">
                      Flexible morning, afternoon, and night schedules
                    </span>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-secondary-container" />
                    <span className="font-sans font-medium text-sm sm:text-base text-on-primary-container">
                      Certificates provided upon completion
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hadith Quote Widget and Lesson Note-taking Image */}
          <div className="order-1 lg:order-2 flex flex-col gap-6">
            
            {/* Interactive spiritual quote box */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-white rounded-[32px] border border-outline-variant/15 shadow-md shadow-primary/5 flex flex-col justify-between"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-secondary/10 rounded-xl">
                  <Quote className="w-5 h-5 text-secondary" />
                </div>
                <button
                  onClick={rotateQuote}
                  className="flex items-center gap-1.5 text-xs text-secondary hover:text-primary transition-colors font-semibold"
                  title="Next verse or Hadith"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
                  <span>Wax Kale / Next Verse</span>
                </button>
              </div>

              <div className="min-h-[160px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {!animating && (
                    <motion.div
                      key={quoteIdx}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4 text-center"
                    >
                      {/* Original Arabic if exists */}
                      {activeQuote.arabic && (
                        <p className="font-arabic text-xl text-[#0d513d] font-bold leading-relaxed">
                          {activeQuote.arabic}
                        </p>
                      )}
                      
                      {/* Somali translation */}
                      <p className="font-serif text-lg leading-relaxed text-primary italic font-medium">
                        "{activeQuote.somali}"
                      </p>

                      {/* English translation */}
                      <p className="text-xs text-on-surface-variant leading-relaxed opacity-80">
                        "{activeQuote.english}"
                      </p>

                      <p className="text-center font-sans font-bold text-xs text-secondary uppercase tracking-wider">
                        {activeQuote.reference}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Note taking study image with zoom animation */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-[32px] overflow-hidden group shadow-lg"
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6FsEYkdcXCqT0dS1CHdLSRAAsWYfTPTyz-Kg9ncq19tmHCBr2weqniNBuuBSv190dtsyBIHDV3NU_1waD7Ux4Kg2-yBtRHRD6eNNNMk2ju8BG2IAb7B3azG3jFabKRQxdMP30hZrjLtEBpd5_lNA9_WwkXhaid3V7Mugb3vqcT4hHj0ByU0Px9U8n2_7tDdd-qUCdMq3bKC1H2ezVgqYfXvMthvd4836wdmD8NWhSizAWZIzfkl-NK2PoMCt_bqggZju34inpPd8" 
                alt="Online study note-taking process"
                className="w-full h-[320px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
              
              {/* Overlay sticker for safety focus */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-white/20 flex justify-between items-center shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-primary">Classrooms Online Security Audit Active</span>
                </div>
                <span className="text-[10px] font-mono uppercase bg-primary/10 text-[#0f513d] px-2 py-0.5 rounded-md font-bold">Verified SSL</span>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
