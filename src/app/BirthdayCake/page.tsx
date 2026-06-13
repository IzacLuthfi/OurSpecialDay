'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { Wind, Heart, ArrowRight, Sparkles } from 'lucide-react';
import { Caveat } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

export default function BirthdayCakePage() {
  const router = useRouter();
  const [isBlown, setIsBlown] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({ width: 0, height: 0 });
  
  // Ref untuk mengontrol audio dan mencegah user menekan tombol berkali-kali
  const isBlowingRef = useRef(false);
  const tiupAudioRef = useRef<HTMLAudioElement | null>(null);
  const yeayAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });

    // CLEANUP: Memastikan semua suara mati saat pindah ke halaman lain
    return () => {
      if (tiupAudioRef.current) {
        tiupAudioRef.current.pause();
        tiupAudioRef.current.src = '';
      }
      if (yeayAudioRef.current) {
        yeayAudioRef.current.pause();
        yeayAudioRef.current.src = '';
      }
    };
  }, []);

  const handleBlow = () => {
    // Jika sedang proses meniup atau sudah ditiup, abaikan klik tambahan
    if (isBlowingRef.current || isBlown) return;
    isBlowingRef.current = true;

    // Inisialisasi audio dan simpan ke Ref
    tiupAudioRef.current = new Audio('/sounds/tiup.mp3');
    yeayAudioRef.current = new Audio('/sounds/yeay.mp3');

    // Mulai mainkan suara tiup
    tiupAudioRef.current.play().catch((err) => {
      console.log("Autoplay diblokir browser:", err);
      // Fallback: Jika audio diblokir, langsung matikan lilin dan bunyikan yeay
      setIsBlown(true);
      yeayAudioRef.current?.play().catch(() => {});
    });

    // Ketika suara tiup selesai, matikan lilin (trigger UI & Confetti) lalu bunyikan Yeay!
    tiupAudioRef.current.onended = () => {
      setIsBlown(true);
      yeayAudioRef.current?.play().catch((err) => console.log("Gagal memutar yeay:", err));
    };
  };

  return (
    <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 bg-[#fff0f3] overflow-hidden relative">
      
      {/* 1. Confetti Muncul Setelah Lilin Padam */}
      {isBlown && windowDimensions.width > 0 && (
        <Confetti
          width={windowDimensions.width}
          height={windowDimensions.height}
          numberOfPieces={400}
          recycle={false}
          colors={['#ff8da1', '#ffb7b2', '#ffdac1', '#fff', '#ff4d6d']}
        />
      )}

      {/* 2. Judul Instruksi */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8 relative z-10"
      >
        <h1 className={`text-4xl md:text-6xl font-bold text-pink-600 mb-2 ${caveat.className}`}>
          {isBlown ? "Yeay! Happy Birthday!" : "Tiup Lilinnya, Sayang..."}
        </h1>
        <p className="text-slate-500 text-sm md:text-base italic">
          {isBlown ? "Semoga semua harapanmu terkabul ❤️" : "Pejamkan mata lalu tekan tombol tiup!"}
        </p>
      </motion.div>

      {/* 3. Area Kue Ulang Tahun */}
      <div className="relative flex flex-col items-center justify-center mt-28 mb-10">
        
        {/* Lilin & Api */}
        <div className="absolute -top-24 flex flex-col items-center">
          <AnimatePresence>
            {!isBlown && (
              <motion.div
                key="flame"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: [1, 1.1, 1],
                  y: [0, -2, 0]
                }}
                exit={{ opacity: 0, scale: 0, transition: { duration: 0.2 } }}
                transition={{ 
                  scale: { repeat: Infinity, duration: 0.6 },
                  y: { repeat: Infinity, duration: 0.8 }
                }}
                className="w-6 h-10 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 rounded-full blur-[2px] shadow-[0_0_20px_#fbbf24]"
              />
            )}
          </AnimatePresence>
          
          {/* Batang Lilin */}
          <div className="w-3 h-16 bg-pink-200 border-x-2 border-pink-300 rounded-t-sm relative overflow-hidden">
             {/* Motif garis lilin */}
             <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,#fecdd3_5px,#fecdd3_10px)] opacity-50"></div>
          </div>
        </div>

        {/* Visual Kue (Layered Cake) */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="relative group"
        >
          {/* Top Layer */}
          <div className="w-48 h-24 bg-[#ffccd5] rounded-t-[40px] rounded-b-[20px] shadow-inner relative z-20 flex items-center justify-center overflow-hidden border-b-4 border-pink-300">
             <div className="absolute top-0 w-full h-4 bg-white/30 blur-sm"></div>
             {/* Topping Stroberi */}
             <div className="flex gap-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center shadow-md">
                    <div className="w-1 h-1 bg-white/40 rounded-full absolute top-1"></div>
                  </div>
                ))}
             </div>
          </div>
          {/* Bottom Layer */}
          <div className="w-64 h-32 bg-[#ffb3c1] rounded-t-[40px] rounded-b-[30px] -mt-8 shadow-xl relative z-10 border-b-8 border-pink-400 flex flex-col justify-end p-4">
             {/* Krim Leleh */}
             <div className="absolute -top-2 left-0 w-full flex justify-around">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-8 h-12 bg-white rounded-full -mt-4 shadow-sm"></div>
                ))}
             </div>
             {/* Dekorasi Plate */}
             <div className="w-80 h-4 bg-slate-200 absolute -bottom-6 -left-8 rounded-full shadow-lg"></div>
          </div>
        </motion.div>

        {/* 4. Tombol Tiup / Lanjut */}
        <div className="mt-20 relative z-30">
          <AnimatePresence mode="wait">
            {!isBlown ? (
              <motion.button
                key="blow-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBlow}
                className="flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-pink-500 to-rose-400 text-white font-bold rounded-full shadow-[0_10px_30px_rgba(244,63,94,0.3)] group"
              >
                <Wind className="w-6 h-6 group-hover:animate-bounce" />
                Tiup Lilinnya!
              </motion.button>
            ) : (
              <motion.button
                key="wish-btn"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => router.push('/MakeAWish')}
                className="flex items-center gap-3 px-10 py-5 bg-white text-pink-600 border-2 border-pink-200 font-bold rounded-full shadow-xl hover:bg-pink-50 transition-colors"
              >
                Buat Harapan <ArrowRight size={20} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Ornamen Floating */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute top-1/4 left-10 text-pink-300">
          <Heart size={32} fill="currentColor" />
        </motion.div>
        <motion.div animate={{ y: [0, -30, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute bottom-1/4 right-10 text-rose-300">
          <Sparkles size={40} />
        </motion.div>
      </div>

    </main>
  );
}