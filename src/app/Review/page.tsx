'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { Star, Send, ArrowRight, HeartHandshake } from 'lucide-react';
import { Caveat } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

// Inisialisasi Supabase Client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function ReviewPage() {
  const router = useRouter();
  
  // State untuk form
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [favoritePart, setFavoritePart] = useState('');
  const [message, setMessage] = useState('');
  
  // State untuk UI
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Kasih bintang dulu dong sayang! ");
      return;
    }
    if (!favoritePart) {
      alert("Pilih bagian favorit kamu hari ini ya! ");
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('reviews')
        .insert([{ 
          rating: rating, 
          favorite_part: favoritePart, 
          message: message 
        }]);

      if (error) throw error;

      setIsSuccess(true);
    } catch (error) {
      console.error('Gagal menyimpan review:', error);
      alert('Maaf ya, ada error sedikit. Coba klik kirim lagi!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#2a2a35] to-[#1a1a24] text-white relative overflow-hidden">
      
      {/* Background Ornaments */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className={`text-4xl md:text-5xl font-bold text-pink-200 mb-2 ${caveat.className}`}>
            Date Review
          </h1>
          <p className="text-slate-400 text-sm">
            Love You!!!
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.form
              key="review-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onSubmit={handleSubmit}
              className="bg-white/10 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-[32px] shadow-2xl flex flex-col gap-6"
            >
              {/* 1. Rating */}
              <div className="flex flex-col items-center gap-3">
                <label className="text-sm font-semibold text-pink-200 tracking-wider uppercase">Rating Hari Ini</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star
                        size={36}
                        className={`transition-colors duration-200 ${
                          star <= (hoveredStar || rating)
                            ? 'fill-yellow-400 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.6)]'
                            : 'fill-transparent text-slate-500'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Favorite Part (Dropdown) */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-pink-200 tracking-wider uppercase">Paling Suka Pas Apa?</label>
                <select
                  value={favoritePart}
                  onChange={(e) => setFavoritePart(e.target.value)}
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-pink-400 transition-colors cursor-pointer"
                  required
                >
                  <option value="" disabled className="text-slate-500">Pilih momen favoritmu...</option>
                  <option value="Tempat" className="text-slate-800">Tempatnya Asik</option>
                  <option value="Makanan" className="text-slate-800">Makanannya Enak (1988 Pocha!)</option>
                  <option value="Hadiah" className="text-slate-800">Hadiah Kejutan Ini</option>
                  <option value="Quality Time" className="text-slate-800">Quality Time Bareng Kamu</option>
                  <option value="Semua" className="text-slate-800">Semua </option>
                </select>
              </div>

              {/* 3. Message */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-pink-200 tracking-wider uppercase">Pesan Buat Izac</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ketik sesuatu yang manis di sini..."
                  className="w-full h-32 bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 resize-none focus:outline-none focus:border-pink-400 transition-colors"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 mt-2 bg-pink-600 text-white font-bold rounded-xl shadow-lg hover:bg-pink-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>Kirim Review <Send size={18} /></>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="success-msg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-[32px] shadow-2xl text-center flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-pink-500/20 text-pink-400 rounded-full flex items-center justify-center mb-6">
                <HeartHandshake size={40} />
              </div>
              <h3 className={`text-3xl text-pink-200 mb-3 ${caveat.className}`}>Makasih Sayang!</h3>
              <p className="text-slate-300 text-sm mb-8 leading-relaxed">
                Review kamu sudah Izac terima dengan sangat baik. Semoga hari ini beneran jadi memori yang nggak akan pernah kamu lupakan.
              </p>
              
              <button
                onClick={() => router.push('/Fingerprint')}
                className="flex items-center gap-2 px-8 py-4 bg-pink-600 text-white font-bold rounded-full hover:bg-pink-500 transition-colors"
              >
                Tutup Jurnal Hari Ini <ArrowRight size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}