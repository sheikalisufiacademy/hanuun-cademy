import { CheckCircle2, Play, Volume2, Sparkles, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function Hero() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTraditionInfo, setShowTraditionInfo] = useState(false);

  // Play a gentle simulated audio signal of Bismillah
  const handlePlayBismillah = () => {
    setIsPlaying(true);
    // Simulate audio playback with a beautiful browser speech synthesis as a real easter egg!
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance("Bismillahir Rahmanir Rahim");
        utterance.lang = "ar-SA";
        utterance.rate = 0.85;
        utterance.pitch = 0.9;
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);
        window.speechSynthesis.speak(utterance);
      } else {
        setTimeout(() => setIsPlaying(false), 2000);
      }
    } catch (e) {
      setTimeout(() => setIsPlaying(false), 2000);
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-surface"
    >
      {/* Background imagery, textures and gradients */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDK3Jyb1250AF-GR-g4vY02RV-mmIZXHoVStkN3VP8XIbjSnCw6xgp5btt9ka8UMU_oy3ku2dxuKL8yqozJiMacp1Yrnn95ypB4zHVXkJGF2ajZ3MvDbmThuPbIWJz5QevkvDYpeBGetyRnZyS5IsWZW3eiMmx361INvmGHHP-Q3004gd4ZRwSHepQzPSZIbi7MZoBKjhZdpKFNOc8crftEHAK41-EdoyWCIQ3M88PqJHKgeT-9v4KPRX00g8j2lVYiEviTdUiY9Bo"
          alt="Atmospheric Islamic Education Background"
          className="w-full h-full object-cover opacity-10 filter sepia-[10%] brightness-[95%]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-transparent to-surface" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main textual CTA column */}
          <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
            
            {/* Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-secondary/15 text-[#006b5f] px-4 py-2 rounded-full w-fit hover:bg-secondary/20 transition-all cursor-pointer"
              onClick={() => setShowTraditionInfo(!showTraditionInfo)}
            >
              <CheckCircle2 className="w-4.5 h-4.5 text-secondary" />
              <span className="font-sans font-semibold text-xs tracking-wide uppercase">
                Professional Online Madrasa
              </span>
            </motion.div>

            {/* Micro-tradition explanations */}
            {showTraditionInfo && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="bg-primary/5 border border-primary/10 rounded-2xl p-4 text-xs text-primary max-w-lg mt-1"
              >
                <div className="flex gap-2.5 items-start">
                  <AlertCircle className="w-4.5 h-4.5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold">Our Spiritual Linage / Ijaza Tradisanka</h4>
                    <p className="mt-1 leading-relaxed text-on-surface-variant">
                      Our academy ensures direct, certified traditional transmission. All of our tutors hold Ijaza authorizations stemming directly in sanad connections to the Prophet (PBUH).
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Heading and Subheading - Elegant and Pixel-Perfect Bilingual spacing */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-6xl text-primary leading-tight tracking-tight"
              >
                Ku baro Qur'aanka Kariimka iyo culuumta shareecada Islaamka hab online ah adoo gurigaaga jooga
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-sans font-medium text-xl sm:text-2xl text-secondary lg:text-3xl tracking-wide max-w-2xl"
              >
                Learn the Holy Quran & Sharia Sciences Online from Home
              </motion.p>
            </div>

            {/* Sacred Arabic Text component - beautiful Amiri font & Play Audio button */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white/40 border border-outline-variant/30 hover:bg-white/75 transition-colors duration-300 p-5 rounded-2xl max-w-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm"
            >
              <div className="text-center sm:text-left">
                <p className="font-arabic text-3xl sm:text-4xl text-primary font-bold tracking-wider leading-relaxed pr-3 select-all">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
                <p className="text-[10px] font-mono uppercase tracking-widest text-[#707974] mt-1.5">
                  Basmalah • The Glorious Sacred Entrance
                </p>
              </div>
              <button
                onClick={handlePlayBismillah}
                disabled={isPlaying}
                className={`p-3 rounded-full flex items-center justify-center transition-all shadow-md active:scale-90 ${
                  isPlaying 
                    ? 'bg-secondary text-white ring-4 ring-secondary/20' 
                    : 'bg-primary text-white hover:bg-[#006b5f]'
                }`}
                aria-label="Listen to correct recitation pronunciation"
                title="Tusaale dhawaaq"
              >
                {isPlaying ? <Volume2 className="w-5 h-5 animate-pulse" /> : <Play className="w-5 h-5 fill-current" />}
              </button>
            </motion.div>

            {/* Interactive Somali description */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-sans font-normal text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed"
            >
              Hanuun Quran Academy waa madrasad casri ah oo ku takhasustay baridda Qur’aanka Kariimka iyo culuumta Islaamka iyadoo la adeegsanayo teknoolojiyadda ugu dambeysa.
            </motion.p>

            {/* Action buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md"
            >
              <a 
                id="hero-register-cta"
                href="#contact" 
                className="bg-primary hover:bg-[#006b5f] text-white px-8 py-4 rounded-xl font-sans font-bold text-sm text-center shadow-lg shadow-primary/10 transition-all hover:translate-y-[-1px] active:scale-95 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4.5 h-4.5 text-secondary-container" />
                <span>Register Now / Iska Diwaangeli</span>
              </a>
              <a 
                id="hero-courses-cta"
                href="#courses" 
                className="bg-surface-container hover:bg-surface-container-high text-primary border border-outline-variant/30 px-8 py-4 rounded-xl font-sans font-semibold text-sm text-center transition-all active:scale-95"
              >
                Explore Courses / Koorsooyinka
              </a>
            </motion.div>

          </div>

          {/* Right Column - Premium image and student stats container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative mt-6 lg:mt-0"
          >
            {/* Background offset card decoration */}
            <div className="absolute -inset-4 bg-primary/5 rounded-[40px] rotate-3 -z-10" />
            
            <div className="bg-white p-5 rounded-[32px] shadow-2xl shadow-primary/5 border border-outline-variant/15 flex flex-col justify-between overflow-hidden">
              <div className="relative group overflow-hidden rounded-[24px]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuANbv3QvwdS5gk7ZpanpK2OJZTtZxBox-D4WuwATNLnv42pFgOucsUf5sxJwswZfI2KFijD6n16vu-pMnqVD2wk2z3PvMpR0gk-6RpaDHo8G6eZXG6zgL5WauAzPyrCDV19M_pme5wJmz_VXIonFCDW_41pafbHGSDyPSju8B_-DWXfBfv_szHIIal6Ij1qela_5sEpQr5RbCLNRFaFvxR-sECCJIuIGNIFwXI3gANXHkEJ6W_UueVa8Ai70WMkk6f_nV3wWwpEd00" 
                  alt="Young student learning Quran online"
                  className="rounded-[24px] w-full aspect-square object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Verified Badge/Counter area below the image */}
              <div className="mt-5 flex justify-between items-center px-2">
                
                {/* Simulated Stack of Students avatars with gorgeous premium gradient circles */}
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-tr from-secondary-container to-secondary" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-tr from-primary-fixed to-primary" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-tr from-[#ffdad5] to-tertiary-container" />
                </div>

                <div className="text-right">
                  <span className="font-sans font-bold text-sm text-primary">
                    500+ Arday/Students
                  </span>
                  <p className="text-[10px] font-mono text-[#707974] tracking-wider uppercase">
                    Aktif ah • Active worldwide
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
