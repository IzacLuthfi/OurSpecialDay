'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Quote, Sparkles, Play, Pause } from 'lucide-react';
import { Caveat, Inter } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });
const inter = Inter({ subsets: ['latin'] });

export default function LoveLetterPage() {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // State untuk menyimpan nilai random agar tidak terjadi Hydration Error
  const [randomValues, setRandomValues] = useState<{ x: number; delay: number; duration: number; size: number; endX: number }[]>([]);

  useEffect(() => {
    // Men-generate nilai random hanya saat di Client
    const values = [...Array(12)].map(() => ({
      x: Math.random() * 400,
      endX: Math.random() * 1000,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 20,
      size: 20 + Math.random() * 20,
    }));
    setRandomValues(values);

    // Inisialisasi file voice note
    audioRef.current = new Audio('/sounds/izac.mp3');

    // Event listener untuk mengubah state saat audio selesai diputar
    const handleEnded = () => setIsPlaying(false);
    audioRef.current.addEventListener('ended', handleEnded);

    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('ended', handleEnded);
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((err) => console.log('Audio error:', err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleNext = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    router.push('/BirthdayCake');
  };

  return (
    <main className="min-h-screen w-full bg-[#fdf8f5] flex flex-col items-center py-12 px-6 relative overflow-x-hidden">
      
      {/* Dekorasi Kelopak Bunga Berjatuhan (Background) - Menggunakan nilai dari state */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {randomValues.map((val, i) => (
          <motion.div
            key={i}
            initial={{ y: -100, opacity: 0, x: val.x }}
            animate={{ 
              y: 1000, 
              opacity: [0, 1, 1, 0],
              x: val.endX,
              rotate: 360 
            }}
            transition={{ 
              duration: val.duration, 
              repeat: Infinity, 
              delay: val.delay 
            }}
            className="absolute text-pink-200/40"
          >
            <Heart size={val.size} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Konten Surat */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-2xl bg-[#fffdfa] shadow-[0_10px_50px_rgba(0,0,0,0.05)] rounded-2xl p-8 md:p-16 border border-[#f1e6d9] overflow-hidden"
      >
        {/* Tekstur Kertas */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>

        {/* Header Surat & Tombol Play Simple */}
        <div className="flex justify-between items-start mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: 'spring' }}
          >
            <Quote size={48} className="text-pink-200 rotate-180" />
          </motion.div>
          <div className="text-right">
            <p className={`${inter.className} text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold`}>
              Special Delivery For
            </p>
            <p className={`${caveat.className} text-2xl text-pink-500 mb-3`}>My Dear Lian</p>
            
            {/* Tombol Play Simple di Atas */}
            <button 
              onClick={togglePlay}
              className={`${inter.className} flex items-center justify-end gap-1.5 text-[10px] font-bold uppercase tracking-widest text-pink-400 hover:text-pink-600 transition-colors w-full`}
            >
              {isPlaying ? <><Pause size={14} /> Pause Audio</> : <><Play size={14} /> Play Audio</>}
            </button>
          </div>
        </div>

        {/* Isi Surat Cinta */}
        <div className={`${caveat.className} text-2xl md:text-3xl text-slate-700 leading-relaxed space-y-8`}>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Sayangku Lian,
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            Selamat ulang tahun yang ke-21 ya cantik. Rasanya baru kemarin kita mulai cerita ini di tanggal <span className="text-pink-500 font-bold underline decoration-pink-200">7 Oktober 2024</span>, dan sekarang aku melihat kamu tumbuh jadi wanita yang semakin luar biasa.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            Terima kasih ya sudah kasih warna di hidup aku. Terima kasih sudah sabar sama aku, dan terima kasih sudah memilih aku buat jadi saksi perjalanan umur kamu. Kamu itu rumah buat aku, tempat paling nyaman buat pulang setelah seharian capek sama dunia.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
          >
            Di umur 21 ini, aku doa semoga semua mimpi-mimpi kamu yang sering kamu ceritain ke aku bisa terwujud satu per satu. Aku janji bakal selalu ada di barisan paling depan buat semangatin kamu, dengerin keluh kesah kamu, dan peluk kamu kalau kamu lagi capek.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
          >
            Terimakasih......
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
            className="pt-8 text-right"
          >
            <p className="text-lg text-slate-400 font-sans uppercase tracking-widest mb-2">Selamanya milikmu,</p>
            <p className="text-4xl text-slate-800">Izac Luthfi P.</p>
            <div className="flex justify-end gap-1 mt-2 text-pink-400">
              <Sparkles size={16} />
              <Heart size={16} fill="currentColor" />
              <Sparkles size={16} />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Button Lanjut (Proceed to Cake) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5 }}
        className="mt-12 mb-8 relative z-10"
      >
        <button
          onClick={handleNext}
          className="group flex flex-col items-center gap-3"
        >
          <div className="w-16 h-16 bg-pink-500 text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <ArrowRight size={24} />
          </div>
          <p className={`${inter.className} text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500`}>
            Lanjut 
          </p>
        </button>
      </motion.div>
    </main>
  );
}