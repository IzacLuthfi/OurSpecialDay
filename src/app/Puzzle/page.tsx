'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Caveat } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '700'] });

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string | string[]; // Bisa satu jawaban atau banyak jawaban yang diperbolehkan
  wrongMessage: string;
}

export default function PuzzlePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const questions: Question[] = [
    {
      id: 1,
      question: "Kapan tanggal jadian kita?",
      options: [
        "7 September 2024",
        "7 Oktober 2024",
        "18 Oktober 2024",
        "7 November 2024"
      ],
      correctAnswer: "7 Oktober 2024",
      wrongMessage: "Masa lupa tanggal jadian sendiri? Coba inget-inget lagi sayang..."
    },
    {
      id: 2,
      question: "Apa makanan kesukaan Izac yang paling juara?",
      options: [
        "Nasi Goreng",
        "Sate Ayam",
        "Soto",
        "Bakso"
      ],
      correctAnswer: "Soto",
      wrongMessage: "Kurang tepat! Clue: Kuahnya seger banget kalau dimakan anget-anget."
    },
    {
      id: 3,
      question: "Izac itu sebenernya lebih suka dicium atau dipeluk sama Lian?",
      options: [
        "Dicium",
        "Dipeluk",
        "Dua-duanya dong!"
      ],
      // Di pertanyaan ini, semua pilihan diperbolehkan/benar karena "2-2nya boleh pilih salah satu"
      correctAnswer: ["Dicium", "Dipeluk", "Dua-duanya dong!"],
      wrongMessage: ""
    }
  ];

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
  };

  const handleVerifyAnswer = () => {
    if (!selectedOption) return;

    const currentQuestion = questions[currentStep];
    let check = false;

    if (Array.isArray(currentQuestion.correctAnswer)) {
      check = currentQuestion.correctAnswer.includes(selectedOption);
    } else {
      check = selectedOption === currentQuestion.correctAnswer;
    }

    setIsCorrect(check);
    setIsAnswered(true);

    // ==========================================
    // FUNGSI MEMUTAR SUARA BENAR ATAU SALAH
    // ==========================================
    if (check) {
      // Jawaban Benar
      const correctSound = new Audio('/sounds/benar.mp3');
      correctSound.play().catch((err) => console.log('Audio error:', err));
    } else {
      // Jawaban Salah
      const wrongSound = new Audio('/sounds/salah.mp3');
      wrongSound.play().catch((err) => console.log('Audio error:', err));
    }
  };

  const handleNextStep = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(null);
    } else {
      // Jika kuis selesai, lanjut ke halaman Surat Cinta (Love Letter)
      router.push('/LoveLetter');
    }
  };

  const currentQuestion = questions[currentStep];

  return (
    <main className="min-h-[100dvh] w-full flex flex-col items-center justify-between py-12 px-6 bg-gradient-to-b from-[#fdf6ec] to-[#fbeee6] text-slate-800 overflow-hidden relative">
      
      {/* Progress Bar Atas */}
      <div className="w-full max-w-md relative z-10">
        <div className="flex justify-between items-center mb-2 text-xs font-bold text-amber-700/60 uppercase tracking-widest">
          <span>Memory Challenge</span>
          <span>{currentStep + 1} dari {questions.length}</span>
        </div>
        <div className="w-full h-2 bg-amber-100 rounded-full overflow-hidden border border-amber-200/40">
          <motion.div 
            className="h-full bg-gradient-to-r from-amber-400 to-pink-400"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Konten Utama Quiz */}
      <div className="w-full max-w-md my-auto relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-white/80 backdrop-blur-md border border-amber-100 shadow-xl rounded-[32px] p-6 md:p-8 flex flex-col gap-6"
          >
            {/* Pertanyaan */}
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-snug">
              {currentQuestion.question}
            </h2>

            {/* Pilihan Jawaban */}
            <div className="flex flex-col gap-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedOption === option;
                let optionStyle = "border-slate-200 hover:bg-amber-50/50";
                
                if (isSelected) {
                  optionStyle = "border-amber-400 bg-amber-50 text-amber-900 font-medium";
                }
                if (isAnswered && isSelected) {
                  optionStyle = isCorrect 
                    ? "border-green-500 bg-green-50 text-green-900 font-medium" 
                    : "border-red-400 bg-red-50 text-red-900 font-medium";
                }

                return (
                  <button
                    key={index}
                    disabled={isAnswered}
                    onClick={() => handleOptionClick(option)}
                    className={`w-full p-4 rounded-2xl border-2 text-left text-sm md:text-base transition-all flex justify-between items-center ${optionStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isSelected && (
                      isCorrect ? <CheckCircle2 className="text-green-500 shrink-0" size={20} /> : <AlertCircle className="text-red-400 shrink-0" size={20} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback Pesan Salah/Benar */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="text-center mt-2 overflow-hidden"
                >
                  {isCorrect ? (
                    <div className="text-sm font-medium text-green-700 bg-green-50/60 p-3 rounded-xl border border-green-100 flex flex-col items-center gap-1">
                      <span>Pintar banget pacarku! Jawabannya bener ✨</span>
                      {currentStep === 2 && selectedOption !== "Dua-duanya dong!" && (
                        <span className="text-xs text-slate-500 italic mt-1">Tapi sebenernya kalau dua-duanya sekaligus juga makin suka tau wkwk</span>
                      )}
                      {currentStep === 2 && selectedOption === "Dua-duanya dong!" && (
                        <span className="text-xs text-pink-600 font-bold mt-1">Tepat sekali! Dipeluk sambil dicium itu kombinasi paling favorit pokoknya!</span>
                      )}
                    </div>
                  ) : (
                    <div className="text-sm font-medium text-red-600 bg-red-50/60 p-3 rounded-xl border border-red-100 flex items-center gap-2 justify-center">
                      <AlertCircle size={16} />
                      <span>{currentQuestion.wrongMessage}</span>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tombol Aksi */}
            <div className="mt-2">
              {!isAnswered ? (
                <button
                  disabled={!selectedOption}
                  onClick={handleVerifyAnswer}
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-400 disabled:from-slate-200 disabled:to-slate-200 text-white font-bold rounded-2xl shadow-md transition-all uppercase tracking-wider text-sm cursor-pointer disabled:cursor-not-allowed"
                >
                  Kunci Jawaban
                </button>
              ) : (
                <button
                  onClick={isCorrect ? handleNextStep : () => { setIsAnswered(false); setSelectedOption(null); setIsCorrect(null); }}
                  className={`w-full py-4 font-bold rounded-2xl shadow-md transition-all uppercase tracking-wider text-sm text-white ${isCorrect ? 'bg-green-600 hover:bg-green-700' : 'bg-slate-700 hover:bg-slate-800'}`}
                >
                  {isCorrect ? (currentStep === questions.length - 1 ? "Buka Surat" : "Pertanyaan Selanjutnya") : "Coba Lagi"}
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Branding Kecil */}
      <div className={`text-2xl text-amber-800/40 select-none pointer-events-none ${caveat.className}`}>
        OurSpecialDay
      </div>
    </main>
  );
}