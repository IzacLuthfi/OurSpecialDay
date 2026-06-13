'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, Variants } from 'framer-motion';
import { 
  CalendarDays, 
  MapPin, 
  Clock, 
  Gamepad2, 
  Film, 
  Utensils, 
  BookOpen,
  Info,
  Sparkles,
  Heart
} from 'lucide-react';
import { Caveat } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
};

export default function InvitationPage() {
  const router = useRouter();
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * 300) - 150; 
    const randomY = Math.floor(Math.random() * 200) - 100; 
    setNoPosition({ x: randomX, y: randomY });
  };

  const bgParticles = [...Array(15)].map((_, i) => ({
    id: i,
    type: i % 3 === 0 ? 'heart' : 'sparkle',
    size: i % 2 === 0 ? 12 : i % 3 === 0 ? 20 : 16,
    top: `${5 + Math.random() * 90}%`,
    left: `${5 + Math.random() * 90}%`,
    duration: 4 + Math.random() * 5,
    delay: Math.random() * 2,
  }));

  return (
    <main className="min-h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center py-8 px-4 bg-[#fdf8f4] text-slate-800 relative selection:bg-pink-200">
      
      {/* 1. Latar Belakang */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-pink-200/40 rounded-full blur-[140px]"></div>
        <div className="absolute top-1/2 -right-40 w-[600px] h-[600px] bg-rose-200/40 rounded-full blur-[120px]"></div>
        
        {bgParticles.map((particle) => (
          <motion.div
            key={particle.id}
            animate={{ y: [0, -40, 0], opacity: [0.1, 0.5, 0.1], scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: particle.duration, delay: particle.delay }}
            className="absolute text-pink-300/40"
            style={{ top: particle.top, left: particle.left }}
          >
            {particle.type === 'heart' ? <Heart size={particle.size} fill="currentColor" /> : <Sparkles size={particle.size} />}
          </motion.div>
        ))}
      </div>

      {/* 2. Kartu Undangan Utama (LEBIH LEBAR: max-w-2xl) */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-2xl bg-white/75 backdrop-blur-2xl border border-white/60 shadow-[0_20px_70px_-15px_rgba(236,72,153,0.15)] rounded-[40px] p-6 md:p-10 flex flex-col gap-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center relative">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-pink-50 text-pink-500 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-4 border border-pink-100 shadow-sm">
            <Heart size={12} fill="currentColor" className="animate-pulse" /> Birthday Date Invitation
          </div>
          <h1 className={`text-5xl md:text-7xl font-bold text-[#4a3f35] mb-2 ${caveat.className}`}>
            Our Special Date
          </h1>
          <p className="text-sm md:text-base text-slate-500 italic">
            "Will you go on a special birthday date with me?"
          </p>
        </motion.div>

        {/* Info Utama (Grid Horizontal) */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center sm:flex-col gap-4 sm:gap-2 p-4 bg-white/50 rounded-3xl border border-pink-100/50 shadow-sm transition-all hover:bg-white">
            <div className="bg-pink-100 p-3 rounded-full text-pink-500"><CalendarHeart size={20} /></div>
            <div className="text-left sm:text-center">
              <p className="text-[10px] font-bold text-pink-400 uppercase tracking-widest">Tanggal</p>
              <p className="text-sm font-bold text-slate-700 leading-tight">Kamis, 18 Juni 2026</p>
            </div>
          </div>
          <div className="flex items-center sm:flex-col gap-4 sm:gap-2 p-4 bg-white/50 rounded-3xl border border-pink-100/50 shadow-sm transition-all hover:bg-white">
            <div className="bg-pink-100 p-3 rounded-full text-pink-500"><Clock size={20} /></div>
            <div className="text-left sm:text-center">
              <p className="text-[10px] font-bold text-pink-400 uppercase tracking-widest">Waktu</p>
              <p className="text-sm font-bold text-slate-700 leading-tight">13.00 - Selesai</p>
            </div>
          </div>
          <div className="flex items-center sm:flex-col gap-4 sm:gap-2 p-4 bg-white/50 rounded-3xl border border-pink-100/50 shadow-sm transition-all hover:bg-white">
            <div className="bg-pink-100 p-3 rounded-full text-pink-500"><MapPin size={20} /></div>
            <div className="text-left sm:text-center">
              <p className="text-[10px] font-bold text-pink-400 uppercase tracking-widest">Lokasi</p>
              <p className="text-sm font-bold text-slate-700 leading-tight">Semarang City</p>
            </div>
          </div>
        </motion.div>

        {/* Itinerary (DUA KOLOM DI DESKTOP) */}
        <motion.div variants={itemVariants} className="bg-slate-50/40 p-6 md:p-8 rounded-[32px] border border-slate-100 shadow-inner">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mb-8 text-center flex items-center justify-center gap-3">
            <Sparkles size={16} className="text-pink-300" /> The Journey Plan <Sparkles size={16} className="text-pink-300" />
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {/* Gramedia */}
            <div className="flex gap-4 group">
              <div className="bg-white border-2 border-pink-200 text-pink-500 w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-pink-500 group-hover:text-white transition-all shrink-0">
                <BookOpen size={20} />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-sm font-bold text-slate-800">Gramedia Adventure</h3>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">13.00 | Cari buku-buku lucu bareng di Gramedia.</p>
              </div>
            </div>

            {/* Main PS */}
            <div className="flex gap-4 group">
              <div className="bg-white border-2 border-pink-200 text-pink-500 w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-pink-500 group-hover:text-white transition-all shrink-0">
                <Gamepad2 size={20} />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-sm font-bold text-slate-800">Play & Fun Time</h3>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">15.00 | Main PS! Let's see who wins today 🎮</p>
              </div>
            </div>

            {/* Dinner */}
            <div className="flex gap-4 group">
              <div className="bg-white border-2 border-pink-200 text-pink-500 w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-pink-500 group-hover:text-white transition-all shrink-0">
                <Utensils size={20} />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-sm font-bold text-slate-800">Romantic Dinner</h3>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">18.00 | Makan malam enak di 1988 Pocha Semarang.</p>
              </div>
            </div>

            {/* Movie */}
            <div className="flex gap-4 group">
              <div className="bg-white border-2 border-pink-200 text-pink-500 w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-pink-500 group-hover:text-white transition-all shrink-0">
                <Film size={20} />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-sm font-bold text-slate-800">Movie Night</h3>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">19.30 | Nonton bioskop bareng untuk menutup hari.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer Buttons (Samping-sampingan di Desktop) */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 items-center justify-center min-h-[100px] relative">
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ boxShadow: ["0px 0px 0px rgba(236,72,153,0)", "0px 0px 30px rgba(236,72,153,0.4)", "0px 0px 0px rgba(236,72,153,0)"] }}
            transition={{ repeat: Infinity, duration: 2 }}
            onClick={() => router.push('/Ticket')}
            className="w-full sm:w-auto px-12 py-4 bg-gradient-to-r from-pink-500 to-rose-400 text-white font-bold rounded-full shadow-xl hover:from-pink-600 hover:to-rose-500 z-20 flex items-center justify-center gap-3 group"
          >
            Mau Banget <Heart size={20} fill="currentColor" className="group-hover:animate-ping" />
          </motion.button>

          <motion.button
            animate={{ x: noPosition.x, y: noPosition.y }}
            transition={{ type: "spring", stiffness: 450, damping: 25 }}
            onMouseEnter={moveNoButton} 
            onTouchStart={moveNoButton} 
            className="w-full sm:w-auto px-8 py-4 bg-slate-100 text-slate-400 font-semibold rounded-full hover:bg-slate-200 border border-slate-200 absolute sm:static z-10 transition-colors"
          >
            Engga Mau
          </motion.button>
          
        </motion.div>

        {/* Small Note */}
        <motion.div variants={itemVariants} className="text-center">
          <p className="text-[10px] text-slate-400 italic">
            *Estimasi ya sayang, bisa berubah sesuai kondisi di lapangan 😌✋🏻
          </p>
        </motion.div>
      </motion.div>
    </main>
  );
}

// Tambahan Lucide Icon untuk Kalender Hati
function CalendarHeart({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.5"/>
      <path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>
      <path d="M18 16.5c0-1.5-2.5-1.5-2.5 0s2.5 3.5 2.5 3.5 2.5-2 2.5-3.5-2.5-1.5-2.5 0"/>
    </svg>
  );
}