'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { Send, Star, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Caveat } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

// Inisialisasi Supabase Client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function MakeAWishPage() {
  const router = useRouter();
  const [wish, setWish] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wish.trim()) return;

    setIsSubmitting(true);

    try {
      // Mengirim data ke tabel 'wishes' di Supabase
      const { error } = await supabase
        .from('wishes')
        .insert([{ wish_text: wish }]);

      if (error) throw error;

      // Jika berhasil, mainkan suara wish.mp3
      const wishAudio = new Audio('/sounds/wish.mp3');
      wishAudio.play().catch((err) => console.log('Audio diblokir oleh browser:', err));

      setIsSuccess(true);
    } catch (error) {
      console.error('Gagal menyimpan harapan:', error);
      alert('Aduh, ada sedikit kendala saat menyimpan harapan. Coba lagi ya sayang!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 bg-[#0f172a] overflow-hidden relative">
      
      {/* Latar Belakang Taburan Bintang */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 2 + Math.random() * 3,
              delay: Math.random() * 2
            }}
            className="absolute rounded-full bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              boxShadow: '0 0 10px rgba(255,255,255,0.8)'
            }}
          />
        ))}
        {/* Glow Bawah */}
        <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[80%] h-[50%] bg-pink-600/20 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 bg-pink-500/10 rounded-full text-pink-400 mb-4 border border-pink-500/20"
          >
            <Star size={24} className="fill-current" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`text-4xl md:text-5xl font-bold text-white mb-2 ${caveat.className}`}
          >
            Make a Wish
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-slate-400 text-sm"
          >
            Tulis harapan terbesarmu di usia 21 tahun ini! 
          </motion.p>
        </div>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.form
              key="wish-form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onSubmit={handleSubmit}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-[32px] shadow-2xl relative"
            >
              <textarea
                value={wish}
                onChange={(e) => setWish(e.target.value)}
                placeholder="........."
                required
                className="w-full h-40 bg-transparent text-white placeholder:text-white/40 text-lg md:text-xl resize-none focus:outline-none focus:ring-0 leading-relaxed font-medium"
              ></textarea>
              
              <div className="flex justify-end mt-4 border-t border-white/10 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting || !wish.trim()}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      Kirim Harapan <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success-msg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[32px] shadow-2xl text-center flex flex-col items-center"
            >
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-6"
              >
                <CheckCircle2 size={40} />
              </motion.div>
              
              <h3 className={`text-3xl text-white mb-2 ${caveat.className}`}>Harapan Tersimpan!</h3>
              <p className="text-slate-300 text-sm mb-8 leading-relaxed">
                Harapanmu sudah diterbangkan ke angkasa dan tersimpan dengan aman. Aamiin paling kencang dari aku buat semua doa kamu! 
              </p>

              <button
                onClick={() => router.push('/Gallery')}
                className="flex items-center gap-2 px-8 py-4 bg-white text-slate-800 font-bold rounded-full hover:bg-pink-50 transition-colors"
              >
                Lanjut <ArrowRight size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}