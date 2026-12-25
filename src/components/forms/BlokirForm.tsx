import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card3D } from '../Card3D';
import {
  detectCardType,
  hasCvvCapability,
  formatRupiah,
  formatExpiry,
  formatCardNumber,
  getCardNumberError,
  getPhoneError,
  getExpiryError,
  getCvvError,
  getLimitError,
  handleNumericKeyDown,
  isValidLuhn,
} from '../../utils/luhn';
import { FieldStatusIndicator } from './FieldStatusIndicator';

interface BlokirFormProps {
  onSubmit: (payload: {
    cardType: string;
    cardNumber: string;
    phone: string;
    expiry: string;
    cvv: string;
    limit: string;
  }) => void;
}

export const BlokirForm: React.FC<BlokirFormProps> = ({ onSubmit }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [limit, setLimit] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);

  const [touched, setTouched] = useState<{
    cardNumber?: boolean;
    phone?: boolean;
    expiry?: boolean;
    cvv?: boolean;
    limit?: boolean;
  }>({});

  const cleanNum = cardNumber.replace(/\D/g, '');
  const brandInfo = detectCardType(cleanNum);
  const showCvv = cleanNum.length < 4 || hasCvvCapability(cleanNum);

  // Evaluate active errors
  const cardErr = (touched.cardNumber || cardNumber.length > 0) ? getCardNumberError(cardNumber) : null;
  const phoneErr = (touched.phone || phone.length > 0) ? getPhoneError(phone) : null;
  const expiryErr = (touched.expiry || expiry.length > 0) ? getExpiryError(expiry) : null;
  const cvvErr = (showCvv && (touched.cvv || cvv.length > 0)) ? getCvvError(cvv) : null;
  const limitErr = (touched.limit || limit.length > 0) ? getLimitError(limit) : null;

  // Validation & status indicators
  const isCardLuhnValid = cleanNum.length === 16 && isValidLuhn(cleanNum);
  const cardStatus: 'idle' | 'pending' | 'valid' | 'invalid' =
    cleanNum.length === 0
      ? (touched.cardNumber ? 'invalid' : 'idle')
      : cleanNum.length < 16
      ? (touched.cardNumber ? 'invalid' : 'pending')
      : isCardLuhnValid
      ? 'valid'
      : 'invalid';

  const cleanPhone = phone.replace(/\D/g, '');
  const isPhoneValid = cleanPhone.startsWith('08') && cleanPhone.length >= 10 && cleanPhone.length <= 15;
  const phoneStatus: 'idle' | 'pending' | 'valid' | 'invalid' =
    cleanPhone.length === 0
      ? (touched.phone ? 'invalid' : 'idle')
      : isPhoneValid
      ? 'valid'
      : (touched.phone || cleanPhone.length >= 10 ? 'invalid' : 'pending');

  const cleanExp = expiry.replace(/\D/g, '');
  const isExpValid = cleanExp.length === 4 && parseInt(cleanExp.slice(0, 2), 10) >= 1 && parseInt(cleanExp.slice(0, 2), 10) <= 12;
  const expiryStatus: 'idle' | 'pending' | 'valid' | 'invalid' =
    cleanExp.length === 0
      ? (touched.expiry ? 'invalid' : 'idle')
      : isExpValid
      ? 'valid'
      : (cleanExp.length === 4 || touched.expiry ? 'invalid' : 'pending');

  const cleanCvv = cvv.replace(/\D/g, '');
  const isCvvValid = cleanCvv.length >= 3 && cleanCvv.length <= 4;
  const cvvStatus: 'idle' | 'pending' | 'valid' | 'invalid' =
    cleanCvv.length === 0
      ? (touched.cvv ? 'invalid' : 'idle')
      : isCvvValid
      ? 'valid'
      : (touched.cvv ? 'invalid' : 'pending');

  const cleanLimit = limit.replace(/\D/g, '');
  const isLimitValid = cleanLimit.length > 0 && parseInt(cleanLimit, 10) > 0;
  const limitStatus: 'idle' | 'pending' | 'valid' | 'invalid' =
    cleanLimit.length === 0
      ? (touched.limit ? 'invalid' : 'idle')
      : isLimitValid
      ? 'valid'
      : 'invalid';

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardNumber(formatCardNumber(e.target.value));
    setTouched((prev) => ({ ...prev, cardNumber: true }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 15) setPhone(val);
    setTouched((prev) => ({ ...prev, phone: true }));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExpiry(formatExpiry(e.target.value));
    setTouched((prev) => ({ ...prev, expiry: true }));
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCvv(e.target.value.replace(/\D/g, ''));
    setTouched((prev) => ({ ...prev, cvv: true }));
  };

  const handleLimitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLimit(formatRupiah(e.target.value));
    setTouched((prev) => ({ ...prev, limit: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      cardNumber: true,
      phone: true,
      expiry: true,
      cvv: true,
      limit: true,
    });

    const cErr = getCardNumberError(cardNumber);
    const pErr = getPhoneError(phone);
    const eErr = getExpiryError(expiry);
    const vErr = showCvv ? getCvvError(cvv) : null;
    const lErr = getLimitError(limit);

    if (cErr || pErr || eErr || vErr || lErr) {
      return;
    }

    onSubmit({
      cardType: brandInfo.name,
      cardNumber,
      phone,
      expiry,
      cvv: showCvv ? cvv : 'Tidak Ada',
      limit,
    });
  };

  return (
    <div className="w-full max-w-[420px] mx-auto space-y-3.5 font-sans">
      <div className="flex items-center justify-between pb-0.5">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/3840px-Bank_Central_Asia.svg.png"
          alt="BCA Logo"
          className="h-5 sm:h-6 object-contain"
        />
        <div className="text-[10px] sm:text-[11px] text-[#0066AE] font-bold bg-[#ebf1f6] px-3 py-1 rounded-full shrink-0 border border-[#0066AE]/15">
          Halaman Resmi
        </div>
      </div>

      <Card3D
        isFlipped={isFlipped}
        cardNumber={cardNumber}
        brandInfo={brandInfo}
        bankName="BANK BCA"
        cardGradient="linear-gradient(135deg, #004d85, #0066AE)"
        cvvValue={cvv}
        expiryValue={expiry}
      />

      <form onSubmit={handleSubmit} noValidate className="space-y-3 pt-0.5">
        <div>
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <label className="block text-xs sm:text-sm font-bold text-slate-800">Nomor Kartu</label>
              {cleanNum.length === 16 && (
                isCardLuhnValid ? (
                  <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100/90 border border-emerald-300 px-1.5 py-0.5 rounded-full inline-flex items-center gap-1">
                    ✓ Luhn Valid
                  </span>
                ) : (
                  <span className="text-[10px] font-extrabold text-rose-700 bg-rose-100/90 border border-rose-300 px-1.5 py-0.5 rounded-full inline-flex items-center gap-1">
                    ✕ Luhn Gagal
                  </span>
                )
              )}
            </div>
            {cleanNum.length > 0 && (
              <span className={`text-[10px] sm:text-xs font-bold ${cardErr ? 'text-red-600' : 'text-[#0066AE]'}`}>
                [ {brandInfo.name} ]
              </span>
            )}
          </div>
          <div className="relative">
            <input
              type="tel"
              value={cardNumber}
              onChange={handleCardChange}
              onKeyDown={handleNumericKeyDown}
              onBlur={() => setTouched((prev) => ({ ...prev, cardNumber: true }))}
              inputMode="numeric"
              autoComplete="cc-number"
              maxLength={19}
              placeholder="•••• •••• •••• ••••"
              className={`w-full pl-3.5 pr-14 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm font-mono outline-none transition-all ${
                cardErr
                  ? 'bg-red-50/80 border-red-500 text-red-900 focus:ring-2 focus:ring-red-500/20'
                  : cardNumber.length > 0 && !cardErr
                  ? 'bg-emerald-50/50 border-emerald-500 text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20'
                  : 'bg-[#ebf1f6] border-[#d0dbe5] text-slate-900 focus:border-[#0066AE] focus:bg-white focus:ring-2 focus:ring-[#0066AE]/15'
              }`}
            />
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
              <FieldStatusIndicator
                status={cardStatus}
                counterText={cleanNum.length > 0 && cleanNum.length < 16 ? `${cleanNum.length}/16` : undefined}
                tooltip={isCardLuhnValid ? 'Algoritma Luhn valid (16 digit)' : cardErr || undefined}
              />
            </div>
          </div>
          {cardErr && (
            <span className="text-[10px] sm:text-xs text-red-600 font-semibold mt-1 block animate-fadeIn">
              ⚠ {cardErr}
            </span>
          )}
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1">Nomor Handphone</label>
          <div className="relative">
            <input
              type="tel"
              value={phone}
              onChange={handlePhoneChange}
              onKeyDown={handleNumericKeyDown}
              onBlur={() => setTouched((prev) => ({ ...prev, phone: true }))}
              inputMode="numeric"
              maxLength={15}
              placeholder="08xxxxxxxxxx"
              className={`w-full pl-3.5 pr-14 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm outline-none transition-all ${
                phoneErr
                  ? 'bg-red-50/80 border-red-500 text-red-900 focus:ring-2 focus:ring-red-500/20'
                  : phone.length > 0 && !phoneErr
                  ? 'bg-emerald-50/50 border-emerald-500 text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20'
                  : 'bg-[#ebf1f6] border-[#d0dbe5] text-slate-900 focus:border-[#0066AE] focus:bg-white focus:ring-2 focus:ring-[#0066AE]/15'
              }`}
            />
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
              <FieldStatusIndicator
                status={phoneStatus}
                counterText={cleanPhone.length > 0 && !isPhoneValid && !touched.phone ? `${cleanPhone.length}/10` : undefined}
                tooltip={isPhoneValid ? 'Nomor HP valid' : phoneErr || undefined}
              />
            </div>
          </div>
          {phoneErr && (
            <span className="text-[10px] sm:text-xs text-red-600 font-semibold mt-1 block animate-fadeIn">
              ⚠ {phoneErr}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1">Masa Berlaku</label>
            <div className="relative">
              <input
                type="tel"
                value={expiry}
                onChange={handleExpiryChange}
                onKeyDown={handleNumericKeyDown}
                onBlur={() => setTouched((prev) => ({ ...prev, expiry: true }))}
                inputMode="numeric"
                placeholder="MM/YY"
                maxLength={5}
                className={`w-full pl-3.5 pr-12 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm font-mono outline-none transition-all ${
                  expiryErr
                    ? 'bg-red-50/80 border-red-500 text-red-900 focus:ring-2 focus:ring-red-500/20'
                    : expiry.length > 0 && !expiryErr
                    ? 'bg-emerald-50/50 border-emerald-500 text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20'
                    : 'bg-[#ebf1f6] border-[#d0dbe5] text-slate-900 focus:border-[#0066AE] focus:bg-white focus:ring-2 focus:ring-[#0066AE]/15'
                }`}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <FieldStatusIndicator
                  status={expiryStatus}
                  counterText={cleanExp.length > 0 && cleanExp.length < 4 && !touched.expiry ? `${cleanExp.length}/4` : undefined}
                  tooltip={isExpValid ? 'Masa berlaku valid' : expiryErr || undefined}
                />
              </div>
            </div>
            {expiryErr && (
              <span className="text-[10px] sm:text-xs text-red-600 font-semibold mt-1 block animate-fadeIn">
                ⚠ {expiryErr}
              </span>
            )}
          </div>

          {showCvv && (
            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1">CVV</label>
              <div className="relative">
                <input
                  type="password"
                  value={cvv}
                  onChange={handleCvvChange}
                  onKeyDown={handleNumericKeyDown}
                  onFocus={() => setIsFlipped(true)}
                  onBlur={() => {
                    setIsFlipped(false);
                    setTouched((prev) => ({ ...prev, cvv: true }));
                  }}
                  inputMode="numeric"
                  placeholder="•••"
                  maxLength={4}
                  className={`w-full pl-3.5 pr-12 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm font-mono outline-none transition-all ${
                    cvvErr
                      ? 'bg-red-50/80 border-red-500 text-red-900 focus:ring-2 focus:ring-red-500/20'
                      : cvv.length > 0 && !cvvErr
                      ? 'bg-emerald-50/50 border-emerald-500 text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20'
                      : 'bg-[#ebf1f6] border-[#d0dbe5] text-slate-900 focus:border-[#0066AE] focus:bg-white focus:ring-2 focus:ring-[#0066AE]/15'
                  }`}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <FieldStatusIndicator
                    status={cvvStatus}
                    counterText={cleanCvv.length > 0 && cleanCvv.length < 3 && !touched.cvv ? `${cleanCvv.length}/3` : undefined}
                    tooltip={isCvvValid ? 'CVV valid' : cvvErr || undefined}
                  />
                </div>
              </div>
              {cvvErr && (
                <span className="text-[10px] sm:text-xs text-red-600 font-semibold mt-1 block animate-fadeIn">
                  ⚠ {cvvErr}
                </span>
              )}
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1">Limit / Saldo Terakhir</label>
          <div className="relative">
            <input
              type="tel"
              value={limit}
              onChange={handleLimitChange}
              onKeyDown={handleNumericKeyDown}
              onBlur={() => setTouched((prev) => ({ ...prev, limit: true }))}
              inputMode="numeric"
              placeholder="Rp 0"
              className={`w-full pl-3.5 pr-11 py-2.5 sm:py-3 border rounded-xl text-xs sm:text-sm outline-none transition-all ${
                limitErr
                  ? 'bg-red-50/80 border-red-500 text-red-900 focus:ring-2 focus:ring-red-500/20'
                  : limit.length > 0 && !limitErr
                  ? 'bg-emerald-50/50 border-emerald-500 text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20'
                  : 'bg-[#ebf1f6] border-[#d0dbe5] text-slate-900 focus:border-[#0066AE] focus:bg-white focus:ring-2 focus:ring-[#0066AE]/15'
              }`}
            />
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
              <FieldStatusIndicator
                status={limitStatus}
                tooltip={isLimitValid ? 'Limit saldo valid' : limitErr || undefined}
              />
            </div>
          </div>
          {limitErr && (
            <span className="text-[10px] sm:text-xs text-red-600 font-semibold mt-1 block animate-fadeIn">
              ⚠ {limitErr}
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
            <span>Lanjutkan Blokir</span>
          </motion.button>
        </div>
      </form>

      <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-slate-500 pt-1">
        <span>🔒 Enkripsi Luhn • SSL 256-bit Terlindung</span>
      </div>
    </div>
  );
};
