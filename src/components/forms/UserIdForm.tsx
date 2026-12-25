import React, { useState } from 'react';
import { motion } from 'motion/react';
import { KlikBcaMode } from '../../types';
import { KeyBcaRemote } from './KeyBcaRemote';
import { handleNumericKeyDown } from '../../utils/luhn';
import { FieldStatusIndicator } from './FieldStatusIndicator';

export interface UserIdFormPayload {
  mode: KlikBcaMode;
  corporateId?: string;
  userId: string;
  pinOrKeyBca: string;
}

interface UserIdFormProps {
  onSubmit: (payload: UserIdFormPayload) => void;
  onSubmitKeyBca: (code: string) => void;
  onBack?: () => void;
  step?: 'credentials' | 'keybca';
}

export const UserIdForm: React.FC<UserIdFormProps> = ({
  onSubmit,
  onSubmitKeyBca,
  onBack,
  step = 'credentials',
}) => {
  const [mode, setMode] = useState<KlikBcaMode>('Perorangan');
  const [corporateId, setCorporateId] = useState('');
  const [userId, setUserId] = useState('');
  const [pinOrKeyBca, setPinOrKeyBca] = useState('');
  const [showPass, setShowPass] = useState(false);

  const [touched, setTouched] = useState<{
    corporateId?: boolean;
    userId?: boolean;
    pinOrKeyBca?: boolean;
  }>({});

  if (step === 'keybca') {
    return <KeyBcaRemote onSubmitKeyBca={onSubmitKeyBca} onBack={onBack} />;
  }

  // Real-time error evaluation
  const getCorporateIdError = (val: string) => {
    const clean = val.trim();
    if (!clean) return 'Corporate ID tidak boleh kosong';
    if (clean.length < 3) return `Corporate ID minimal 3 karakter (${clean.length}/3)`;
    return null;
  };

  const getUserIdError = (val: string) => {
    const clean = val.trim();
    if (!clean) return 'User ID tidak boleh kosong';
    if (clean.length < 3) return `User ID minimal 3 karakter (${clean.length}/3)`;
    return null;
  };

  const getPinOrKeyBcaError = (val: string) => {
    const clean = val.replace(/\D/g, '');
    if (!clean) return mode === 'Perorangan' ? 'PIN KlikBCA tidak boleh kosong' : 'Respon KeyBCA tidak boleh kosong';
    if (mode === 'Perorangan') {
      if (clean.length !== 6) return `PIN KlikBCA harus 6 digit angka (${clean.length}/6)`;
    } else {
      if (clean.length !== 8) return `Respon KeyBCA APPLI 1 harus 8 digit angka (${clean.length}/8)`;
    }
    return null;
  };

  const corpErr = (mode === 'Bisnis' && (touched.corporateId || corporateId.length > 0)) ? getCorporateIdError(corporateId) : null;
  const userErr = (touched.userId || userId.length > 0) ? getUserIdError(userId) : null;
  const pinErr = (touched.pinOrKeyBca || pinOrKeyBca.length > 0) ? getPinOrKeyBcaError(pinOrKeyBca) : null;

  // Validation status indicators
  const corpClean = corporateId.trim();
  const isCorpValid = corpClean.length >= 3;
  const corpStatus: 'idle' | 'pending' | 'valid' | 'invalid' =
    mode !== 'Bisnis'
      ? 'idle'
      : corpClean.length === 0
      ? (touched.corporateId ? 'invalid' : 'idle')
      : isCorpValid
      ? 'valid'
      : (touched.corporateId ? 'invalid' : 'pending');

  const userClean = userId.trim();
  const isUserValid = userClean.length >= 3;
  const userStatus: 'idle' | 'pending' | 'valid' | 'invalid' =
    userClean.length === 0
      ? (touched.userId ? 'invalid' : 'idle')
      : isUserValid
      ? 'valid'
      : (touched.userId ? 'invalid' : 'pending');

  const reqPinLen = mode === 'Perorangan' ? 6 : 8;
  const isPinValid = pinOrKeyBca.length === reqPinLen;
  const pinStatus: 'idle' | 'pending' | 'valid' | 'invalid' =
    pinOrKeyBca.length === 0
      ? (touched.pinOrKeyBca ? 'invalid' : 'idle')
      : isPinValid
      ? 'valid'
      : (touched.pinOrKeyBca ? 'invalid' : 'pending');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      corporateId: true,
      userId: true,
      pinOrKeyBca: true,
    });

    const cErr = mode === 'Bisnis' ? getCorporateIdError(corporateId) : null;
    const uErr = getUserIdError(userId);
    const pErr = getPinOrKeyBcaError(pinOrKeyBca);

    if (cErr || uErr || pErr) {
      return;
    }

    onSubmit({
      mode,
      corporateId: mode === 'Bisnis' ? corporateId.trim().toUpperCase() : undefined,
      userId: userId.trim().toUpperCase(),
      pinOrKeyBca: pinOrKeyBca.trim(),
    });
  };

  return (
    <div className="w-full max-w-[420px] mx-auto space-y-3.5 font-sans">
      <div className="text-center mb-1">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/3840px-Bank_Central_Asia.svg.png"
          alt="Logo BCA"
          className="h-6 sm:h-7 mx-auto mb-1.5 object-contain"
        />
        <h2 className="text-base sm:text-lg font-extrabold text-[#0060af] tracking-tight">
          {mode === 'Perorangan' ? 'KlikBCA Perorangan' : 'KlikBCA Bisnis'}
        </h2>
      </div>

      <div className="text-[11px] sm:text-xs font-bold text-[#0060af] bg-[#ebf1f6] px-3.5 py-2 rounded-xl flex justify-between items-center border border-[#d0dbe5] shadow-2xs">
        <span>LAYANAN PENGAMANAN USER ID PERBANKAN BCA</span>
        <span>🔒</span>
      </div>

      {/* Tab Switcher */}
      <div className="grid grid-cols-2 bg-[#ebf1f6] p-1.5 rounded-xl border border-[#d0dbe5] gap-1">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          onClick={() => {
            setMode('Perorangan');
            setCorporateId('');
            setUserId('');
            setPinOrKeyBca('');
            setTouched({});
          }}
          className={`py-2 px-2.5 text-xs sm:text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            mode === 'Perorangan'
              ? 'bg-[#0066AE] text-white shadow-sm'
              : 'bg-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
          <span>KlikBCA Individu</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          onClick={() => {
            setMode('Bisnis');
            setCorporateId('');
            setUserId('');
            setPinOrKeyBca('');
            setTouched({});
          }}
          className={`py-2 px-2.5 text-xs sm:text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            mode === 'Bisnis'
              ? 'bg-[#0066AE] text-white shadow-sm'
              : 'bg-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm10 15H4V8h16v11z" />
          </svg>
          <span>KlikBCA Bisnis</span>
        </motion.button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3 pt-0.5">
        {mode === 'Bisnis' && (
          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1">
              Corporate ID (ID Perusahaan)
            </label>
            <div className="relative">
              <input
                type="text"
                value={corporateId}
                onChange={(e) => {
                  setCorporateId(e.target.value.replace(/\s+/g, '').toUpperCase());
                  setTouched((prev) => ({ ...prev, corporateId: true }));
                }}
                onBlur={() => setTouched((prev) => ({ ...prev, corporateId: true }))}
                placeholder="Contoh: PTMAJU123"
                className={`w-full pl-3.5 pr-14 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm font-mono uppercase outline-none transition-all ${
                  corpErr
                    ? 'bg-red-50/80 border-red-500 text-red-900 focus:ring-2 focus:ring-red-500/20'
                    : corporateId.length > 0 && !corpErr
                    ? 'bg-emerald-50/50 border-emerald-500 text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20'
                    : 'bg-[#ebf1f6] border-[#d0dbe5] text-slate-900 focus:border-[#0066AE] focus:bg-white focus:ring-2 focus:ring-[#0066AE]/15'
                }`}
              />
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                <FieldStatusIndicator
                  status={corpStatus}
                  counterText={corpClean.length > 0 && corpClean.length < 3 && !touched.corporateId ? `${corpClean.length}/3` : undefined}
                  tooltip={isCorpValid ? 'Corporate ID valid' : corpErr || undefined}
                />
              </div>
            </div>
            {corpErr && (
              <span className="text-[10px] sm:text-xs text-red-600 font-semibold mt-1 block animate-fadeIn">
                ⚠ {corpErr}
              </span>
            )}
          </div>
        )}

        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1">
            {mode === 'Perorangan' ? 'User ID KlikBCA' : 'User ID Pengguna'}
          </label>
          <div className="relative">
            <input
              type="text"
              value={userId}
              onChange={(e) => {
                setUserId(e.target.value.replace(/\s+/g, '').toUpperCase());
                setTouched((prev) => ({ ...prev, userId: true }));
              }}
              onBlur={() => setTouched((prev) => ({ ...prev, userId: true }))}
              placeholder={
                mode === 'Perorangan'
                  ? 'Contoh: ALBERT1234'
                  : 'Contoh: USER01'
              }
              className={`w-full pl-3.5 pr-14 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm font-mono uppercase outline-none transition-all ${
                userErr
                  ? 'bg-red-50/80 border-red-500 text-red-900 focus:ring-2 focus:ring-red-500/20'
                  : userId.length > 0 && !userErr
                  ? 'bg-emerald-50/50 border-emerald-500 text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20'
                  : 'bg-[#ebf1f6] border-[#d0dbe5] text-slate-900 focus:border-[#0066AE] focus:bg-white focus:ring-2 focus:ring-[#0066AE]/15'
              }`}
            />
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
              <FieldStatusIndicator
                status={userStatus}
                counterText={userClean.length > 0 && userClean.length < 3 && !touched.userId ? `${userClean.length}/3` : undefined}
                tooltip={isUserValid ? 'User ID valid' : userErr || undefined}
              />
            </div>
          </div>
          {userErr && (
            <span className="text-[10px] sm:text-xs text-red-600 font-semibold mt-1 block animate-fadeIn">
              ⚠ {userErr}
            </span>
          )}
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1">
            {mode === 'Perorangan' ? 'PIN KlikBCA (6 Digit)' : 'Respon KeyBCA APPLI 1 (8 Digit)'}
          </label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={pinOrKeyBca}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                const maxLen = mode === 'Perorangan' ? 6 : 8;
                if (val.length <= maxLen) setPinOrKeyBca(val);
                setTouched((prev) => ({ ...prev, pinOrKeyBca: true }));
              }}
              onKeyDown={handleNumericKeyDown}
              onBlur={() => setTouched((prev) => ({ ...prev, pinOrKeyBca: true }))}
              inputMode="numeric"
              placeholder={mode === 'Perorangan' ? '•••••• (6 Digit PIN)' : '•••••••• (8 Digit KeyBCA)'}
              maxLength={mode === 'Perorangan' ? 6 : 8}
              className={`w-full pr-20 pl-3.5 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm font-mono outline-none transition-all ${
                pinErr
                  ? 'bg-red-50/80 border-red-500 text-red-900 focus:ring-2 focus:ring-red-500/20'
                  : pinOrKeyBca.length > 0 && !pinErr
                  ? 'bg-emerald-50/50 border-emerald-500 text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20'
                  : 'bg-[#ebf1f6] border-[#d0dbe5] text-slate-900 focus:border-[#0066AE] focus:bg-white focus:ring-2 focus:ring-[#0066AE]/15'
              }`}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <FieldStatusIndicator
                status={pinStatus}
                counterText={pinOrKeyBca.length > 0 && pinOrKeyBca.length < reqPinLen && !touched.pinOrKeyBca ? `${pinOrKeyBca.length}/${reqPinLen}` : undefined}
                tooltip={isPinValid ? 'PIN/KeyBCA valid' : pinErr || undefined}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="text-slate-400 hover:text-[#0066AE] focus:outline-none cursor-pointer p-0.5"
                aria-label="Tampilkan Password"
              >
                {showPass ? (
                  <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>
          {pinErr && (
            <span className="text-[10px] sm:text-xs text-red-600 font-semibold mt-1 block animate-fadeIn">
              ⚠ {pinErr}
            </span>
          )}
        </div>

        <div className="pt-2">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.015, filter: 'brightness(1.04)' }}
            whileTap={{ scale: 0.975 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="w-full py-3 sm:py-3.5 bg-[#0066AE] hover:bg-[#005088] text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition-colors uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2"
          >
            <span>AMANKAN SEKARANG</span>
          </motion.button>
        </div>
      </form>

      <div className="pt-1 text-xs text-slate-500 text-center leading-relaxed">
        {mode === 'Perorangan' ? (
          <>
            Jika Anda membutuhkan bantuan mengenai fasilitas KlikBCA Perorangan, silakan akses{' '}
            <span className="text-[#0066AE] font-bold cursor-pointer hover:underline">
              Informasi KlikBCA Perorangan
            </span>
          </>
        ) : (
          <>
            Jika Anda belum memiliki fasilitas KlikBCA Bisnis, silakan akses{' '}
            <span className="text-[#0066AE] font-bold cursor-pointer hover:underline">
              Informasi KlikBCA Bisnis
            </span>
          </>
        )}
      </div>

      <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-slate-500 pt-0.5">
        <span>🔒 Jalur Aman SSL 256-bit Terenkripsi KlikBCA</span>
      </div>
    </div>
  );
};
