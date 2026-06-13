'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Quote, Sparkles } from 'lucide-react';
import { Caveat, Inter } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });
const inter = Inter({ subsets: ['latin'] });

export default function LoveLetterPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen w-full bg-[#fdf8f5] flex flex-col items-center py-12 px-6 relative overflow-x-hidden">
      
      {/* Dekorasi Kelopak Bunga Berjatuhan (Background) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -100, opacity: 0, x: Math.random() * 400 }}
            animate={{ 
              y: 1000, 
              opacity: [0, 1, 1, 0],
              x: Math.random() * 1000,
              rotate: 360 
            }}
            transition={{ 
              duration: 10 + Math.random() * 20, 
              repeat: Infinity, 
              delay: Math.random() * 10 
            }}
            className="absolute text-pink-200/40"
          >
            <Heart size={20 + Math.random() * 20} fill="currentColor" />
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

        {/* Header Surat */}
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
            <p className={`${caveat.className} text-2xl text-pink-500`}>My Dear Lian</p>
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
        className="mt-12 mb-8"
      >
        <button
          onClick={() => router.push('/BirthdayCake')}
          className="group flex flex-col items-center gap-3"
        >
          <div className="w-16 h-16 bg-pink-500 text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <ArrowRight size={24} />
          </div>
          <p className={`${inter.className} text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500`}>
            Lanjut Tiup Lilin 
          </p>
        </button>
      </motion.div>
    </main>
  );
}