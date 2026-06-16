'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight, Heart } from 'lucide-react';
import { Caveat } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

// Daftar foto dan caption (Sesuaikan nama file dan caption-nya dengan milikmu)
const photos = [
  {
    id: 1,
    src: '/gallery/photo1.jpg',
    caption: 'Tawa kita yang bikin aku selalu jatuh cinta setiap harinya.'
  },
  {
    id: 2,
    src: '/gallery/photo2.jpg',
    caption: 'Jalan-jalan santai, asalkan sama kamu semuanya terasa luar biasa.'
  },
  {
    id: 3,
    src: '/gallery/photo3.jpg',
    caption: 'Momen keseruan kita. You are my favorite person, Lian!'
  },
  {
    id: 4,
    src: '/gallery/photo4.jpg',
    caption: 'Semoga makin banyak memori indah yang kita buat bareng ya, sayang.'
  },
  {
    id: 5,
    src: '/gallery/photo5.jpg',
    caption: 'Cuma butuh menatap matamu buat bikin semua capekku setelah seharian langsung hilang.'
  },
  {
    id: 6,
    src: '/gallery/photo6.jpg',
    caption: 'Beruntung banget rasanya bisa memamerkan senyum manismu ini ke dunia.'
  },
  {
    id: 7,
    src: '/gallery/photo7.jpg',
    caption: 'Dunia emang kadang jahat, tapi aku punya kamu yang selalu ngasih pelukan paling hangat.'
  },
  {
    id: 8,
    src: '/gallery/photo8.jpg',
    caption: 'Kamu itu definisi pulang buat aku. Nyaman dan selalu bikin kangen.'
  },
  {
    id: 9,
    src: '/gallery/photo9.jpg',
    caption: 'Hal sederhana jadi super istimewa kalau dilakuinnya bareng kamu.'
  },
  {
    id: 10,
    src: '/gallery/photo10.jpg',
    caption: 'Terus genggam tanganku ya, kita lewati semua susah senang berdua.'
  },
  {
    id: 11,
    src: '/gallery/photo11.jpg',
    caption: 'Kalau ada mesin waktu, aku mau balik ke hari pertama kita ketemu biar bisa kenal kamu lebih lama.'
  },
  {
    id: 12,
    src: '/gallery/photo12.jpg',
    caption: 'Nggak akan pernah bosen dengerin semua cerita receh sampai curhatan panjang kamu.'
  },
  {
    id: 13,
    src: '/gallery/photo13.jpg',
    caption: 'Cantiknya kamu tuh nggak cuma di mata, tapi sampai ke hati.'
  },
  {
    id: 14,
    src: '/gallery/photo14.jpg',
    caption: 'Setiap lihat foto ini, aku selalu bersyukur Tuhan ngasih kamu di hidupku.'
  },
  {
    id: 15,
    src: '/gallery/photo15.jpg',
    caption: 'Nggak peduli kemana tujuannya, yang penting perjalanannya selalu sama kamu.'
  },
  {
    id: 16,
    src: '/gallery/photo16.jpg',
    caption: 'Lucu banget sih sayangku yang satu ini. Bikin gemes terus!'
  },
  {
    id: 17,
    src: '/gallery/photo17.jpg',
    caption: 'Terima kasih udah selalu berusaha jadi versi terbaik dari diri kamu buat aku.'
  },
  {
    id: 18,
    src: '/gallery/photo18.jpg',
    caption: 'Hari-hariku jauh lebih berwarna sejak ada kamu di dalamnya.'
  },
  {
    id: 19,
    src: '/gallery/photo19.jpg',
    caption: 'Nggak sabar buat nambah ribuan jepretan foto lagi bareng kamu di masa depan.'
  },
  {
    id: 20,
    src: '/gallery/photo20.jpg',
    caption: 'I love you in every universe. Selamat ulang tahun yang ke-21, Sayang!'
  }
];

