import { useState } from 'react';
import { ArrowRight, BookOpen, Clock, Lightbulb, CheckCircle, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { courses } from '../data';
import { Course } from '../types';

interface CoursesProps {
  onSelectCourse: (courseTitle: string) => void;
}

export default function Courses({ onSelectCourse }: CoursesProps) {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleEnrollClick = (courseTitle: string) => {
    onSelectCourse(courseTitle);
    // Smooth scroll to contact form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="courses" className="py-16 md:py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header container */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <motion.h2 
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-sans font-extrabold text-3xl sm:text-4xl text-primary"
            >
              Koorsooyinka aan bixino / Our Courses
            </motion.h2>
            <p className="text-on-surface-variant text-base sm:text-lg">
              Select a specialized path designed for your current level and spiritual goals.
            </p>
          </div>
          <motion.a 
            href="#contact"
            whileHover={{ x: 5 }}
            className="text-secondary font-sans font-bold text-sm flex items-center gap-2 hover:text-[#005047] transition-all"
          >
            <span>View All Details / Faahfaahin dheeraad ah</span>
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative bg-white rounded-[32px] overflow-hidden shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 border border-outline-variant/10 flex flex-col justify-between transition-all duration-300"
            >
              {/* Image banner */}
              <div className="aspect-[16/10] overflow-hidden relative">
                <img 
                  src={course.imageUrl} 
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#003527]/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm shadow-md">
                  {course.category} / {course.categorySomali}
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-primary mb-3 leading-snug">
                    {course.titleSomali} 
                    <span className="block text-sm font-semibold text-secondary font-mono tracking-wide mt-1 uppercase">
                      {course.title}
                    </span>
                  </h3>
                  <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed mb-6">
                    {course.description}
                    <span className="block text-xs text-on-surface-variant/75 italic mt-2 border-t border-surface-container pt-2">
                      {course.descriptionSomali}
                    </span>
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-surface-container">
                  {/* Track Progress representation */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-on-surface-variant">
                      <span>Course Track Level</span>
                      <span className="text-secondary">{course.level} ({course.progressPercent}%)</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-secondary rounded-full transition-all duration-1000"
                        style={{ width: `${course.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex gap-2.5 pt-2">
                    <button
                      onClick={() => setSelectedCourse(course)}
                      className="flex-1 bg-surface-container hover:bg-surface-container-high text-primary/95 text-xs font-bold py-3 px-2 rounded-xl border border-outline-variant/30 active:scale-95 transition-all text-center"
                    >
                      Syllabus / Waxyaabaha aad baranayso
                    </button>
                    <button
                      onClick={() => handleEnrollClick(course.titleSomali + ' / ' + course.title)}
                      className="flex-1 bg-gradient-to-r from-primary to-[#064e3b] text-white text-xs font-bold py-3 px-2 rounded-xl shadow-md active:scale-95 transition-all text-center hover:shadow-primary/10"
                    >
                      Enroll / Codso
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Syllabus Detail Drawer / Modal Overlay */}
      <AnimatePresence>
        {selectedCourse && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourse(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-x-4 bottom-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full max-w-lg bg-white rounded-[32px] p-6 md:p-8 shadow-2xl z-50 border border-outline-variant/30 overflow-y-auto max-h-[85vh] md:max-h-none"
            >
              <div className="flex justify-between items-start pb-4 border-b border-surface-container">
                <div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-secondary font-bold">
                    Course Path details
                  </span>
                  <h3 className="font-sans font-extrabold text-xl text-primary mt-1">
                    {selectedCourse.titleSomali}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="p-1 rounded-lg hover:bg-surface-container text-on-surface-variant font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Syllabus items */}
              <div className="py-6 space-y-5">
                <div className="flex items-center gap-3 bg-primary/5 p-4 rounded-xl">
                  <Clock className="w-5 h-5 text-secondary shrink-0" />
                  <div>
                    <span className="text-xs text-[#707974] block uppercase tracking-wider font-mono">Suggested Duration</span>
                    <strong className="text-sm text-primary">{selectedCourse.duration}</strong>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-extrabold text-[#707974] block uppercase tracking-wider font-mono">
                    Curriculum Modules (Qaabka Waxbarasho):
                  </span>
                  <div className="space-y-2.5">
                    {selectedCourse.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex gap-2.5 items-start">
                        <CheckCircle className="w-4.5 h-4.5 text-secondary shrink-0 mt-0.5" />
                        <span className="text-sm text-on-surface leading-normal">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-surface-container flex gap-3">
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="flex-1 bg-surface-container hover:bg-surface-container-high py-3 rounded-full text-xs font-bold text-on-surface"
                >
                  Close / Xir
                </button>
                <button
                  onClick={() => {
                    const title = selectedCourse.titleSomali + ' / ' + selectedCourse.title;
                    setSelectedCourse(null);
                    handleEnrollClick(title);
                  }}
                  className="flex-1 bg-primary hover:bg-[#006b5f] text-white py-3 rounded-full text-xs font-bold shadow-md flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Choose This / Dooro Koorsadan</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
