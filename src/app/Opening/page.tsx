'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Star, Cloud } from 'lucide-react';
import { Caveat } from 'next/font/google';

// Menggunakan font tulisan tangan
const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

export default function OpeningPage() {
  const router = useRouter();

  return (
    <main className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-between pb-16 pt-24 px-6 bg-slate-900">
      
      {/* 1. Background Image & Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/bg-opening.jpg')" }}
      />
      {/* Overlay gelap sedikit blur agar teks mudah dibaca */}
      <div className="absolute inset-0 z-0 bg-black/40 backdrop-blur-[1px]" />

      {/* 2. Floating Decorative Elements (Doodle) */}
      <div className="absolute inset-0 z-10 pointer-events-none text-white/70">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute top-32 left-10">
          <Star size={24} strokeWidth={1.5} />
        </motion.div>
        <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-48 right-12">
          <Heart size={32} strokeWidth={1.5} className="rotate-12" />
        </motion.div>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute top-64 left-16">
          <Cloud size={40} strokeWidth={1} />
        </motion.div>
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3.5 }} className="absolute bottom-40 right-10">
          <Star size={20} strokeWidth={1.5} />
        </motion.div>
      </div>

      {/* 3. Text Content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className={`relative z-20 flex flex-col items-center text-center text-white ${caveat.className}`}
      >
        <div className="flex items-center gap-2 mb-4">
          <h1 className="text-6xl md:text-7xl font-bold tracking-wider drop-shadow-lg">
            Hi Sayang!
          </h1>
          <Heart fill="#ff8da1" color="#ff8da1" className="w-8 h-8 md:w-10 md:h-10 -mt-4 animate-pulse" />
        </div>
        
        <p className="text-3xl md:text-4xl leading-snug drop-shadow-md">
          Ada sesuatu <br /> untuk kamu...
        </p>
      </motion.div>

      {/* 4. Open Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="relative z-20 w-full max-w-xs"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push('/Greeting')}
          className="w-full py-4 px-8 bg-[#f5ebe0] text-[#4a3f35] rounded-full text-xl font-medium flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-shadow"
        >
          Open <ArrowRight className="w-6 h-6" />
        </motion.button>
      </motion.div>

    </main>
  );
}