export default function GalleryPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  
  // Ref untuk menyimpan object Audio
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Setup Audio saat komponen pertama kali dirender
  useEffect(() => {
    const audio = new Audio('/sounds/Kenangan.mp3');
    audio.loop = true; // Lagu akan berulang
    audioRef.current = audio;

    // Coba langsung mainkan (bisa terblokir browser jika belum ada interaksi)
    audio.play().catch((err) => console.log('Autoplay ditunda browser:', err));

    // Cleanup saat user pindah page
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Sinkronisasi suara dengan tombol Play/Pause Slideshow
  useEffect(() => {
    if (audioRef.current) {
      if (isAutoPlay) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [isAutoPlay]);

  // Logika Auto-play
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlay) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
      }, 4000); 
    }
    return () => clearInterval(interval);
  }, [isAutoPlay, currentIndex]);

  const handleNext = () => {
    // Memastikan lagu tersetrigger play jika terblokir autoplay awal
    if (audioRef.current && isAutoPlay) audioRef.current.play().catch(() => {});
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    // Memastikan lagu tersetrigger play jika terblokir autoplay awal
    if (audioRef.current && isAutoPlay) audioRef.current.play().catch(() => {});
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  return (
    // PERBAIKAN: Mengganti min-h-[100dvh] menjadi min-h-dvh
    <main className="min-h-dvh w-full flex flex-col items-center justify-between py-10 px-4 bg-[#1a1a1a] text-white overflow-hidden relative">
      
      {/* Background Blur Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={currentIndex}
            src={photos[currentIndex].src}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.15, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full object-cover filter blur-2xl"
          />
        </AnimatePresence>
      </div>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center mt-4"
      >
        <h1 className={`text-4xl md:text-5xl text-pink-200 mb-2 ${caveat.className}`}>
          Our Memory Lane
        </h1>
        <p className="text-slate-400 text-xs tracking-widest uppercase">Perjalanan Kita</p>
      </motion.div>

      {/* Slideshow Container */}
      {/* PERBAIKAN: Mengganti aspect-[3/4] menjadi aspect-[3/4] atau menghapusnya jika error */}
      {/* Jika aspect-3/4 menyebabkan error di Tailwind milikmu, kembalikan ke aspect-[3/4] dan abaikan warning VS Code */}
      <div className="relative z-10 w-full max-w-sm md:max-w-md aspect-[3/4] md:aspect-square my-8 flex items-center justify-center">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -50, rotate: -2 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
            className="absolute inset-0 bg-white p-3 pb-16 md:p-4 md:pb-20 rounded-lg shadow-2xl flex flex-col"
          >
            {/* Gambar */}
            <div className="relative w-full h-full bg-slate-200 rounded overflow-hidden">
              {/* Jika gambar belum dimasukkan, akan menampilkan kotak abu-abu */}
              <img 
                src={photos[currentIndex].src} 
                alt={photos[currentIndex].caption}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x500/fecdd3/be185d?text=Foto+Kita';
                }}
              />
            </div>
            
            {/* Caption gaya Polaroid */}
            <div className="absolute bottom-0 left-0 right-0 h-16 md:h-20 flex items-center justify-center px-4">
              <p className={`text-slate-800 text-xl md:text-2xl text-center ${caveat.className}`}>
                {photos[currentIndex].caption}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Kontrol Navigasi Kiri Kanan */}
        <div className="absolute inset-y-0 -left-4 -right-4 md:-left-12 md:-right-12 flex items-center justify-between pointer-events-none">
          <button 
            onClick={handlePrev}
            className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white pointer-events-auto hover:bg-white/20 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={handleNext}
            className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white pointer-events-auto hover:bg-white/20 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Kontrol Bawah (Progress Bar & Play/Pause) */}
      <div className="relative z-10 w-full max-w-xs flex flex-col items-center gap-6">
        
        {/* Indikator */}
        <div className="flex gap-2">
          {photos.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-pink-400' : 'w-2 bg-white/20'}`}
            />
          ))}
        </div>

        {/* Tombol Play/Pause */}
        <button 
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm"
        >
          {isAutoPlay ? <><Pause size={16} /> Pause Slideshow</> : <><Play size={16} /> Play Slideshow</>}
        </button>

        {/* Lanjut ke Review */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={() => router.push('/Fingerprint')}
          className="w-full mt-4 py-4 px-8 bg-pink-600 text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-pink-700 transition-colors shadow-lg shadow-pink-600/20"
        >
          Lanjut <ArrowRight size={18} />
        </motion.button>
      </div>

    </main>
  );
}