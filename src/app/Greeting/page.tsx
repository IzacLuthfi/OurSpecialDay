'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { Caveat } from 'next/font/google';

// Menggunakan font tulisan tangan yang estetik
const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

export default function GreetingPage() {
  const router = useRouter();
  const [windowDimensions, setWindowDimensions] = useState({ width: 0, height: 0 });
  const [showConfetti, setShowConfetti] = useState(true);
  
  // Menggunakan useRef untuk menyimpan objek audio agar bisa dikontrol di seluruh fungsi
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });
    
    const handleResize = () => {
      setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    
    // Inisialisasi file HappyBirthday.mp3 (Harus ada di public/sounds/HappyBirthday.mp3)
    bgAudioRef.current = new Audio('/sounds/HappyBirthday.mp3');
    bgAudioRef.current.loop = true; // Musik otomatis mengulang dari awal jika habis
    bgAudioRef.current.volume = 0.4; // Mengatur volume musik latar agar tidak terlalu keras

    const playAudio = () => {
      bgAudioRef.current?.play().catch((err) => {
        console.log("Autoplay diblokir oleh browser, musik akan menyala setelah interaksi pertama:", err);
      });
    };

    // Jalankan musik saat komponen masuk
    playAudio();

    // Solusi browser autoplay: jika diblokir di awal, musik akan berputar pada ketukan pertama di layar
    window.addEventListener('click', playAudio, { once: true });
    window.addEventListener('touchstart', playAudio, { once: true });
    
    // Confetti akan berhenti memproduksi partikel baru setelah 8 detik agar tidak lag
    const timer = setTimeout(() => setShowConfetti(false), 8000);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('click', playAudio);
      window.removeEventListener('touchstart', playAudio);
      clearTimeout(timer);
      
      // Hentikan musik saat pindah halaman agar tidak tabrakan dengan halaman berikutnya
      if (bgAudioRef.current) {
        bgAudioRef.current.pause();
      }
    };
  }, []);

  // Fungsi saat tombol "Lihat Kejutan" diklik
  const handleNext = () => {
    // Matikan musik background secara langsung
    if (bgAudioRef.current) {
      bgAudioRef.current.pause();
    }
    
    // Langsung pindah halaman tanpa jeda
    router.push('/Invitation');
  };

  return (
    <main className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-between py-12 px-6 bg-gradient-to-b from-[#fff5f5] to-[#ffe3e3] text-slate-800">
      
      {/* Efek Confetti */}
      {windowDimensions.width > 0 && (
        <Confetti
          width={windowDimensions.width}
          height={windowDimensions.height}
          recycle={showConfetti}
          numberOfPieces={250}
          gravity={0.12}
          colors={['#ff8da1', '#ffb7b2', '#ffdac1', '#e2f0cb', '#b5ead7']}
        />
      )}

      {/* Ornamen dekoratif latar belakang */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0">
        <div className="absolute top-10 left-10 w-24 h-24 bg-pink-200 rounded-full filter blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-orange-100 rounded-full filter blur-xl animate-pulse delay-1000"></div>
      </div>

      {/* Bagian Atas: Sub-header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center mt-6"
      >
        <span className="text-xs md:text-sm font-bold tracking-[0.3em] text-pink-500 uppercase bg-pink-100/60 px-4 py-2 rounded-full border border-pink-200">
          Special Day Journey
        </span>
      </motion.div>

      {/* Bagian Tengah: Ilustrasi Kue & Teks Utama */}
      <div className="relative z-10 flex flex-col items-center my-auto gap-8 w-full max-w-lg">
        
        {/* Ilustrasi Kue Ulang Tahun */}
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
          className="relative"
        >
          <div className="w-44 h-44 md:w-52 md:h-52 bg-white rounded-full shadow-[0_10px_30px_rgba(244,143,177,0.25)] flex items-center justify-center border-4 border-pink-200 relative group">
            <div className="absolute inset-0 bg-pink-300 rounded-full filter blur-md opacity-20 scale-95 group-hover:scale-110 transition-transform duration-500"></div>
            <span className="text-7xl md:text-8xl relative z-10 select-none animate-bounce duration-1000">🎂</span>
          </div>
          
          {/* Sparkle Berputar */}
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }} 
            className="absolute -top-3 -right-3 text-yellow-400 drop-shadow-md"
          >
            <Sparkles size={36} fill="currentColor" />
          </motion.div>

          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} 
            className="absolute -bottom-2 -left-2 text-pink-400 drop-shadow-md"
          >
            <Heart size={28} fill="currentColor" />
          </motion.div>
        </motion.div>

        {/* Teks Ucapan Ulang Tahun */}
        <div className="text-center flex flex-col items-center gap-4 px-2">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-xl md:text-2xl font-bold tracking-wider text-pink-500 uppercase drop-shadow-sm"
          >
            Happy 21st Birthday
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className={`text-5xl md:text-6xl font-bold text-[#4a3f35] leading-tight filter drop-shadow-sm ${caveat.className}`}
          >
            Brilianty Sekar Taji <span className="text-pink-500 inline-block animate-pulse">❤️</span>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="text-sm md:text-base text-slate-500 max-w-sm mt-2"
          >
             Izinkan izac mengajak lian memasuki petualangan kecil yang penuh cerita dan kejutan.
          </motion.p>
        </div>
      </div>

      {/* Bagian Bawah: Tombol Navigasi Lanjut */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.2 }}
        className="relative z-10 w-full max-w-xs mb-4"
      >
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleNext}
          className="w-full py-4 px-8 bg-gradient-to-r from-pink-500 to-rose-400 text-white rounded-full text-lg font-semibold flex items-center justify-center gap-3 shadow-[0_10px_25px_rgba(244,63,94,0.3)] hover:from-pink-600 hover:to-rose-500 transition-all group"
        >
          Lihat Kejutan <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>

    </main>
  );
}