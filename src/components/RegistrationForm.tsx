import React, { useState, useEffect } from 'react';
import { Mail, Phone, Send, CheckCircle2, AlertCircle, Sparkles, User, Info, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Enrollment } from '../types';

interface RegistrationFormProps {
  selectedCourseTitle: string;
  onRegisterSuccess: (enrollment: Enrollment) => void;
}

export default function RegistrationForm({ 
  selectedCourseTitle, 
  onRegisterSuccess 
}: RegistrationFormProps) {
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [desiredCourse, setDesiredCourse] = useState('Barashada Higaada, Qacida Nourania iyo kuwa kaleba / Arabic Alphabet & Al-Qaida Al-Nourania');
  const [message, setMessage] = useState('');
  
  const [validationError, setValidationError] = useState('');
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);
  const [lastSubmittedEnrollment, setLastSubmittedEnrollment] = useState<Enrollment | null>(null);

  // Auto-update desired course field if user selected one in the course list
  useEffect(() => {
    if (selectedCourseTitle) {
      setDesiredCourse(selectedCourseTitle);
    }
  }, [selectedCourseTitle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!fullName.trim()) {
      setValidationError('Fadlan qor magacaaga oo buuxa. / Please enter your full name.');
      return;
    }

    if (!whatsappNumber.trim()) {
      setValidationError('Fadlan geli lambarkaaga WhatsApp ee saxda ah. / Please enter your WhatsApp number.');
      return;
    }

    // Creating the enrollment record
    const newEnrollment: Enrollment = {
      id: 'enr-' + Math.random().toString(36).substr(2, 9),
      fullName: fullName,
      whatsappNumber: whatsappNumber,
      courseId: desiredCourse.includes('Higaadda') 
        ? 'c1' 
        : desiredCourse.includes('Xifdiga') 
          ? 'c2' 
          : desiredCourse.includes('Carabiga') 
            ? 'c3' 
            : 'c4',
      courseTitle: desiredCourse,
      message: message || 'Laga soo diray Mareegta / Sent from Website',
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('so-SO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    // Save to localStorage or pass to parent state
    onRegisterSuccess(newEnrollment);
    setLastSubmittedEnrollment(newEnrollment);
    setShowSuccessOverlay(true);

    // Reset inputs
    setFullName('');
    setWhatsappNumber('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white geometric-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main interactive Card Wrapper */}
        <div className="max-w-4xl mx-auto bg-white p-6 sm:p-10 md:p-16 rounded-[40px] shadow-2xl shadow-primary/5 border border-outline-variant/10 relative overflow-hidden">
          
          <div className="text-center mb-12 space-y-2">
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-primary">
              Nala Soo Xiriir / Contact Us
            </h2>
            <p className="text-on-surface-variant font-medium text-sm sm:text-base">
              Buuxi foomka si aad isugu diwaangaliso / Fill the form to register
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            
            {/* Validation feedback bar */}
            {validationError && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="col-span-1 md:col-span-2 bg-[#ffdad5] text-error p-4 rounded-2xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold border border-[#ffb4a9]"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{validationError}</span>
              </motion.div>
            )}

            {/* Field: Full Name */}
            <div className="flex flex-col gap-2">
              <label className="font-sans font-semibold text-xs tracking-wider text-primary uppercase flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-secondary" />
                <span>Full Name / Magacaaga</span>
              </label>
              <input
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                maxLength={60}
                className="bg-surface border border-outline-variant/50 rounded-2xl px-5 py-4 text-on-surface placeholder-on-surface-variant/40 focus:ring-4 focus:ring-[#62fae3]/20 focus:border-[#003527] transition-all outline-none duration-200"
              />
            </div>

            {/* Field: WhatsApp */}
            <div className="flex flex-col gap-2">
              <label className="font-sans font-semibold text-xs tracking-wider text-primary uppercase flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-secondary" />
                <span>WhatsApp Number / Lambarkaaga</span>
              </label>
              <input
                type="tel"
                placeholder="+252 ..."
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                maxLength={25}
                className="bg-surface border border-outline-variant/50 rounded-2xl px-5 py-4 text-on-surface placeholder-on-surface-variant/40 focus:ring-4 focus:ring-[#62fae3]/20 focus:border-[#003527] transition-all outline-none duration-200"
              />
            </div>

            {/* Field: Desired course dropdown */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="font-sans font-semibold text-xs tracking-wider text-primary uppercase flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-secondary" />
                <span>Desired Course / Koorsada Aad Rabto</span>
              </label>
              <select
                value={desiredCourse}
                onChange={(e) => setDesiredCourse(e.target.value)}
                className="bg-surface border border-outline-variant/50 rounded-2xl px-5 py-4 text-on-surface file:border-none focus:ring-4 focus:ring-[#62fae3]/50 focus:border-[#003527] transition-all outline-none duration-200"
              >
                <option value="Barashada Higaada, Qacida Nourania iyo kuwa kaleba / Arabic Alphabet & Al-Qaida Al-Nourania">Barashada Higaada, Qacida Nourania iyo kuwa kaleba / Arabic Alphabet &amp; Al-Qaida Al-Nourania</option>
                <option value="Xifdiga Qur'aanka Kariimka / Quran Memorization">Xifdiga Qur'aanka Kariimka / Quran Memorization</option>
                <option value="Barashada Luuqada Carabiga / Arabic Language Program">Barashada Luuqada Carabiga / Arabic Language Program</option>
                <option value="Culuumta Shareecada Islaamka / Islamic Sharia Sciences">Culuumta Shareecada Islaamka / Islamic Sharia Sciences</option>
              </select>
            </div>

            {/* Field: Message */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="font-sans font-semibold text-xs tracking-wider text-primary uppercase flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-secondary" />
                <span>Message / Faahfaahin</span>
              </label>
              <textarea
                placeholder="How can we help you?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                maxLength={400}
                className="bg-surface border border-outline-variant/50 rounded-2xl px-5 py-4 text-on-surface placeholder-on-surface-variant/40 focus:ring-4 focus:ring-[#62fae3]/50 focus:border-[#003527] transition-all outline-none duration-200 resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                className="w-full bg-primary hover:bg-[#003527]/90 text-white font-sans font-bold text-sm py-4 rounded-2xl transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-secondary-fixed" />
                <span>Send Message / Dir Fariinta</span>
              </button>
            </div>
          </form>

          {/* Contact Methods info footer */}
          <div className="mt-12 pt-12 border-t border-outline-variant/25 grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
            
            <a 
              href="mailto:hanuunacademic@gmail.com"
              className="group flex items-center gap-4 justify-center md:justify-start p-3 hover:bg-surface rounded-2xl transition-colors duration-200"
            >
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary shrink-0 group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5 text-[#006b5f]" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-mono font-bold text-[#707974] uppercase block tracking-wider">Email Academy</span>
                <span className="font-sans font-semibold text-primary block group-hover:underline">
                  hanuunacademic@gmail.com
                </span>
              </div>
            </a>

            <a 
              href="https://wa.me/251915199892"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 justify-center md:justify-start p-3 hover:bg-surface rounded-2xl transition-colors duration-200"
            >
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary shrink-0 group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5 text-[#006b5f]" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-mono font-bold text-[#707974] uppercase block tracking-wider">WhatsAPP Hotline</span>
                <span className="font-sans font-semibold text-primary block group-hover:underline">
                  +251 91 519 9892
                </span>
              </div>
            </a>

          </div>

          {/* Decorative success feedback modal overlay inside the card scope */}
          <AnimatePresence>
            {showSuccessOverlay && lastSubmittedEnrollment && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#003527]/98 text-white p-6 sm:p-12 flex flex-col justify-center items-center text-center z-35"
              >
                <motion.div
                  initial={{ scale: 0.9, y: 15 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 15 }}
                  className="space-y-6 max-w-lg"
                >
                  <div className="w-16 h-16 bg-[#62fae3]/10 rounded-full flex items-center justify-center text-[#62fae3] mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-white">
                      Waa la Gudbiyay! / Sent!
                    </h3>
                    <p className="text-sm text-secondary-fixed uppercase font-mono tracking-wider font-extrabold flex items-center justify-center gap-1">
                      <Sparkles className="w-4.5 h-4.5" />
                      <span>ID: {lastSubmittedEnrollment.id}</span>
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-surface-variant leading-relaxed">
                    Mahdsanid <strong className="text-white">{lastSubmittedEnrollment.fullName}</strong>. Codsigaaga qaadashada koorsada <strong className="text-white">"{lastSubmittedEnrollment.courseTitle}"</strong> waa la diiwaangaliyey. Waxaan kuugu soo diri doonaa fariin WhatsApp saacadaha soo socda!
                  </p>

                  <p className="text-xs text-on-primary-container italic max-w-sm mx-auto">
                    "Thank you. Your inquiry was received. We will contact you shortly on WhatsApp to adjust your schedule."
                  </p>

                  <button
                    onClick={() => setShowSuccessOverlay(false)}
                    className="bg-[#62fae3] hover:bg-[#62fae3]/90 text-[#00201c] font-sans font-bold text-xs py-3 px-8 rounded-full shadow-md active:scale-95 transition-all outline-none cursor-pointer"
                  >
                    OK / Codsiga Kale
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
