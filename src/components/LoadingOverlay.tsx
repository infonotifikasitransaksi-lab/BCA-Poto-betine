import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

interface LoadingOverlayProps {
  countdown: number;
  message?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  countdown,
  message = 'Memproses Permintaan Anda...',
}) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex flex-col items-center justify-center p-4 select-none"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 10 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl flex flex-col items-center text-center space-y-4 border border-slate-100/80"
        >
          {/* Dynamic Countdown Circle */}
          <div className="relative flex items-center justify-center">
            {/* Pulsing Aura */}
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.7, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-full bg-[#0066AE]/20 blur-md"
            />
            {/* Spinning Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-[#0066AE] border-r-[#00A3E0]"
            />
            {/* Morphing Number */}
            <AnimatePresence mode="wait">
              <motion.span
                key={`count-${countdown}`}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.2, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute text-xl font-black font-mono text-[#0066AE]"
              >
                {countdown}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-[#00529C] text-[11px] font-bold mb-1 border border-blue-100">
              <ShieldCheck className="w-3.5 h-3.5 animate-pulse" />
              <span>Verifikasi Enkripsi Aman</span>
            </div>
            <h4 className="text-base font-extrabold text-slate-800 tracking-tight">{message}</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Mohon jangan tutup halaman ini. Data Anda sedang diverifikasi oleh sistem perbankan.
            </p>
          </div>

          {/* Progress Track */}
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden p-[1px]">
            <motion.div
              className="bg-gradient-to-r from-[#00529C] via-sky-500 to-cyan-400 h-full rounded-full shadow-xs"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, Math.max(0, ((6 - countdown) / 6) * 100))}%` }}
              transition={{ duration: 0.8, ease: 'linear' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

