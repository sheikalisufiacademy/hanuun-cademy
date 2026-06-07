import { useState, useEffect } from 'react';
import { Menu, X, Globe, Sparkles, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenDashboard: () => void;
  enrollmentCount: number;
}

export default function Navbar({ onOpenDashboard, enrollmentCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [somaliaTime, setSomaliaTime] = useState('');

  // Track scroll position for glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update East Africa Time (Somalia Time - UTC+3)
  useEffect(() => {
    const updateTime = () => {
      const eatTime = new Date().toLocaleTimeString('en-US', {
        timeZone: 'Africa/Mogadishu',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      setSomaliaTime(eatTime);
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { label: 'Home / Hoyga', href: '#home' },
    { label: 'Courses / Koorsooyinka', href: '#courses' },
    { label: 'About / Nagu Saabsan', href: '#about' },
    { label: 'Contact / Nala Soo Xiriir', href: '#contact' },
  ];

  return (
    <>
      <nav 
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-primary/95 shadow-md py-4 glass-nav border-b border-primary-container' 
            : 'bg-[#f8f9fa]/90 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo and Brand */}
            <a href="#home" className="flex items-center gap-2 group transition-transform hover:scale-[1.01]">
              <div className={`p-2 rounded-xl transition-colors duration-300 ${scrolled ? 'bg-secondary-container/10' : 'bg-primary-container/5'}`}>
                <GraduationCap className={`w-7 h-7 ${scrolled ? 'text-secondary-fixed' : 'text-primary'}`} />
              </div>
              <div className="flex flex-col">
                <span className={`font-sans font-extrabold text-lg sm:text-2xl leading-none tracking-tight ${scrolled ? 'text-white' : 'text-primary'}`}>
                  Hanuun Quran Academy
                </span>
                <span className={`text-[10px] font-mono tracking-wider transition-colors uppercase ${scrolled ? 'text-on-primary-container' : 'text-secondary font-semibold'}`}>
                  Barashada Qur'aanka Online • Mogadishu (EAT: {somaliaTime})
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`font-sans font-medium text-sm transition-colors duration-200 relative py-1 hover:text-secondary-fixed group ${
                    scrolled ? 'text-surface-variant' : 'text-on-surface-variant'
                  }`}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </a>
              ))}
              
              {/* My Applications Center Indicator */}
              {enrollmentCount > 0 && (
                <button
                  id="nav-enrollments-btn"
                  onClick={onOpenDashboard}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-xs font-semibold animate-pulse"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Codsiyadaada ({enrollmentCount})</span>
                </button>
              )}

              {/* Action Button */}
              <a
                id="cta-enroll-btn"
                href="#contact"
                className={`flex items-center gap-2 font-sans font-semibold text-xs py-3 px-5 rounded-full shadow-md active:scale-95 duration-100 transition-all ${
                  scrolled 
                    ? 'bg-secondary-container text-on-secondary-container hover:bg-secondary-container/90' 
                    : 'bg-primary text-white hover:bg-primary-container'
                }`}
              >
                Enroll Now / Is-diiwaangeli
              </a>
            </div>

            {/* Desktop Quick Dashboard Button & Mobile Hamburger Toggle */}
            <div className="flex items-center gap-3 md:hidden">
              {enrollmentCount > 0 && (
                <button
                  id="mobile-enrollments-indicator"
                  onClick={onOpenDashboard}
                  className="flex items-center gap-1 px-2.5 py-1 bg-secondary-container text-on-secondary-container rounded-full text-[11px] font-bold"
                >
                  <span>Codsiyada ({enrollmentCount})</span>
                </button>
              )}
              
              <button
                id="hamburger-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  scrolled ? 'text-white hover:bg-white/10' : 'text-primary hover:bg-primary/5'
                }`}
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              id="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />

            {/* Side Drawer */}
            <motion.div
              id="mobile-menu-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 shadow-2xl p-6 flex flex-col md:hidden"
            >
              <div className="flex justify-between items-center pb-6 border-b border-surface-container">
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-6 h-6 text-primary" />
                  <span className="font-sans font-bold text-lg text-primary">Hanuun Quran</span>
                </div>
                <button
                  id="close-mobile-menu"
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg hover:bg-surface-container text-on-surface-variant"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-5 py-8 flex-grow">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-sans font-semibold text-base py-1 text-primary hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </a>
                ))}

                {enrollmentCount > 0 && (
                  <button
                    id="mobile-view-applications-btn"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenDashboard();
                    }}
                    className="flex items-center justify-between mt-4 px-4 py-3 bg-secondary-container text-on-secondary-container rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity text-left"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Codsiyadaada Diyaar Ah
                    </span>
                    <span className="bg-primary/10 px-2 py-0.5 rounded-full text-xs">
                      {enrollmentCount}
                    </span>
                  </button>
                )}
              </div>

              {/* CTA and local info */}
              <div className="mt-auto border-t border-surface-container pt-6 space-y-4">
                <div className="text-xs text-on-surface-variant flex items-center gap-1.5 bg-surface-container-low p-3 rounded-xl">
                  <Globe className="w-4 h-4 text-secondary" />
                  <span>EAT (MogadishuTime): <strong className="text-primary">{somaliaTime}</strong></span>
                </div>
                
                <a
                  id="mobile-enroll-drawer-btn"
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-primary text-white py-3 px-5 rounded-full shadow-md font-sans font-semibold text-sm hover:bg-primary-container transition-all"
                >
                  Enroll Now / Is-diiwaangeli
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
