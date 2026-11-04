import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Sparkles, 
  VolumeX, 
  Volume2, 
  Gift, 
  Mail, 
  Camera,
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
  const [birthdayUnlocked, setBirthdayUnlocked] = useState(new Date() >= new Date(2026, 10, 5));

  useEffect(() => {
    const targetDate = new Date(2026, 10, 5);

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
      content: "Just remember that no matter how far apart we are, you're always the first thing on my mind every morning and the last thought before I fall asleep. Call me right now, and let me make you smile! ❤️"
    },
    {
      id: 2,
      title: "Open when you had a stressful day...",
      color: "from-rose-500 to-amber-600",
      content: "Take a deep breath, Carole. You are stronger, smarter, and more powerful than whatever challenge tried to stand in your way today. Put your cozy clothes on, grab your favorite warm drink, and let me take care of dinner tonight."
    },
    {
      id: 3,
      title: "Open when you feel older...",
      color: "from-amber-500 to-pink-500",
      content: "Congratulations, Carole—you've officially gained another year of wisdom, experience, and excellent taste in people! 😄 If anyone asks, we definitely matured gracefully. Just kidding… we're adorable and getting away with it! 🎉"
    },
    {
      id: 4,
      title: "Open on your Birthday Night ✨",
      color: "from-pink-600 to-purple-700",
      content: "Happy Birthday, Carole! Thank you for bringing so much brightness, warmth, grace, and color into my life. Here's to making thousands more memories together. I love you beyond words!"
    }
  ];

  // Reasons I love you data
  const loveReasons = [
    { id: 1, front: "Your Infectious Smile", back: "The way your eyes crinkle when you genuinely laugh can light up the entire room instantly." },
    { id: 2, front: "Kind Heart", back: "You always put so much empathy into caring for everyone around you, especially when they need it most." },
    { id: 3, front: "Our Inside Jokes", back: "No one else understands our silly references or random looks from across the room like you do." },
    { id: 4, front: "Your Passion", back: "Watching you talk passionately about the things you love is one of the most mesmerizing things ever." },
    { id: 5, front: "The Way You Make Me Feel Safe", back: "Being with you feels like finding a quiet place where my heart can rest, knowing I am understood, supported, and deeply cared for. 🤍" },
    { id: 6, front: "Simply Being You", back: "You are authentically, unapologetically amazing, and being near you feels like home." }
  ];

  // Add or replace up to 6 photos here. Image 2 is reserved for the page background.
  const memoryPhotos = [
    { src: new URL('./assets/image/1.jpeg', import.meta.url).href, caption: "Keep shining brighter, because your light makes the world beautiful 💫✨" },
    { src: new URL('./assets/image/3.jpeg', import.meta.url).href, caption: "I pray this smile never fades, because it brings so much joy to my heart 🤍😊" },
    { src: new URL('./assets/image/4.jpg', import.meta.url).href, caption: "Every moment with you feels special and worth keeping forever 📸💕" },
    { src: new URL('./assets/image/5.jpg', import.meta.url).href, caption: "Time with you has always been a blessing, and I treasure every second 🌹✨" },
    { src: new URL('./assets/image/6.jpg', import.meta.url).href, caption: "This day was so memorable because you showed up and made it wonderful 🎉❤️" },
    { src: new URL('./assets/image/7.jpeg', import.meta.url).href, caption: "Cheers to more laughter, more love, and more beautiful memories together 🥂💖" }
  ].slice(0, 6);

  const showPreviousPhoto = () => {
    setCurrentSlide((current) => (current - 1 + memoryPhotos.length) % memoryPhotos.length);
  };

  const showNextPhoto = () => {
    setCurrentSlide((current) => (current + 1) % memoryPhotos.length);
  };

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
        const noteGain = context.createGain();
        oscillator.type = 'triangle';
        oscillator.frequency.value = notes[note];
        noteGain.gain.setValueAtTime(0.001, context.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(1, context.currentTime + 0.02);
        noteGain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + beats * 0.62);
        oscillator.connect(noteGain);
        noteGain.connect(masterGain);
        oscillator.start();
        oscillator.stop(context.currentTime + beats * 0.68);
        melodyNodesRef.current.push(oscillator);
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
      <div
        className="min-h-screen overflow-hidden bg-cover bg-center flex items-center justify-center px-4 text-slate-800"
        style={{ backgroundImage: `linear-gradient(rgba(255, 241, 242, 0.56), rgba(255, 228, 230, 0.48)), url('${new URL('./assets/image/2.jpeg', import.meta.url).href}')` }}
      >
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

        <div className="relative z-10 w-full max-w-3xl text-center rounded-[2rem] bg-white/12 backdrop-blur-none border border-white/25 shadow-xl px-5 py-10 sm:px-10 sm:py-14">
          <div className="text-5xl mb-5" aria-hidden="true">🎂</div>
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-rose-600 mb-5 shadow-sm">
            <Sparkles className="w-4 h-4" /> Something magical is hiding nearby
          </div>
          <p className="text-rose-500 font-semibold text-sm mb-2">A tiny mystery for someone extraordinary</p>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 mb-4">Carole 💖</h1>
          <p className="text-slate-600 text-base sm:text-lg mb-3">There are memories, wishes, and a little birthday magic waiting for you.</p>
          <p className="text-slate-500 text-sm sm:text-base mb-8">Keep guessing… the celebration unlocks on November 5 ✨</p>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto">
            {[['Days', timeLeft.days], ['Hours', timeLeft.hours], ['Mins', timeLeft.minutes], ['Secs', timeLeft.seconds]].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-white/25 border border-white/45 shadow-md px-2 py-4 sm:px-4 sm:py-6">
                <div className="text-3xl sm:text-5xl font-extrabold tabular-nums text-rose-600">{String(value).padStart(2, '0')}</div>
                <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-widest text-slate-500 font-semibold">{label}</div>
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
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(255,228,230,0.78), rgba(253,242,248,0.78), rgba(255,241,242,0.88)), url('${new URL('./assets/image/2.jpeg', import.meta.url).href}')` }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs sm:text-sm font-medium mb-6 shadow-sm animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>A Special Celebration Just For You</span>
          <Sparkles className="w-4 h-4 text-amber-500" />
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-4">
          Happy Birthday, <span className="bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 bg-clip-text text-transparent">Carole</span> 💖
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
              Tap on any card to flip it over and uncover a sweet reminder of why you mean the world to me.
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

        {/* Section 3: Memory Photo Carousel */}
        <section className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block p-3 bg-amber-100 text-amber-600 rounded-full mb-3">
              <Camera className="w-6 h-6" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Our Favorite Memories</h2>
            <p className="text-slate-500 text-sm">A little carousel of moments we cherish...</p>
          </div>

          <div className="relative bg-white p-3 sm:p-4 rounded-3xl border border-pink-100 shadow-lg overflow-hidden">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-rose-100">
              <img
                src={memoryPhotos[currentSlide].src}
                alt={memoryPhotos[currentSlide].caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent pt-20 pb-5 px-5">
                <p className="text-white text-center text-base sm:text-lg font-semibold drop-shadow">
                  {memoryPhotos[currentSlide].caption}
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
              {memoryPhotos.map((photo, index) => (
                <button
                  type="button"
                  key={photo.src}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Show photo ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${index === currentSlide ? 'w-7 bg-rose-500' : 'w-2 bg-rose-200 hover:bg-rose-300'}`}
                />
              ))}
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
              Virtual sealed letters for whenever you need a boost, warmth, or a quick smile.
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
              <span>Personal Letter</span>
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
          Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500 inline" /> specifically for your special day.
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
      `}</style>
    </div>
  );
}