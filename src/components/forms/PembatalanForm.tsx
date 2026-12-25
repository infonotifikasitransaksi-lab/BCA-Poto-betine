import React, { useState } from 'react';
import { motion } from 'motion/react';

export interface PembatalanData {
  accountNo?: string;
  accountName?: string;
  amount?: string;
  date?: string;
  reason?: string;
  file: File | null;
  previewUrl: string | null;
}

interface PembatalanFormProps {
  onSubmit: (data: PembatalanData) => void;
}

export const PembatalanForm: React.FC<PembatalanFormProps> = ({ onSubmit }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setError(null);
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile && !previewUrl) {
      setError('Silakan unggah foto bukti/struk transaksi terlebih dahulu.');
      return;
    }
    setError(null);
    onSubmit({
      accountNo: 'Bukti Foto Struk / Resi',
      accountName: 'Nasabah BCA',
      amount: 'Berdasarkan Bukti Foto',
      date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      reason: 'Pembatalan Transaksi (Upload Foto Struk)',
      file: selectedFile,
      previewUrl,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-[420px] mx-auto text-left space-y-4 font-sans"
    >
      <div className="text-center mb-2">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/3840px-Bank_Central_Asia.svg.png"
          alt="Logo BCA"
          className="h-6 sm:h-7 mx-auto object-contain mb-1.5"
        />
        <h3 className="text-base sm:text-lg font-extrabold text-[#0066AE] tracking-tight">
          Pembatalan Transaksi BCA
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-snug mt-1 max-w-[340px] mx-auto">
          Unggah foto bukti struk / resi / tangkapan layar mutasi transaksi yang ingin dibatalkan.
        </p>
      </div>

      {/* Info notice box */}
      <div className="bg-[#ebf1f6] border border-[#d0dbe5] rounded-xl p-3 sm:p-3.5 text-xs text-slate-700 space-y-1.5 shadow-2xs">
        <div className="font-bold text-[#0066AE] flex items-center gap-1.5">
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
          <span>Petunjuk Pembatalan:</span>
        </div>
        <ul className="list-disc pl-5 space-y-0.5 text-slate-600 text-[11px] sm:text-xs">
          <li>Pastikan nominal dan tanggal transaksi terbaca jelas.</li>
          <li>Format file yang didukung: JPG, PNG, atau PDF mutasi.</li>
          <li>Proses verifikasi pembatalan diproses secara otomatis.</li>
        </ul>
      </div>

      {/* Upload Box */}
      <div>
        <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
          Unggah Foto Struk / Bukti Transaksi <span className="text-red-500">*</span>
        </label>
        <div
          className={`relative border-2 border-dashed rounded-2xl p-5 sm:p-6 text-center transition-all cursor-pointer overflow-hidden ${
            error
              ? 'border-red-500 bg-red-50'
              : 'border-[#0066AE]/40 bg-[#ebf1f6]/70 hover:bg-[#ebf1f6] hover:border-[#0066AE]'
          }`}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
          />

          {!previewUrl ? (
            <div className="flex flex-col items-center py-2 sm:py-3">
              <div className="w-14 h-14 rounded-full bg-blue-100 text-[#0066AE] flex items-center justify-center mb-3 shadow-xs">
                <svg
                  className="w-7 h-7 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
                </svg>
              </div>
              <div
                className={`font-extrabold text-sm sm:text-base mb-1 ${
                  error ? 'text-red-700' : 'text-[#0066AE]'
                }`}
              >
                Ketuk di sini untuk ambil / pilih foto
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Pilih foto struk, resi, atau tangkapan layar bukti transfer
              </div>
            </div>
          ) : (
            <div className="text-center py-2">
              <img
                src={previewUrl}
                alt="Pratinjau Bukti"
                className="max-h-44 mx-auto rounded-xl border border-[#d0dbe5] object-contain shadow-sm mb-2.5"
              />
              <div className="text-xs sm:text-sm text-emerald-700 font-bold flex items-center justify-center gap-1.5">
                <span>✓ Foto bukti transaksi siap dikirim</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Ketuk area di atas untuk mengganti foto
              </div>
            </div>
          )}
        </div>
      </div>

      {error && (
        <span className="text-xs text-red-600 font-semibold block text-center bg-red-50 border border-red-200 py-2 rounded-xl shadow-2xs">
          ⚠ {error}
        </span>
      )}

      <div className="pt-2">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.015, filter: 'brightness(1.04)' }}
          whileTap={{ scale: 0.975 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="w-full py-3 sm:py-3.5 bg-[#0066AE] hover:bg-[#005088] text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition-colors uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2"
        >
          <span>AJUKAN PEMBATALAN TRANSAKSI</span>
        </motion.button>
      </div>

      <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-slate-500 pt-1">
        <span>🔒 Layanan Resmi Verifikasi & Pembatalan Mutasi BCA</span>
      </div>
    </form>
  );
};

