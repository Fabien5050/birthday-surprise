import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Sparkles, 
  VolumeX, 
  Volume2, 
  Gift, 
  Mail, 
  ChevronLeft,
  ChevronRight,
  ChevronDown,  
  Star, 
  BookOpen,
  X,
  Play,
  Pause,
  PartyPopper
} from 'lucide-react';

// Canvas Confetti Loader helper
const triggerConfetti = () => {
  if (window.confetti) {
    window.confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  } else {
    // Inject canvas-confetti script dynamically if not available
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
    script.onload = () => {
      window.confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    };
    document.body.appendChild(script);
  }
};

export default function App() {
  // State variables
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [activeEnvelope, setActiveEnvelope] = useState(null);
  const [flippedCards, setFlippedCards] = useState({});
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isCarouselPlaying, setIsCarouselPlaying] = useState(true);
  const audioContextRef = useRef(null);
  const masterGainRef = useRef(null);
  const melodyNodesRef = useRef([]);
  const melodyTimersRef = useRef([]);

  // Floating background hearts generator state
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate initial random hearts for ambient floating effect
    const generatedHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 20 + 12,
      duration: Math.random() * 6 + 4,
      delay: Math.random() * 5
    }));
    setHearts(generatedHearts);
  }, []);

  // Countdown timer logic (Set target to next upcoming special moment/birthday)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [birthdayUnlocked, setBirthdayUnlocked] = useState(new Date() >= new Date(2026, 11, 23));

  useEffect(() => {
    const targetDate = new Date(2026, 11, 23);

    const updateCountdown = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      setBirthdayUnlocked(difference <= 0);
      setTimeLeft({
        days: Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24))),
        hours: Math.max(0, Math.floor((difference / (1000 * 60 * 60)) % 24)),
        minutes: Math.max(0, Math.floor((difference / 1000 / 60) % 60)),
        seconds: Math.max(0, Math.floor((difference / 1000) % 60))
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Toggle card flip state
  const handleCardClick = (id) => {
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Blow single candle or all candles
  const handleBlowCandle = (index) => {
    const updated = [...candlesLit];
    updated[index] = false;
    setCandlesLit(updated);

    if (updated.every(c => !c)) {
      triggerConfetti();
    }
  };

  const handleResetCandles = () => {
    setCandlesLit([true, true, true]);
  };

  // Envelope notes data
  const envelopes = [
    {
      id: 1,
      title: "Open when you miss me...",
      color: "from-pink-400 to-rose-500",
      content: "If I could, I’d be beside you in a heartbeat, pulling you close and stealing just one more kiss. Until then, close your eyes and imagine me whispering how much I adore you. I miss your laugh, your warmth, and that beautiful face of yours—so send me a message, gorgeous, and let me make you smile. ❤️"
    },
    {
      id: 2,
      title: "Open when you had a stressful day...",
      color: "from-rose-500 to-amber-600",
      content: "Come here, my love—take a slow breath and let the day fall away for a moment. I’m so proud of how bravely you keep going, but you never have to be strong every second with me. Get cozy, let me spoil you a little, and remember: even after the longest day, you’re still the loveliest thing on my mind. 💕"
    },
    {
      id: 3,
      title: "Open when you feel older...",
      color: "from-amber-500 to-pink-500",
      content: "Another year more radiant, another year more irresistible—and somehow you still make getting older look unfairly good. 😘 Your age may be going up, but so is my love for you (and my confidence that I’m very lucky you chose me). Come collect your birthday kisses, beautiful. 🎉"
    },
    {
      id: 4,
      title: "Open on your Birthday Night ✨",
      color: "from-pink-600 to-purple-700",
      content: "Happy birthday, my beautiful Leila. You are warmth, wonder, and a little bit of magic wrapped into one unforgettable woman. I hope tonight reminds you how adored you are—and if I get my way, it will include your favorite things, your brightest smile, and far too many kisses from me. I love your heart, your spirit, and every little thing that makes you you. May this new year be as extraordinary as you are, sweetheart. 💖"
    }
  ];

  // Reasons I love you data
  const loveReasons = [
    { id: 1, front: "The Light in Your Smile", back: "Your smile brings warmth to my heart in a way I can never quite explain. Even on the hardest days, thinking of it reminds me how lucky I am to love you." },
    { id: 2, front: "Your Beautiful, Tender Heart", back: "The kindness you give so freely is one of the most beautiful things about you. I hope you always feel cherished with the same gentleness you offer everyone around you." },
    { id: 3, front: "The Joy You Bring Into My Life", back: "You make ordinary moments feel precious simply by being yourself. My world is softer, brighter, and so much more meaningful with you in it." },
    { id: 4, front: "Your Strength and Your Softness", back: "I admire the courage with which you face life and the tenderness you still hold in your heart. You are extraordinary, and I am endlessly proud of you." },
    { id: 5, front: "The Peace I Find in You", back: "Loving you feels like my heart has found somewhere safe to rest. Thank you for being someone I can adore, trust, and choose again with all my heart." },
    { id: 6, front: "Every Part of Who You Are", back: "I don't love you for just one reason. I love your lovely heart, your spirit, your little quirks, and the real, wonderful person you are. You are my favorite, always." }
  ];

  // Keep the full photo collection in the birthday carousel; image 9 is also the page background.
  const birthdayPhotos = [
    { src: new URL('./assets/image/1.jpg', import.meta.url).href, caption: "Your smile has a way of making even an ordinary day feel full of light. I hope you smile endlessly today, my love 💫" },
    { src: new URL('./assets/image/2.jpg', import.meta.url).href, caption: "You are beautiful in every way, but it is your generous, gentle heart that makes you truly unforgettable 💖" },
    { src: new URL('./assets/image/3.jpg', import.meta.url).href, caption: "Your laughter is one of my favorite sounds. May this birthday bring you a thousand reasons to laugh 🤍" },
    { src: new URL('./assets/image/4.jpg', import.meta.url).href, caption: "You carry such grace and warmth wherever you go. I hope life returns that same tenderness to you, today and always 🌹" },
    { src: new URL('./assets/image/5.jpg', import.meta.url).href, caption: "I admire your strength, your softness, and the beautiful way you remain wholly yourself. I love you more than words can say ✨" },
    { src: new URL('./assets/image/6.jpg', import.meta.url).href, caption: "The world is brighter with you in it, Leila. May the year ahead be as extraordinary as the woman you are 🎉" },
    { src: new URL('./assets/image/7.jpg', import.meta.url).href, caption: "You deserve a love as patient, thoughtful, and wholehearted as the love you give. Happy birthday, sweetheart 🥂" },
    { src: new URL('./assets/image/8.jpg', import.meta.url).href, caption: "I feel lucky to know your heart and grateful for every day I get to love you. Today, I celebrate all of you 💕" },
    { src: new URL('./assets/image/9.JPG', import.meta.url).href, caption: "Happy birthday, my love. May your day be as radiant and unforgettable as the beautiful woman you are 💖" }
  ];

  const showPreviousPhoto = () => {
    setCurrentSlide((current) => (current - 1 + birthdayPhotos.length) % birthdayPhotos.length);
  };

  const showNextPhoto = () => {
    setCurrentSlide((current) => (current + 1) % birthdayPhotos.length);
  };

  useEffect(() => {
    if (!isCarouselPlaying) return undefined;

    const intervalId = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % birthdayPhotos.length);
    }, 15000);

    return () => window.clearInterval(intervalId);
  }, [isCarouselPlaying]);

  const stopMelody = () => {
    melodyTimersRef.current.forEach(clearTimeout);
    melodyTimersRef.current = [];
    melodyNodesRef.current.forEach((node) => {
      try { node.stop(); } catch (_) {}
    });
    melodyNodesRef.current = [];
    setIsPlaying(false);
  };

  const playMelody = async () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const context = audioContextRef.current || new AudioContext();
    audioContextRef.current = context;
    if (context.state === 'suspended') await context.resume();

    const masterGain = context.createGain();
    masterGain.gain.value = isMuted ? 0 : 0.16;
    masterGain.connect(context.destination);
    masterGainRef.current = masterGain;

    const notes = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
      G4: 392.00, A4: 440.00, Bb4: 466.16, C5: 523.25
    };
    const melody = [
      ['G4', .35], ['G4', .18], ['A4', .55], ['G4', .55], ['C5', .55], ['Bb4', .75],
      ['G4', .35], ['G4', .18], ['A4', .55], ['G4', .55], ['D4', .55], ['C4', .75],
      ['G4', .35], ['G4', .18], ['G4', .55], ['E4', .55], ['C4', .55], ['Bb4', .55], ['A4', .75],
      ['F4', .35], ['F4', .18], ['E4', .55], ['C4', .55], ['D4', .55], ['C4', .75]
    ];

    setIsPlaying(true);
    let elapsed = 0;
    melody.forEach(([note, beats]) => {
      const timer = window.setTimeout(() => {
        if (!audioContextRef.current) return;
        const oscillator = context.createOscillator();
        const overtone = context.createOscillator();
        const noteGain = context.createGain();
        const overtoneGain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = notes[note];
        overtone.type = 'sine';
        overtone.frequency.value = notes[note] * 2;
        noteGain.gain.setValueAtTime(0.001, context.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(0.55, context.currentTime + 0.012);
        noteGain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + beats * 0.62);
        overtoneGain.gain.setValueAtTime(0.001, context.currentTime);
        overtoneGain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.01);
        overtoneGain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + beats * 0.28);
        oscillator.connect(noteGain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(noteGain);
        noteGain.connect(masterGain);
        oscillator.start();
        overtone.start();
        oscillator.stop(context.currentTime + beats * 0.68);
        overtone.stop(context.currentTime + beats * 0.68);
        melodyNodesRef.current.push(oscillator);
        melodyNodesRef.current.push(overtone);
      }, elapsed * 1000);
      melodyTimersRef.current.push(timer);
      elapsed += beats * 0.68;
    });

    melodyTimersRef.current.push(window.setTimeout(() => {
      melodyNodesRef.current = [];
      masterGain.disconnect();
      playMelody();
    }, elapsed * 1000 + 300));
  };

  useEffect(() => {
    if (masterGainRef.current && audioContextRef.current) {
      masterGainRef.current.gain.setTargetAtTime(isMuted ? 0 : 0.16, audioContextRef.current.currentTime, 0.02);
    }
  }, [isMuted]);

  useEffect(() => () => {
    melodyTimersRef.current.forEach(clearTimeout);
    audioContextRef.current?.close();
  }, []);

  if (!birthdayUnlocked) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-rose-100 flex items-center justify-center px-4 text-slate-800">
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 scale-105 bg-cover bg-center blur-sm"
          style={{ backgroundImage: `linear-gradient(rgba(255, 241, 242, 0.18), rgba(255, 228, 230, 0.16)), url('${new URL('./assets/image/9.JPG', import.meta.url).href}')` }}
        />
        <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
          {hearts.map((heart) => (
            <span
              key={heart.id}
              className="absolute text-rose-300/50"
              style={{ left: `${heart.left}%`, bottom: '-30px', fontSize: `${heart.size}px`, animation: `floatUp ${heart.duration}s linear infinite`, animationDelay: `${heart.delay}s` }}
            >
              ♥
            </span>
          ))}
        </div>

        <div className="relative z-10 w-full max-w-3xl text-center px-5 py-10 sm:px-10 sm:py-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-rose-700 mb-5">
            <Sparkles className="w-4 h-4" /> Something magical is hiding nearby
          </div>
          <p className="text-rose-700 font-extrabold italic text-sm sm:text-base mb-2">A little mystery for someone extraordinary</p>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 mb-4">Leila 💖</h1>
          <p className="text-black font-bold italic text-base sm:text-lg mb-3">
            A birthday surprise made just for you is waiting behind this countdown: heartfelt wishes, little love notes, and a few sweet things to discover. Can you guess what I’ve prepared?
          </p>
          <p className="text-rose-700 font-extrabold italic text-sm sm:text-base mb-8">The secret opens on December 23. Every second brings you closer ✨</p>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto">
            {[['Days', timeLeft.days], ['Hours', timeLeft.hours], ['Mins', timeLeft.minutes], ['Secs', timeLeft.seconds]].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-white/20 border border-white/60 px-2 py-4 sm:px-4 sm:py-6">
                <div className="text-3xl sm:text-5xl font-extrabold tabular-nums text-rose-600">{String(value).padStart(2, '0')}</div>
                <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-widest text-slate-700 font-bold">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rose-50/50 text-slate-800 font-sans selection:bg-rose-200 selection:text-rose-900 relative overflow-x-hidden">
      
      {/* Floating Animated Hearts Background Component */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {hearts.map((h) => (
          <div
            key={h.id}
            className="absolute text-rose-300/40 animate-pulse"
            style={{
              left: `${h.left}%`,
              bottom: `-20px`,
              fontSize: `${h.size}px`,
              animation: `floatUp ${h.duration}s linear infinite`,
              animationDelay: `${h.delay}s`
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {/* Floating Ambient Music Controller Bar */}
      <nav className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-pink-100 text-xs sm:text-sm">
        <button 
          onClick={() => (isPlaying ? stopMelody() : playMelody())}
          className="flex items-center gap-2 text-rose-700 font-medium hover:text-rose-900 transition"
        >
          {isPlaying ? <Pause className="w-4 h-4 text-rose-600 animate-spin" style={{ animationDuration: '4s' }} /> : <Play className="w-4 h-4 text-rose-600" />}
          <span>{isPlaying ? 'Birthday Melody' : 'Play Theme Music'}</span>
        </button>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-1 text-slate-500 hover:text-rose-600 transition ml-1 border-l border-pink-100 pl-2"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </nav>

      {/* Hero Section */}
      <header
        className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-4 py-12 bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(255,228,230,0.28), rgba(253,242,248,0.32), rgba(255,241,242,0.42)), url('${new URL('./assets/image/9.JPG', import.meta.url).href}')` }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs sm:text-sm font-medium mb-6 shadow-sm animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>A Special Celebration Just For You</span>
          <Sparkles className="w-4 h-4 text-amber-500" />
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-4">
          Happy Birthday, <span className="bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 bg-clip-text text-transparent">Leila</span> 💖
        </h1>

        <p className="max-w-xl text-slate-600 text-base sm:text-lg mb-8 leading-relaxed">
          Welcome to your tiny digital space filled with love, sweet memories, and birthday magic crafted with every line of code.
        </p>

        {/* Live Birthday Countdown Timer */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md w-full mb-10">
          {[
            { label: 'Days', val: timeLeft.days },
            { label: 'Hours', val: timeLeft.hours },
            { label: 'Mins', val: timeLeft.minutes },
            { label: 'Secs', val: timeLeft.seconds }
          ].map((item, idx) => (
            <div key={idx} className="bg-white/80 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-rose-100 shadow-sm flex flex-col items-center">
              <span className="text-xl sm:text-3xl font-bold text-rose-600">{String(item.val).padStart(2, '0')}</span>
              <span className="text-[10px] sm:text-xs text-slate-400 font-medium uppercase mt-1">{item.label}</span>
            </div>
          ))}
        </div>

        <a 
          href="#cake" 
          className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold px-6 py-3.5 rounded-full shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <span>Blow Your Candles</span>
          <ChevronDown className="w-4 h-4 animate-pulse" />
        </a>
      </header>

      {/* Main Content Body */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 py-12 space-y-20 sm:space-y-28">

        {/* Section 1: Interactive Virtual Cake */}
        <section id="cake" className="scroll-mt-24 text-center">
          <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-rose-100 shadow-xl max-w-2xl mx-auto">
            <span className="inline-block p-3 bg-pink-100 text-pink-600 rounded-full mb-4">
              <Gift className="w-6 h-6" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Make a Birthday Wish! ✨</h2>
            <p className="text-slate-500 text-sm mb-6">
              Tap each candle flame below to blow them out and send your wish into the universe!
            </p>

            {/* Interactive Candle Visual */}
            <div className="flex justify-center items-end gap-6 my-8 h-32 relative">
              {candlesLit.map((isLit, idx) => (
                <div 
                  key={idx} 
                  onClick={() => handleBlowCandle(idx)}
                  className="cursor-pointer group flex flex-col items-center transition transform hover:scale-105"
                  title="Click to blow out candle!"
                >
                  {/* Flame Animation */}
                  {isLit ? (
                    <div className="w-4 h-6 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full animate-bounce shadow-[0_0_12px_rgba(251,191,36,0.8)]" />
                  ) : (
                    <div className="w-2 h-4 text-xs text-slate-400 opacity-60">💨</div>
                  )}
                  {/* Candle Stick */}
                  <div className="w-4 h-16 bg-gradient-to-b from-pink-300 via-rose-300 to-pink-400 rounded-t-sm shadow-inner border-t border-rose-200 mt-1" />
                </div>
              ))}
            </div>

            {/* Cake Base Visual Component */}
            <div className="relative mx-auto w-48 sm:w-64 h-16 bg-gradient-to-r from-pink-200 via-rose-300 to-pink-200 rounded-2xl shadow-md flex items-center justify-center border border-pink-300/60">
              <span className="text-xs font-semibold tracking-widest text-pink-700 uppercase">Sweet 🎂 Birthday</span>
            </div>

            {/* Cake Control Buttons & Confetti trigger */}
            <div className="mt-8 flex justify-center gap-3">
              <button
                onClick={triggerConfetti}
                className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full shadow transition"
              >
                <PartyPopper className="w-4 h-4" />
                <span>Trigger Confetti</span>
              </button>

              {candlesLit.some(c => !c) && (
                <button
                  onClick={handleResetCandles}
                  className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition"
                >
                  <span>Relight Candles 🕯️</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Section 2: 3D Reasons I Love You Cards */}
        <section className="text-center">
          <div className="mb-10">
            <span className="inline-block p-3 bg-rose-100 text-rose-600 rounded-full mb-3">
              <Heart className="w-6 h-6 fill-rose-500" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Reasons Why I Love You</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Each card holds a little piece of my heart and a reminder of how deeply, tenderly, and completely I love you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {loveReasons.map((card) => {
              const isFlipped = flippedCards[card.id];
              return (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(card.id)}
                  className="h-44 cursor-pointer perspective-1000 group"
                >
                  <div 
                    className={`relative w-full h-full duration-500 rounded-2xl shadow-md transition-transform transform-style-3d ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* Card Front */}
                    <div className="absolute inset-0 w-full h-full bg-white rounded-2xl p-6 border border-pink-100 flex flex-col justify-center items-center text-center backface-hidden shadow-sm hover:shadow-md transition">
                      <Star className="w-6 h-6 text-amber-400 mb-2" />
                      <h3 className="font-semibold text-slate-800 text-base">{card.front}</h3>
                      <span className="text-[10px] text-rose-500 font-medium mt-3 bg-rose-50 px-3 py-1 rounded-full">Tap to reveal 💕</span>
                    </div>

                    {/* Card Back */}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-rose-500 to-pink-600 text-white rounded-2xl p-6 flex flex-col justify-center items-center text-center rotate-y-180 backface-hidden shadow-md">
                      <p className="text-xs sm:text-sm leading-relaxed font-medium">{card.back}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 3: Romantic Birthday Wishes */}
        <section className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block p-3 bg-rose-100 text-rose-600 rounded-full mb-3">
              <Heart className="w-6 h-6 fill-rose-500" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">A Birthday Wish for My Beautiful Leila</h2>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto">
              My love, today I celebrate the wonderful woman you are. Your kindness makes people feel seen, your smile brightens every room, and your beautiful heart makes my world softer and happier. I hope this new year brings you the tenderness, joy, and love you give so freely to everyone around you. Happy birthday, sweetheart. I am grateful for you, proud of you, and falling more in love with you every day. 💖
            </p>
          </div>

          <div className="relative bg-white p-3 sm:p-4 rounded-3xl border border-pink-100 shadow-lg overflow-hidden">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-rose-50">
              <img
                src={birthdayPhotos[currentSlide].src}
                alt={birthdayPhotos[currentSlide].caption}
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent pt-20 pb-5 px-5">
                <p className="text-white text-center text-base sm:text-lg font-semibold drop-shadow">
                  {birthdayPhotos[currentSlide].caption}
                </p>
              </div>

              <button
                type="button"
                onClick={showPreviousPhoto}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 text-slate-800 shadow-md hover:bg-white transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNextPhoto}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 text-slate-800 shadow-md hover:bg-white transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 pt-4">
              {birthdayPhotos.map((photo, index) => (
                <button
                  type="button"
                  key={photo.src}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Show photo ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${index === currentSlide ? 'w-7 bg-rose-500' : 'w-2 bg-rose-200 hover:bg-rose-300'}`}
                />
              ))}
              <button
                type="button"
                onClick={() => setIsCarouselPlaying((playing) => !playing)}
                aria-label={isCarouselPlaying ? 'Pause slideshow' : 'Play slideshow'}
                aria-pressed={isCarouselPlaying}
                className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 transition"
              >
                {isCarouselPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isCarouselPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Section 4: "Open When..." Letters */}
        <section className="text-center">
          <div className="mb-10">
            <span className="inline-block p-3 bg-pink-100 text-pink-600 rounded-full mb-3">
              <Mail className="w-6 h-6" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">"Open When..." Letters</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Little love notes for the moments you need a smile, a kiss-by-proxy, or a reminder that you’re adored.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {envelopes.map((env) => (
              <div
                key={env.id}
                onClick={() => setActiveEnvelope(env)}
                className="cursor-pointer bg-white p-6 rounded-2xl border border-pink-100 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4 text-left">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${env.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition`}>
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 text-sm sm:text-base group-hover:text-rose-600 transition">{env.title}</h3>
                    <span className="text-[11px] text-slate-400">Tap to unseal note</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Sealed Letter Modal Dialog */}
      {activeEnvelope && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-pink-100 relative animate-scale-up">
            <button
              onClick={() => setActiveEnvelope(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-rose-500 text-xs font-bold uppercase tracking-wider mb-2">
              <Heart className="w-4 h-4 fill-rose-500" />
              <span>A Little Love Note</span>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-4">{activeEnvelope.title}</h3>

            <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100/60 mb-6 text-slate-700 text-sm leading-relaxed whitespace-pre-line font-serif italic">
              "{activeEnvelope.content}"
            </div>

            <div className="text-right">
              <button
                onClick={() => setActiveEnvelope(null)}
                className="bg-rose-500 hover:bg-rose-600 text-white font-medium text-xs sm:text-sm px-5 py-2.5 rounded-full transition shadow-sm"
              >
                Close Letter 💕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Section */}
      <footer className="relative z-10 text-center py-8 border-t border-rose-100 bg-white/40 backdrop-blur-sm mt-20">
        <p className="text-xs sm:text-sm text-slate-500 flex items-center justify-center gap-1">
          Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500 inline" /> specifically for your special day by FERYX.
        </p>
      </footer>

      {/* Custom CSS helper utilities embedded within single file */}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes scaleUp {
            from { opacity: 0; transform: scale(.96) translateY(8px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn .18s ease-out;
          }
          .animate-scale-up {
            animation: scaleUp .22s ease-out;
          }
      `}</style>
    </div>
  );
}