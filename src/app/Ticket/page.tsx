'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { QrCode, Download, ArrowRight, Sparkles, MapPin, Clock, CalendarHeart } from 'lucide-react';
import { Caveat } from 'next/font/google';
import { toPng } from 'html-to-image';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

export default function TicketPage() {
  const router = useRouter();
  const ticketRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  // Fungsi baru untuk mengunduh tiket menggunakan html-to-image
  const handleDownloadTicket = async () => {
    if (!ticketRef.current) return;
    
    setIsDownloading(true);
    try {
      // Mengubah elemen HTML menjadi gambar PNG
      const dataUrl = await toPng(ticketRef.current, {
        pixelRatio: 3, // Kualitas gambar lebih tinggi (HD)
        backgroundColor: '#ffffff', // Background putih
        cacheBust: true, // Mencegah bug cache pada gambar
      });
      
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'Ticket_Project_Sekar_21.png';
      link.click();
    } catch (error) {
      console.error('Gagal mengunduh tiket:', error);
      alert('Aduh, gagal mengunduh tiket. Coba klik sekali lagi ya!');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 md:p-8 bg-slate-900 overflow-hidden relative">
      
      {/* Background Ornaments */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-pink-500 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-rose-400 rounded-full mix-blend-screen filter blur-[100px] animate-pulse delay-1000"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        className="relative z-10 w-full max-w-4xl"
      >
        <div className="text-center mb-8">
          <h1 className={`text-4xl md:text-5xl font-bold text-white mb-2 ${caveat.className}`}>
            Your Official Ticket
          </h1>
          <p className="text-slate-400 text-sm">
            Simpan tiket ini untuk malam spesial kita!
          </p>
        </div>

        {/* CONTAINER TIKET (Bagian ini yang akan di-download) */}
        <div 
          ref={ticketRef}
          className="flex flex-col md:flex-row w-full bg-white rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(236,72,153,0.15)] relative"
        >
          {/* Bagian Kiri: Detail Tiket */}
          <div className="flex-1 p-6 md:p-8 relative bg-gradient-to-br from-pink-50/50 to-white">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="bg-pink-100 text-pink-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  VIP Access
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-slate-800 mt-3 uppercase tracking-tight">
                  Project Sekar 21
                </h2>
                <p className="text-pink-500 font-medium text-sm mt-1">Birthday Date Experience</p>
              </div>
              <Sparkles className="text-yellow-400 w-8 h-8 opacity-70" />
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2 md:gap-6 mt-8">
              <div>
                <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Guest of Honor</p>
                <p className="text-base md:text-lg font-bold text-slate-800">Brilianty Sekar Taji</p>
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Date</p>
                <p className="text-base md:text-lg font-bold text-slate-800 flex items-center gap-2">
                  <CalendarHeart size={16} className="text-pink-500" /> 18 Juni 2026
                </p>
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Time</p>
                <p className="text-base md:text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Clock size={16} className="text-pink-500" /> 13:00 WIB
                </p>
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Location</p>
                <p className="text-base md:text-lg font-bold text-slate-800 flex items-center gap-2">
                  <MapPin size={16} className="text-pink-500" /> Semarang
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-end">
              <div>
                <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Issued By</p>
                <p className={`text-2xl text-slate-800 ${caveat.className}`}>Izac Luthfi Pranowo</p>
              </div>
              {/* Fake Barcode */}
              <div className="flex gap-1 opacity-20">
                <div className="w-1 h-8 bg-slate-800"></div>
                <div className="w-2 h-8 bg-slate-800"></div>
                <div className="w-1 h-8 bg-slate-800"></div>
                <div className="w-3 h-8 bg-slate-800"></div>
                <div className="w-1 h-8 bg-slate-800"></div>
                <div className="w-2 h-8 bg-slate-800"></div>
                <div className="w-1 h-8 bg-slate-800"></div>
                <div className="w-1 h-8 bg-slate-800"></div>
              </div>
            </div>
          </div>

          {/* Garis Pemisah (Perforation) */}
          <div className="relative w-full md:w-0 h-0 md:h-auto border-t-2 md:border-t-0 md:border-l-2 border-dashed border-pink-200">
            <div className="hidden md:block absolute -top-3 -left-[13px] w-6 h-6 bg-slate-900 rounded-full"></div>
            <div className="hidden md:block absolute -bottom-3 -left-[13px] w-6 h-6 bg-slate-900 rounded-full"></div>
            <div className="block md:hidden absolute -left-3 -top-[13px] w-6 h-6 bg-slate-900 rounded-full"></div>
            <div className="block md:hidden absolute -right-3 -top-[13px] w-6 h-6 bg-slate-900 rounded-full"></div>
          </div>

          {/* Bagian Kanan: QR Code untuk Download */}
          <div className="bg-pink-500 p-6 md:p-8 flex flex-col items-center justify-center min-w-[200px] md:min-w-[250px] relative">
            <p className="text-pink-100 text-xs font-bold uppercase tracking-widest mb-4">Ticket No. #BS-210618</p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadTicket}
              disabled={isDownloading}
              className="bg-white p-4 rounded-2xl shadow-lg relative group cursor-pointer border-4 border-transparent hover:border-pink-300 transition-all"
              title="Klik untuk mengunduh tiket"
            >
              <QrCode size={80} className="text-pink-500" />
              
              {/* Overlay Download Icon on Hover */}
              <div className="absolute inset-0 bg-white/90 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                {isDownloading ? (
                  <span className="w-6 h-6 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <Download size={32} className="text-pink-500" />
                )}
              </div>
            </motion.button>
            
            <p className="text-white text-xs font-medium mt-4 bg-pink-600/50 px-4 py-2 rounded-full shadow-inner text-center">
              Tap QR to Download
            </p>
          </div>
        </div>

        {/* Tombol Lanjut ke Secret Letter */}
        <div className="mt-10 flex justify-center">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={() => router.push('/SecretLetter')}
            className="flex items-center gap-2 text-pink-400 hover:text-pink-300 font-medium transition-colors"
          >
            Lanjut<ArrowRight size={18} />
          </motion.button>
        </div>

      </motion.div>
    </main>
  );
}