'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, RefreshCw, Star, Sparkles } from 'lucide-react';
import { Caveat } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

export default function EndingPage() {
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Inisialisasi musik penutup
    const audio = new Audio('/sounds/end.mp3');
    audio.loop = true; // Biar musiknya terus mengalun selama dia di halaman ini
    audioRef.current = audio;

    // Putar otomatis
    audio.play().catch((err) => console.log('Autoplay ditunda browser:', err));

    // Cleanup saat keluar dari halaman
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const handleRestart = () => {
    // Matikan musik sebelum kembali ke awal
    if (audioRef.current) {
      audioRef.current.pause();
    }
    router.push('/Opening');
  };

  return (
    <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 bg-[#0f172a] text-white overflow-hidden relative">
      
      {/* Background: Partikel Bintang yang Bergerak Sangat Lambat */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -1000],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 20 + Math.random() * 20, 
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "linear"
            }}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              left: Math.random() * 100 + '%',
              bottom: '-5%'
            }}
          />
        ))}
      </div>

      {/* Konten Utama */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg">
        
        {/* Ikon Penutup */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }}
          className="mb-10"
        >
          <div className="relative">
            <Heart size={80} fill="#ec4899" className="text-pink-500 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)]" />
            <motion.div
              animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-4 text-yellow-400"
            >
              <Sparkles size={32} />
            </motion.div>
          </div>
        </motion.div>

        {/* Pesan Akhir */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1 }}
        >
          <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${caveat.className}`}>
            See You Again, Cantik! 
          </h1>
          
          <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed px-4">
            <p>
              Terima kasih sudah mengikuti perjalanan kecil ini dari awal sampai akhir. Aku harap kejutan sederhana ini bisa buat kamu senyum hari ini.
            </p>
            <p>
              I LOVE YOU, LIAN. Terima kasih sudah jadi bagian terindah dalam hidupku. Sampai jumpa di petualangan kita selanjutnya!
            </p>
            <p className={`text-2xl md:text-3xl text-pink-400 mt-8 ${caveat.className}`}>
              I Love You More Than Words Can Say, Lian.
            </p>
          </div>
        </motion.div>

        {/* Branding & Tombol Reset */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="mt-16 flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-2 text-slate-500 text-xs tracking-[0.3em] uppercase">
            <span>OurSpecialDay</span>
            <Star size={10} fill="currentColor" />
            <span>2026</span>
          </div>

          <button
            onClick={handleRestart}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs bg-white/5 px-4 py-2 rounded-full border border-white/10"
          >
            <RefreshCw size={14} /> Ulangi Perjalanan
          </button>
        </motion.div>

      </div>

      {/* Decorative Blur Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-pink-900/10 blur-[120px] pointer-events-none rounded-full"></div>

    </main>
  );
}