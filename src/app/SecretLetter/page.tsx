'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Heart, KeyRound, ArrowRight, Sparkles } from 'lucide-react';
import { Caveat, Inter } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });
const inter = Inter({ subsets: ['latin'] });

export default function SecretLetterPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Ambil password dari .env, default jika belum di-set (gunakan password Lian)
  const CORRECT_PASSWORD = process.env.NEXT_PUBLIC_LETTER_PASSWORD || 'Lian'; 

  const handleOpenLetter = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password === CORRECT_PASSWORD) {
      // Mainkan suara benar
      const correctSound = new Audio('/sounds/benar.mp3');
      correctSound.play().catch((err) => console.log('Audio error:', err));

      // Hanya ubah state menjadi true, jangan pindah halaman otomatis
      setIsUnlocked(true); 
    } else {
      // Mainkan suara salah
      const wrongSound = new Audio('/sounds/salah.mp3');
      wrongSound.play().catch((err) => console.log('Audio error:', err));

      setPassword(''); // Kosongkan form jika salah
      setError('Aduh, kata sandinya masih kurang pas sayang... Coba ingat-ingat lagi ya! 🥺');
    }
  };

  return (
    // Latar Belakang: Meja kerja misterius dengan polaroid dan lampu gantung
    <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 bg-slate-950 relative overflow-hidden">
      
      {/* Background Image: Harus sudah ada di folder public/images/background-meja.jpg */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/background-meja.jpg')`,
          filter: 'brightness(0.3)' // Buat gambar sedikit gelap agar teks terbaca
        }}
      />
      
      {/* Glow effect di belakang wadah surat */}
      <div className="absolute inset-0 z-1 pointer-events-none opacity-20">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-[120px]"></div>
      </div>

      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.8 } }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="relative z-10 w-full max-w-lg bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[40px] shadow-2xl flex flex-col items-center text-white"
          >
            {/* Header: Surat Rahasia */}
            <div className="text-center mb-8">
              <h1 className={`${caveat.className} text-6xl font-bold text-pink-200 drop-shadow-md mb-3`}>
                Surat Rahasia
              </h1>
              <p className="text-sm md:text-base text-slate-200/90 leading-relaxed max-w-[280px] mx-auto">
                Ini surat khusus, hanya bisa dibuka nanti saat kita bertemu.
              </p>
            </div>

            {/* Visual: Surat Berantai dengan Kunci Hati */}
            <motion.div
              initial={{ rotate: -2 }}
              animate={{ rotate: 2 }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="relative mb-10 w-full max-w-sm"
            >
              {/* Gambar Amplop: Harus sudah ada di folder public/images/surat-gembok.png */}
              <img 
                src="/images/surat-gembok.png" 
                alt="Wadah Surat Berantai" 
                className="w-full h-auto drop-shadow-[0_15px_30px_rgba(236,72,153,0.3)] rounded-xl"
              />
              {/* Ikon Kunci Melayang Kecil */}
              <motion.div
                 animate={{ rotate: [0, 10, -10, 0] }}
                 transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
                 className="absolute -right-6 bottom-4 text-yellow-300"
              >
                <KeyRound size={32} strokeWidth={1.5} />
              </motion.div>
            </motion.div>

            {/* Form Input Password */}
            <form onSubmit={handleOpenLetter} className="w-full max-w-xs flex flex-col items-center gap-6">
              <div className="flex flex-col gap-2.5 items-center w-full">
                 <label className="text-xs font-semibold text-pink-100 tracking-wider uppercase flex items-center gap-2">
                    <Lock size={12} /> Masukkan kata sandi
                 </label>
                 <motion.input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder=".............."
                    required
                    className={`w-full h-16 bg-white/10 border border-white/20 rounded-2xl px-6 text-2xl md:text-3xl font-black text-white text-center placeholder:text-slate-500 placeholder:text-lg placeholder:font-normal focus:outline-none focus:ring-4 focus:ring-pink-300 transition-all ${inter.className}`}
                    animate={error ? { x: [0, 10, -10, 10, -10, 0] } : {}}
                    transition={{ duration: 0.5 }}
                 />
              </div>

              {/* Tombol Buka Surat */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-400 text-white font-bold rounded-2xl shadow-[0_10px_25px_rgba(244,63,94,0.3)] flex items-center justify-center gap-2 hover:from-pink-600 hover:to-rose-500 transition-all"
              >
                <Heart size={20} fill="currentColor" /> Buka Surat
              </motion.button>
            </form>

            {/* ERROR MESSAGE & CLUE */}
            <AnimatePresence>
              {(error || CORRECT_PASSWORD) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-8 text-center"
                >
                  {error ? (
                    <p className="text-sm text-red-300 bg-red-950/50 p-4 rounded-xl border border-red-500/50">
                      {error}
                    </p>
                  ) : (
                    <p className={`${caveat.className} text-xl md:text-2xl text-slate-300 leading-snug px-6`}>
                      Petunjuk: Kata-kata yang sering Izac ungkapkan ke Lian ❤️
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        ) : (
          // ====== BAGIAN SUKSES (Saat Kunci Hati Berhasil Dibuka) ======
          <motion.div
            key="unlocked"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 text-center flex flex-col items-center bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-[40px] shadow-2xl w-full max-w-lg"
          >
            {/* Ikon Gembok Terbuka */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1.2, 1], y: [50, 0] }}
              transition={{ delay: 0.2, type: "spring", stiffness: 120, damping: 20 }}
              className="w-28 h-28 bg-white rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(244,114,182,0.4)] border-4 border-pink-100"
            >
              <Unlock size={50} className="text-pink-500 ml-2" strokeWidth={2} />
            </motion.div>
            
            <h2 className={`${caveat.className} text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-md`}>
              Terbuka!
            </h2>
            <p className="text-sm md:text-base text-slate-200 mb-10 max-w-[280px] leading-relaxed mx-auto">
              Surat rahasia Izac sudah siap. Lanjut ke tantangan memori terakhir?
            </p>
            
            {/* Tombol Lanjut (Bisa diklik) */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/Puzzle')}
              className="w-full py-4 px-8 bg-gradient-to-r from-pink-500 to-rose-400 text-white font-bold rounded-2xl shadow-[0_10px_25px_rgba(244,63,94,0.3)] flex items-center justify-center gap-3 hover:from-pink-600 hover:to-rose-500 transition-all"
            >
               <Sparkles size={18} /> Lanjut ke Puzzle <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}