import React from 'react';
import { motion } from 'motion/react';
import { BrandInfo } from '../utils/luhn';

interface Card3DProps {
  isFlipped: boolean;
  cardNumber: string;
  brandInfo: BrandInfo;
  bankName: string;
  cardGradient: string;
  cvvValue: string;
  expiryValue: string;
}

export const Card3D: React.FC<Card3DProps> = ({
  isFlipped,
  cardNumber,
  brandInfo,
  bankName,
  cardGradient,
  cvvValue,
  expiryValue,
}) => {
  const defaultGradient = 'linear-gradient(135deg, #004d85 0%, #0066AE 100%)';
  const bgStyle = cardGradient || defaultGradient;

  return (
    <div
      className="w-full my-2.5 sm:my-3 select-none"
      style={{
        perspective: '1000px',
        WebkitPerspective: '1000px',
      }}
    >
      <motion.div
        className="w-full aspect-[1.586/1] max-h-[220px] rounded-xl sm:rounded-2xl relative shadow-md"
        style={{
          transformStyle: 'preserve-3d',
          WebkitTransformStyle: 'preserve-3d',
          transformOrigin: 'center center',
        }}
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* FRONT CARD FACE */}
        <div
          className="absolute inset-0 p-3.5 xs:p-4 sm:p-5 flex flex-col justify-between rounded-xl sm:rounded-2xl text-white shadow-lg border border-white/25 overflow-hidden"
          style={{
            background: bgStyle,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(0deg)',
            WebkitTransform: 'rotateY(0deg)',
          }}
        >
          {/* Top row: Bank Name & Brand Info */}
          <div className="flex justify-between items-start gap-2 relative z-10">
            <div className="min-w-0 flex-1">
              <span className="font-extrabold text-xs xs:text-sm sm:text-base tracking-wider block drop-shadow-sm truncate">
                {bankName || 'BANK BCA'}
              </span>
              <span className="text-[8.5px] xs:text-[9.5px] sm:text-[10.5px] text-cyan-200 font-semibold tracking-wider uppercase block truncate mt-0.5">
                Paspor Digital / Debit
              </span>
            </div>
            <div className="text-right shrink-0">
              <span className="text-[9px] xs:text-[10px] sm:text-xs font-black tracking-wider px-2 py-0.5 rounded bg-white/20 border border-white/30 uppercase whitespace-nowrap inline-block shadow-2xs">
                {brandInfo.name}
              </span>
            </div>
          </div>

          {/* Chip & Contactless Icon */}
          <div className="flex items-center gap-2.5 my-1 relative z-10">
            <div className="w-8 h-6 xs:w-9 xs:h-7 rounded-sm xs:rounded-md bg-gradient-to-tr from-amber-300 via-yellow-400 to-amber-200 border border-amber-500/60 shadow-xs flex items-center justify-center relative overflow-hidden shrink-0">
              <div className="w-full h-[1px] bg-amber-700/40 absolute top-2" />
              <div className="w-full h-[1px] bg-amber-700/40 absolute bottom-2" />
              <div className="h-full w-[1px] bg-amber-700/40 absolute left-2.5" />
            </div>
            <svg className="w-4 h-4 xs:w-5 xs:h-5 text-white/85 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M8.111 16.404a5.5 5.5 0 010-7.778M12.354 19.232a9.5 9.5 0 000-13.435M16.596 22.06a13.5 13.5 0 000-19.09" />
            </svg>
          </div>

          {/* Card Number */}
          <div className="min-w-0 relative z-10">
            <div className="text-xs xs:text-sm sm:text-lg font-mono tracking-widest font-bold drop-shadow-sm whitespace-nowrap overflow-hidden text-ellipsis">
              {cardNumber || '•••• •••• •••• ••••'}
            </div>

            {/* Bottom Row: Expiry */}
            <div className="flex justify-between items-end mt-1.5 xs:mt-2 text-xs">
              <div>
                <span className="text-[7.5px] xs:text-[8.5px] text-white/75 block uppercase font-semibold">Berlaku S/D</span>
                <span className="font-mono font-bold tracking-wider text-[11px] xs:text-xs sm:text-sm">{expiryValue || 'MM/YY'}</span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[8px] xs:text-[9px] sm:text-[10px] font-extrabold text-white/95 bg-white/15 px-1.5 xs:px-2 py-0.5 rounded border border-white/20 whitespace-nowrap tracking-wide">
                  BCA SECURE
                </span>
              </div>
            </div>
          </div>

          {/* Subtle glossy sheen */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-black/15 pointer-events-none" />
        </div>

        {/* BACK CARD FACE */}
        <div
          className="absolute inset-0 pt-3 flex flex-col justify-between rounded-xl sm:rounded-2xl text-white shadow-lg border border-white/25 overflow-hidden"
          style={{
            background: bgStyle,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            WebkitTransform: 'rotateY(180deg)',
          }}
        >
          <div className="w-full h-8 xs:h-9 sm:h-11 bg-slate-900 mt-1 shadow-inner" />

          <div className="px-4 xs:px-5 my-1">
            <span className="text-[8.5px] xs:text-[9.5px] text-white/85 block mb-1 font-semibold tracking-wide">OTORISASI CVV / CVC</span>
            <div className="w-full h-7 xs:h-8 sm:h-9 bg-white text-slate-900 font-mono font-bold flex items-center justify-end px-3 rounded text-xs xs:text-sm sm:text-base tracking-widest shadow-inner">
              {cvvValue ? '•'.repeat(cvvValue.length) : '•••'}
            </div>
          </div>

          <div className="px-3 xs:px-5 pb-2.5 xs:pb-3 text-[8px] xs:text-[9px] text-white/80 leading-tight text-center">
            Kartu ini dilindungi enkripsi perbankan BCA. Jangan berikan kode CVV kepada siapapun.
          </div>

          {/* Subtle glossy sheen */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-black/20 pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
};
