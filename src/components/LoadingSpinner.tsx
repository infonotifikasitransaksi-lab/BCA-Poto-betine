import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'bca' | 'white' | 'primary' | 'subtle' | 'emerald';
  label?: string;
  sublabel?: string;
  step?: number;
  totalSteps?: number;
  stages?: string[];
  currentStageIndex?: number;
  progress?: number; // 0 to 100
  status?: 'loading' | 'success' | 'error';
  fullScreen?: boolean;
  blur?: boolean;
  showLogo?: boolean;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  variant = 'bca',
  label,
  sublabel,
  step,
  totalSteps,
  stages,
  currentStageIndex,
  progress,
  status = 'loading',
  fullScreen = false,
  blur = true,
  showLogo = false,
  className = '',
}) => {
  const sizeMap = {
    sm: {
      spinner: 'w-6 h-6 border-2',
      icon: 'w-4 h-4',
      text: 'text-xs',
      subtext: 'text-[10px]',
      logo: 'text-[9px]',
      wrapper: 'p-2',
      trackH: 'h-1.5',
    },
    md: {
      spinner: 'w-11 h-11 border-[3px]',
      icon: 'w-6 h-6',
      text: 'text-sm',
      subtext: 'text-xs',
      logo: 'text-[11px]',
      wrapper: 'p-4',
      trackH: 'h-2',
    },
    lg: {
      spinner: 'w-16 h-16 border-4',
      icon: 'w-8 h-8',
      text: 'text-base',
      subtext: 'text-xs sm:text-sm',
      logo: 'text-xs',
      wrapper: 'p-6',
      trackH: 'h-2.5',
    },
    xl: {
      spinner: 'w-22 h-22 border-[4.5px]',
      icon: 'w-12 h-12',
      text: 'text-lg sm:text-xl',
      subtext: 'text-sm',
      logo: 'text-sm',
      wrapper: 'p-8',
      trackH: 'h-3',
    },
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  const colorStyles = {
    bca: {
      spinnerBorder: 'border-blue-200/50 border-t-[#00529C] border-r-[#00A3E0]',
      glow: 'bg-[#00529C]/25',
      halo: 'border-t-[#00529C] border-r-[#00A3E0]',
      label: 'text-slate-900',
      sublabel: 'text-slate-500',
      progressBar: 'from-[#00529C] to-[#00A3E0]',
      badgeBg: 'bg-blue-50 text-[#00529C] border-blue-200',
      activeStep: 'bg-[#00529C] text-white',
      inactiveStep: 'bg-slate-200 text-slate-500',
    },
    white: {
      spinnerBorder: 'border-white/20 border-t-white border-r-cyan-300',
      glow: 'bg-cyan-400/30',
      halo: 'border-t-white border-r-cyan-300',
      label: 'text-white',
      sublabel: 'text-blue-100/85',
      progressBar: 'from-cyan-400 via-sky-300 to-blue-400',
      badgeBg: 'bg-white/15 text-cyan-200 border-white/20',
      activeStep: 'bg-cyan-400 text-slate-900',
      inactiveStep: 'bg-white/20 text-white/60',
    },
    primary: {
      spinnerBorder: 'border-cyan-200/30 border-t-cyan-400 border-r-blue-400',
      glow: 'bg-cyan-500/25',
      halo: 'border-t-cyan-300 border-r-sky-400',
      label: 'text-cyan-200',
      sublabel: 'text-blue-200/70',
      progressBar: 'from-cyan-400 to-blue-500',
      badgeBg: 'bg-cyan-950/40 text-cyan-300 border-cyan-500/30',
      activeStep: 'bg-cyan-400 text-slate-950',
      inactiveStep: 'bg-white/10 text-cyan-200/50',
    },
    emerald: {
      spinnerBorder: 'border-emerald-200/40 border-t-emerald-500 border-r-teal-400',
      glow: 'bg-emerald-500/30',
      halo: 'border-t-emerald-400 border-r-teal-300',
      label: 'text-emerald-950 dark:text-emerald-100',
      sublabel: 'text-emerald-700 dark:text-emerald-300/80',
      progressBar: 'from-emerald-400 to-teal-500',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      activeStep: 'bg-emerald-500 text-white',
      inactiveStep: 'bg-emerald-100 text-emerald-600',
    },
    subtle: {
      spinnerBorder: 'border-slate-200 border-t-slate-700 border-r-slate-400',
      glow: 'bg-slate-400/20',
      halo: 'border-t-slate-700 border-r-slate-400',
      label: 'text-slate-700',
      sublabel: 'text-slate-400',
      progressBar: 'from-slate-600 to-slate-400',
      badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
      activeStep: 'bg-slate-700 text-white',
      inactiveStep: 'bg-slate-200 text-slate-500',
    },
  };

  const currentColor = colorStyles[variant] || colorStyles.bca;

  // Active step calculation
  const computedCurrentStep = currentStageIndex !== undefined 
    ? currentStageIndex + 1 
    : step !== undefined 
    ? step 
    : 1;
    
  const computedTotalSteps = stages && stages.length > 0 
    ? stages.length 
    : totalSteps || 1;

  // Progress calculation
  const computedProgress = progress !== undefined
    ? Math.min(100, Math.max(0, progress))
    : computedTotalSteps > 1
    ? Math.min(100, Math.max(0, (computedCurrentStep / computedTotalSteps) * 100))
    : undefined;

  // Active stage text
  const currentStageText = stages && currentStageIndex !== undefined && stages[currentStageIndex]
    ? stages[currentStageIndex]
    : label;

  const spinnerElement = (
    <div className={`flex flex-col items-center justify-center text-center ${currentSize.wrapper} ${className} select-none`}>
      {/* Central Interactive Spinner with Stage-Morphing Animations */}
      <div className="relative flex items-center justify-center">
        {/* Ambient Halo Glow */}
        <motion.div
          animate={{
            scale: [1, 1.28, 1],
            opacity: [0.45, 0.85, 0.45],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: 'easeInOut',
          }}
          className={`absolute inset-0 rounded-full ${currentColor.glow} blur-xl pointer-events-none`}
        />

        {/* Animated Rotating Ring Track */}
        {status === 'loading' && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 1.1,
              ease: 'linear',
            }}
            className={`rounded-full ${currentSize.spinner} ${currentColor.spinnerBorder} shadow-xs`}
          />
        )}

        {/* Center Content Transition (Loading Dot, Logo, or Success Icon) */}
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success-icon"
              initial={{ scale: 0, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="flex items-center justify-center text-emerald-500"
            >
              <CheckCircle2 className={`${currentSize.icon} stroke-[2.5] drop-shadow-md`} />
            </motion.div>
          ) : status === 'error' ? (
            <motion.div
              key="error-icon"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="flex items-center justify-center text-red-500"
            >
              <AlertCircle className={`${currentSize.icon} stroke-[2.5]`} />
            </motion.div>
          ) : showLogo ? (
            <motion.div
              key="logo-content"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <span className={`font-black tracking-tight text-[#00529C] ${currentSize.logo}`}>
                BCA
              </span>
            </motion.div>
          ) : (
            <motion.div
              key={`pulse-dot-${computedCurrentStep}`}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [1, 1.25, 1], opacity: [0.8, 1, 0.8] }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="absolute w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Stage Dots / Steps Indicator */}
      {computedTotalSteps > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center gap-1.5 mt-3.5"
        >
          {Array.from({ length: computedTotalSteps }).map((_, idx) => {
            const stepNum = idx + 1;
            const isPassed = stepNum < computedCurrentStep;
            const isCurrent = stepNum === computedCurrentStep;

            return (
              <motion.div
                key={`step-dot-${idx}`}
                animate={{
                  scale: isCurrent ? 1.25 : 1,
                  opacity: isCurrent ? 1 : isPassed ? 0.85 : 0.4,
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  isCurrent || isPassed ? currentColor.activeStep : currentColor.inactiveStep
                }`}
              />
            );
          })}
        </motion.div>
      )}

      {/* Smooth Stage Text & Status Badge Transition */}
      <div className="mt-3 w-full max-w-xs space-y-1.5 overflow-hidden">
        {/* Dynamic Stage Pill Badge */}
        {stages && stages.length > 0 && (
          <AnimatePresence mode="wait">
            <motion.div
              key={`badge-step-${computedCurrentStep}`}
              initial={{ opacity: 0, y: -6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold shadow-xs backdrop-blur-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5 animate-pulse" />
              <span>
                Tahap {computedCurrentStep} dari {computedTotalSteps}
              </span>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Dynamic Animated Label Transition */}
        <AnimatePresence mode="wait">
          {currentStageText && (
            <motion.p
              key={`label-${currentStageText}`}
              initial={{ opacity: 0, y: 8, filter: 'blur(2px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(2px)' }}
              transition={{
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`font-bold tracking-tight ${currentSize.text} ${currentColor.label}`}
            >
              {currentStageText}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Dynamic Animated Sublabel Transition */}
        <AnimatePresence mode="wait">
          {sublabel && (
            <motion.p
              key={`sublabel-${sublabel}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{
                duration: 0.28,
                ease: 'easeOut',
              }}
              className={`${currentSize.subtext} ${currentColor.sublabel} leading-relaxed mx-auto max-w-xs`}
            >
              {sublabel}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Smooth Animated Progress Bar */}
        {computedProgress !== undefined && (
          <motion.div
            initial={{ opacity: 0, scaleX: 0.9 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.3 }}
            className={`w-full bg-black/10 dark:bg-white/10 ${currentSize.trackH} rounded-full overflow-hidden p-[1.5px] mt-2.5 shadow-inner`}
          >
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${currentColor.progressBar}`}
              initial={{ width: 0 }}
              animate={{ width: `${computedProgress}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </motion.div>
        )}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 ${
            blur ? 'backdrop-blur-md' : ''
          }`}
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 8 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/15 to-white/5 border border-white/20 shadow-2xl backdrop-blur-2xl max-w-sm w-full flex flex-col items-center ring-1 ring-white/10"
          >
            {spinnerElement}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return spinnerElement;
};

