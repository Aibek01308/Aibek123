import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  TopProgressBar,
  PresenterTimer,
  FloatingNavPill,
} from './components/NavigationChrome.jsx';

import Slide1Title from './slides/Slide1Title.jsx';
import Slide2Evolution from './slides/Slide2Evolution.jsx';
import Slide3Architecture from './slides/Slide3Architecture.jsx';
import Slide4Comparison from './slides/Slide4Comparison.jsx';
import Slide5Industries from './slides/Slide5Industries.jsx';
import Slide6SecurityRoles from './slides/Slide6SecurityRoles.jsx';
import Slide7Video from './slides/Slide7Video.jsx';
import Slide8Conclusion from './slides/Slide8Conclusion.jsx';

const TOTAL_SLIDES = 8;

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 56 : -56,
    scale: 0.985,
    opacity: 0,
    filter: 'blur(6px)',
  }),
  center: {
    x: 0,
    scale: 1,
    opacity: 1,
    filter: 'blur(0px)',
  },
  exit: (direction) => ({
    x: direction > 0 ? -56 : 56,
    scale: 0.985,
    opacity: 0,
    filter: 'blur(6px)',
  }),
};

export default function App() {
  const [[currentSlide, direction], setSlideState] = useState([0, 0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showTimer, setShowTimer] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(true);

  const goToSlide = useCallback((targetIndex) => {
    setSlideState(([prev]) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetIndex));
      if (clamped === prev) return [prev, 0];
      return [clamped, clamped > prev ? 1 : -1];
    });
  }, []);

  const nextSlide = useCallback(() => {
    setSlideState(([prev]) => {
      if (prev >= TOTAL_SLIDES - 1) return [prev, 0];
      return [prev + 1, 1];
    });
  }, []);

  const prevSlide = useCallback(() => {
    setSlideState(([prev]) => {
      if (prev <= 0) return [prev, 0];
      return [prev - 1, -1];
    });
  }, []);

  const restartPresentation = useCallback(() => {
    setSlideState([0, -1]);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const toggleTimer = useCallback(() => {
    setShowTimer((prev) => !prev);
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => {
      setTimerSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const tag = document.activeElement?.tagName;
      const isFormInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === 'ArrowRight') {
        if (isFormInput) return;
        e.preventDefault();
        nextSlide();
      } else if (e.code === 'Space' || e.key === ' ') {
        if (isFormInput || tag === 'BUTTON' || tag === 'VIDEO') return;
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        if (isFormInput) return;
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'f' || e.key === 'F') {
        if (isFormInput) return;
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 't' || e.key === 'T') {
        if (isFormInput) return;
        e.preventDefault();
        toggleTimer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, toggleFullscreen, toggleTimer]);

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide1Title onStart={nextSlide} />;
      case 1:
        return <Slide2Evolution />;
      case 2:
        return <Slide3Architecture />;
      case 3:
        return <Slide4Comparison />;
      case 4:
        return <Slide5Industries />;
      case 5:
        return <Slide6SecurityRoles />;
      case 6:
        return <Slide7Video isActive={currentSlide === 6} />;
      case 7:
        return <Slide8Conclusion onRestart={restartPresentation} />;
      default:
        return <Slide1Title onStart={nextSlide} />;
    }
  };

  const isSoftSlateBg = currentSlide % 2 === 1;

  return (
    <div
      className={`relative flex h-screen w-screen flex-col overflow-hidden transition-colors duration-700 ${
        isSoftSlateBg ? 'bg-[#F8FAFC]' : 'bg-[#FFFFFF]'
      }`}
    >
      {/* Slow-drifting Ambient Mesh Aurora Orbs */}
      <div className="orb-slow pointer-events-none absolute -top-28 right-[8%] h-[420px] w-[420px] rounded-full bg-[#2563EB]/[0.065] blur-3xl" />
      <div className="orb-reverse pointer-events-none absolute -bottom-32 left-[6%] h-[380px] w-[380px] rounded-full bg-sky-400/[0.07] blur-3xl" />

      {/* Architectural Hairline Grid */}
      <div className="bg-arch-grid pointer-events-none absolute inset-0" />

      {/* Top Electric-Blue Progress Bar */}
      <TopProgressBar currentSlide={currentSlide} totalSlides={TOTAL_SLIDES} />

      {/* Discreet Presenter Timer */}
      <PresenterTimer
        visible={showTimer}
        seconds={timerSeconds}
        isRunning={timerRunning}
        onToggleRun={() => setTimerRunning((r) => !r)}
        onReset={() => setTimerSeconds(0)}
      />

      {/* Main 16:9 Stage */}
      <main className="relative z-10 flex flex-1 min-h-0 w-full items-stretch justify-center px-6 pt-6 pb-18 sm:px-10 lg:px-14 lg:pt-8 lg:pb-20">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="slide-scroll flex h-full w-full flex-col overflow-y-auto"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Bottom Navigation Pill */}
      <FloatingNavPill
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        onPrev={prevSlide}
        onNext={nextSlide}
        onGoTo={goToSlide}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        showTimer={showTimer}
        onToggleTimer={toggleTimer}
      />
    </div>
  );
}
