'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
// PERBAIKAN ERROR: Menambahkan AnimatePresence di baris import ini
import { motion, AnimatePresence } from 'framer-motion';
import { Fingerprint } from 'lucide-react';
import { Caveat, Inter } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });
const inter = Inter({ subsets: ['latin'] });

export default function FingerprintPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Timer referensi untuk mendeteksi seberapa lama ditahan
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Ukuran untuk lingkaran progress (SVG)
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const startHolding = () => {
    if (isSuccess) return;
    setIsHolding(true);
    
    // Setiap 30 milidetik, progress nambah 1% (Butuh sekitar 3 detik untuk penuh)
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(intervalRef.current!);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
  };

  const stopHolding = () => {
    if (isSuccess) return;
    setIsHolding(false);
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    // Jika dilepas sebelum 100%, reset perlahan ke 0
    setProgress(0); 
  };

  // Efek ketika progress mencapai 100%
  useEffect(() => {
    if (progress >= 100 && !isSuccess) {
      setIsSuccess(true);
      setIsHolding(false);
      
      // Kasih getaran di HP kalau mendukung (haptic feedback)
      if (typeof window !== 'undefined' && navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
      }

      // Mainkan suara keberhasilan
      const successSound = new Audio('/sounds/benar.mp3');
      successSound.play().catch(() => {});

      // PERBAIKAN ALUR: Pindah ke halaman Review
      setTimeout(() => {
        router.push('/Review');
      }, 1000);
    }
  }, [progress, isSuccess, router]);

  // Membersihkan interval jika komponen dihancurkan (unmount)
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <main className="min-h-dvh w-full flex flex-col items-center justify-center p-6 bg-slate-950 text-white relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-40">
        <motion.div 
          animate={{ scale: isHolding ? 1.2 : 1, opacity: isHolding ? 0.8 : 0.3 }}
          transition={{ duration: 0.5 }}
          className="w-96 h-96 bg-pink-600 rounded-full blur-[120px]"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md flex flex-col items-center text-center"
      >
        <h1 className={`${caveat.className} text-5xl md:text-6xl text-pink-400 mb-6 drop-shadow-md`}>
          Janji Kelingking
        </h1>
        
        {/* PERBAIKAN WARNING: Mengubah max-w-[280px] menjadi max-w-70 */}
        <p className={`${inter.className} text-sm md:text-base text-slate-300 leading-relaxed mb-12 max-w-70`}>
          Sebelum halaman ini ditutup, ayo janji satu hal: <br/><br/>
          <span className="text-white font-semibold">"Apapun yang terjadi pada hubungan kita kedepanya, kita harus diskusi bareng untuk memutuskan suatu hal, jangan pernah mengambil keputusan sendiri"</span><br/><br/>
          Deal?
        </p>

        {/* Tombol Interaktif Sidik Jari */}
        <div className="relative flex items-center justify-center mb-8">
          
          {/* Lingkaran Progress (SVG) */}
          <svg width="160" height="160" className="absolute transform -rotate-90 pointer-events-none">
            {/* Lingkaran Background */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="6"
              fill="transparent"
            />
            {/* Lingkaran Progress (Warna Pink) */}
            <motion.circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#ec4899"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-75"
            />
          </svg>

          {/* Ikon Sidik Jari (Yang Ditekan) */}
          <motion.button
            onPointerDown={startHolding}
            onPointerUp={stopHolding}
            onPointerLeave={stopHolding}
            // Mencegah menu klik kanan/copy di HP saat menahan layar lama
            onContextMenu={(e) => e.preventDefault()} 
            animate={{ 
              scale: isHolding ? 0.9 : 1,
            }}
            className={`w-28 h-28 rounded-full flex items-center justify-center relative z-10 transition-colors duration-300 touch-none ${isSuccess ? 'bg-pink-500 text-white shadow-[0_0_50px_rgba(236,72,153,0.8)]' : isHolding ? 'bg-pink-500/20 text-pink-400' : 'bg-white/5 text-slate-400 border border-white/10'}`}
          >
            <Fingerprint size={56} strokeWidth={1.5} />
            
            {/* Efek Ping menyebar kalau berhasil */}
            {isSuccess && (
              <span className="absolute inset-0 rounded-full border-4 border-pink-400 animate-ping opacity-50"></span>
            )}
          </motion.button>
        </div>

        {/* Teks Instruksi Bawah */}
        <div className="h-8 mt-2">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.p
                key="holding"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`${inter.className} text-xs font-bold uppercase tracking-widest ${isHolding ? 'text-pink-400' : 'text-slate-500 animate-pulse'}`}
              >
                {isHolding ? 'Tahan terus sayang...' : 'Tekan & Tahan Sidik Jari'}
              </motion.p>
            ) : (
              <motion.p
                key="success"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`${caveat.className} text-3xl text-pink-400 font-bold`}
              >
                Deal! ❤️
              </motion.p>
            )}
          </AnimatePresence>
        </div>

      </motion.div>
    </main>
  );
}