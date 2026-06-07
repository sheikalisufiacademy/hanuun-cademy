import { Clock, CheckCircle, Smartphone, ExternalLink, Trash2, Calendar, Sparkles, AlertCircle, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Enrollment } from '../types';

interface EnrollmentDashboardProps {
  enrollments: Enrollment[];
  onCancelEnrollment: (id: string) => void;
  onClose: () => void;
}

export default function EnrollmentDashboard({
  enrollments,
  onCancelEnrollment,
  onClose
}: EnrollmentDashboardProps) {
  return (
    <div id="enrollment-dashboard-modal" className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
        id="dashboard-backdrop"
      />

      <div className="flex min-h-screen items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative bg-white w-full max-w-2xl rounded-[32px] p-6 sm:p-8 shadow-2xl border border-outline-variant/20 overflow-hidden"
          id="dashboard-container"
        >
          {/* Top colored aesthetic bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-secondary to-secondary-container" />

          {/* Modal Header */}
          <div className="flex justify-between items-start pb-4 border-b border-surface-container mt-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-secondary font-bold uppercase tracking-widest font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Student Enrollment Center</span>
              </div>
              <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-primary mt-1">
                Koonfurta Diiwaangelinta / My Applications
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-surface-container text-on-surface-variant font-bold text-lg"
              id="close-dashboard-button"
            >
              ✕
            </button>
          </div>

          {/* Enrollment cards list */}
          <div className="py-6 space-y-6 max-h-[60vh] overflow-y-auto pr-1">
            {enrollments.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <BookOpen className="w-16 h-16 text-outline-variant mx-auto opacity-40" />
                <div className="space-y-1">
                  <p className="font-sans font-medium text-on-surface">Majiraan koorsooyin aad codsatay weli.</p>
                  <p className="text-xs text-on-surface-variant">Your enrollment list is currently empty. Use the form below to apply!</p>
                </div>
              </div>
            ) : (
              enrollments.map((enr) => (
                <div 
                  key={enr.id} 
                  className="bg-surface p-5 rounded-2xl border border-outline-variant/30 relative flex flex-col justify-between"
                >
                  {/* Status Indicator Badge */}
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase bg-primary/10 text-[#005047] px-2.5 py-1 rounded-full font-bold">
                        {enr.id}
                      </span>
                      <h4 className="font-sans font-extrabold text-[#003527] text-base sm:text-lg mt-2">
                        {enr.courseTitle}
                      </h4>
                      <p className="text-xs text-[#707974] font-mono mt-0.5">Submitted: {enr.createdAt}</p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-[#b0f0d6] text-[#005047] px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#006b5f] animate-ping" />
                        <span>Reversing review</span>
                      </span>
                      <button
                        onClick={() => onCancelEnrollment(enr.id)}
                        className="text-error hover:text-error/80 text-xs font-semibold flex items-center gap-1 mt-1 hover:underline outline-none"
                        title="Delete enrollment request"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Cancel / Ka laabo</span>
                      </button>
                    </div>
                  </div>

                  {/* Flow pipeline steps representation */}
                  <div className="grid grid-cols-3 gap-1.5 border-t border-dashed border-[#bfc9c3] pt-4 mt-2">
                    <div className="text-center space-y-1">
                      <div className="w-6 h-6 rounded-full bg-[#003527] text-white flex items-center justify-center text-[10px] font-bold mx-auto">✓</div>
                      <p className="text-[10px] font-sans font-bold text-[#003527]">Registered</p>
                    </div>
                    <div className="text-center space-y-1 opacity-75">
                      <div className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-[10px] font-bold mx-auto">2</div>
                      <p className="text-[10px] font-sans font-semibold text-secondary">Reviewing</p>
                    </div>
                    <div className="text-center space-y-1 opacity-50">
                      <div className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center text-[10px] font-bold mx-auto">3</div>
                      <p className="text-[10px] font-sans">Zoom Class Scheduled</p>
                    </div>
                  </div>

                  {/* WhatsApp contact guidance */}
                  <div className="bg-[#b3f3ea]/20 rounded-xl p-3.5 mt-4 flex gap-2.5 items-start">
                    <Smartphone className="w-4.5 h-4.5 text-[#006b5f] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-primary font-bold">WhatsApp Action Required:</p>
                      <p className="text-[11px] text-[#005047] leading-relaxed mt-0.5">
                        Fadlan xaqiiji lambarkaaga <strong className="font-extrabold">{enr.whatsappNumber}</strong>. Our headteacher team will schedule your placement level test via this number.
                      </p>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-surface-container flex justify-between items-center bg-white">
            <div className="flex items-center gap-1 text-xs text-on-surface-variant">
              <AlertCircle className="w-4 h-4 text-secondary shrink-0" />
              <span>Questions? WhatsApp us at +251 91 519 9892</span>
            </div>
            <button
              onClick={onClose}
              className="bg-primary hover:bg-[#003527]/90 text-white font-sans font-bold text-xs py-2.5 px-6 rounded-full transition-all cursor-pointer"
            >
              Continue / Xir
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
