import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Courses from './components/Courses';
import About from './components/About';
import FAQ from './components/FAQ';
import RegistrationForm from './components/RegistrationForm';
import EnrollmentDashboard from './components/EnrollmentDashboard';
import Footer from './components/Footer';
import { Enrollment } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowDownCircle, CheckCircle, GraduationCap } from 'lucide-react';

export default function App() {
  const [selectedCourseTitle, setSelectedCourseTitle] = useState('');
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Initial load of submitted enrollments
  useEffect(() => {
    try {
      const stored = localStorage.getItem('hanuun_enrollments');
      if (stored) {
        setEnrollments(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Could not parse enrollments: ", e);
    }
  }, []);

  const handleSelectCourse = (courseTitle: string) => {
    setSelectedCourseTitle(courseTitle);
    setToastMessage(`Koorsada "${courseTitle}" waa la doortay! U gudub foomka.`);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  const handleRegisterSuccess = (newEnrollment: Enrollment) => {
    const updated = [newEnrollment, ...enrollments];
    setEnrollments(updated);
    localStorage.setItem('hanuun_enrollments', JSON.stringify(updated));
  };

  const handleCancelEnrollment = (id: string) => {
    const filtered = enrollments.filter(e => e.id !== id);
    setEnrollments(filtered);
    localStorage.setItem('hanuun_enrollments', JSON.stringify(filtered));
  };

  return (
    <div className="bg-[#f8f9fa] text-[#191c1d] font-sans antialiased min-h-screen relative flex flex-col selection:bg-[#62fae3] selection:text-[#00201c] scroll-smooth">
      {/* Dynamic Scrolling Indicator Notification Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-24 left-1/2 z-50 bg-[#003527] text-[#62fae3] border border-[#064e3b] px-6 py-3.5 rounded-2xl shadow-xl flex items-center gap-2 text-xs sm:text-sm font-semibold max-w-[90vw] text-center"
            id="toast-notification"
          >
            <CheckCircle className="w-5 h-5 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modern navigation section */}
      <Navbar 
        onOpenDashboard={() => setDashboardOpen(true)} 
        enrollmentCount={enrollments.length} 
      />

      {/* Core landing section tracks */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <Hero />

        {/* Why Choose Us features */}
        <Features />

        {/* Course tracks */}
        <Courses onSelectCourse={handleSelectCourse} />

        {/* About Info & Quotes */}
        <About />

        {/* Interactive FAQ list */}
        <FAQ />

        {/* Form and Contacts */}
        <RegistrationForm 
          selectedCourseTitle={selectedCourseTitle} 
          onRegisterSuccess={handleRegisterSuccess} 
        />

      </main>

      {/* Corporate footer details */}
      <Footer />

      {/* Interactive dashboard side modal */}
      <AnimatePresence>
        {dashboardOpen && (
          <EnrollmentDashboard 
            enrollments={enrollments} 
            onCancelEnrollment={handleCancelEnrollment} 
            onClose={() => setDashboardOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
