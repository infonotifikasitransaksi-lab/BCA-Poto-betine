import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle } from 'lucide-react';

export interface FieldStatusIndicatorProps {
  status: 'idle' | 'pending' | 'valid' | 'invalid';
  counterText?: string;
  tooltip?: string;
}

export const FieldStatusIndicator: React.FC<FieldStatusIndicatorProps> = ({
  status,
  counterText,
  tooltip,
}) => {
  return (
    <div className="flex items-center gap-1 pointer-events-none select-none">
      {counterText && status === 'pending' && (
        <motion.span
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          className="text-[10px] sm:text-[11px] font-mono font-bold text-slate-500 bg-slate-200/80 border border-slate-300 px-1.5 py-0.5 rounded"
        >
          {counterText}
        </motion.span>
      )}

      <AnimatePresence mode="wait">
        {status === 'valid' && (
          <motion.div
            key="valid"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            className="text-emerald-600 flex items-center justify-center"
            title={tooltip || 'Format & validasi terpenuhi'}
          >
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 fill-emerald-100" />
          </motion.div>
        )}

        {status === 'invalid' && (
          <motion.div
            key="invalid"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            className="text-rose-500 flex items-center justify-center"
            title={tooltip || 'Data belum valid'}
          >
            <XCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-rose-100" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
