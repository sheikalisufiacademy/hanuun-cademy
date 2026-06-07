import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { faqs } from '../data';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-surface-container-low">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16 space-y-3">
          <h2 className="font-sans font-extrabold text-2xl sm:text-4xl text-primary flex items-center justify-center gap-2">
            <HelpCircle className="w-6 h-6 sm:w-8 sm:h-8 text-secondary" />
            <span>Su'aalaha Badanaa la Isweydiiyo / FAQ</span>
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
        </div>

        {/* FAQs List with Smooth Motion Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpened = openIdx === idx;
            return (
              <div 
                key={idx}
                className="bg-white rounded-2xl border border-outline-variant/15 overflow-hidden transition-all duration-300 shadow-sm hover:border-secondary"
              >
                {/* Header Switch */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center gap-4 hover:bg-surface-container-low/20 transition-colors focus:outline-none"
                >
                  <span className="font-sans font-bold text-base sm:text-lg text-primary leading-snug">
                    {faq.questionSomali}
                    <span className="block text-xs font-semibold text-secondary font-mono tracking-wide uppercase mt-1">
                      {faq.question}
                    </span>
                  </span>
                  {isOpened ? (
                    <ChevronUp className="w-5 h-5 text-secondary shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-secondary shrink-0" />
                  )}
                </button>

                {/* Body Content */}
                <AnimatePresence initial={false}>
                  {isOpened && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 text-[#404944] text-sm sm:text-base leading-relaxed border-t border-surface-container/50 space-y-3">
                        <p className="font-sans">{faq.answerSomali}</p>
                        <p className="border-t border-surface-container/40 pt-2 text-xs italic opacity-85">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
