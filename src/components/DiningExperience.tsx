import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DINING_EXPERIENCES } from "../data";
import { Sparkles, Users, MicOff, Tv, Flame, Sunset, Volume2 } from "lucide-react";

export default function DiningExperience() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Extra technical metrics to simulate complete royal restaurant details
  const luxuryMetrics = [
    {
      lighting: "Golden Hearth Smoke (1.5k Lux)",
      acoustics: "Dampened Chamber (25dB whisper-quiet)",
      soundscape: "Live Harp & Jazz Vinyl Quartet"
    },
    {
      lighting: "Soft Organic Candlelight (0.5k Lux)",
      acoustics: "Velvet Isolated Shadows (12dB ultra-silent)",
      soundscape: "Immersive Chilled Neo-Classical Piano"
    },
    {
      lighting: "Starlit Skylights & Chandelier (3k Lux)",
      acoustics: "Open Air Nature Acoustics (35dB serene)",
      soundscape: "Bespoke Acoustic Cello Loops"
    }
  ];

  const currentExp = DINING_EXPERIENCES[activeIndex];
  const currentMetric = luxuryMetrics[activeIndex];

  return (
    <section id="dining-experience" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-gold/10">
      {/* SHADOW OVERLAYS */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 luxury-spotlight w-full h-[600px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase block">
            The Dining Table
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream">
            Bespoke Dining <span className="italic font-normal">Sanctuaries</span>
          </h2>
          <p className="text-xs sm:text-sm text-luxury-muted font-light leading-relaxed">
            Reserve more than a plate. Select one of our masterfully engineered spatial suites, each tailored with dedicated acoustics, lighting curves, and custom sommelier rails.
          </p>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: EXPERIENCES LIST SELECTOR BUTTONS */}
          <div className="lg:col-span-5 space-y-4" id="experience-selector-list">
            {DINING_EXPERIENCES.map((exp, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-6 rounded-sm border cursor-pointer transition-all duration-300 relative overflow-hidden focus:outline-none flex flex-col gap-2 ${
                    active
                      ? "bg-luxury-black border-gold/40 shadow-xl"
                      : "bg-luxury-black/30 border-gold/5 opacity-60 hover:opacity-100 hover:border-gold/15"
                  }`}
                  id={`exp-btn-${exp.id}`}
                >
                  {/* Active Slide indicator */}
                  {active && (
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gold" />
                  )}

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-gold/60 font-semibold">
                      0{idx + 1}.
                    </span>
                    <h3 className={`font-display font-bold text-lg ${active ? "text-gold" : "text-luxury-cream"}`}>
                      {exp.title}
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-luxury-muted font-mono leading-none">
                    {exp.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* RIGHT: CINEMATIC ACTIVE TAB PREVIEW */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="out-in">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-luxury-black border border-gold/10 p-6 sm:p-8 rounded-sm shadow-2xl shadow-black/80 space-y-6"
                id={`experience-preview-${currentExp.id}`}
              >
                {/* SUITE HERO BANNER */}
                <div className="aspect-[16/9] w-full rounded-sm overflow-hidden border border-gold/5 relative">
                  <div className="absolute inset-0 bg-black/45 z-10" />
                  <img
                    src={currentExp.image}
                    alt={currentExp.title}
                    className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.1]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                    <span className="px-3 py-1 bg-luxury-black/90 border border-gold/30 text-[9px] font-mono tracking-widest font-semibold text-gold rounded-none uppercase flex items-center gap-1 shadow-md">
                      <Users className="w-3.5 h-3.5 text-gold" />
                      {currentExp.capacity}
                    </span>
                  </div>
                </div>

                {/* DESCRIPTION */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-gold/10 border border-gold/20 rounded-none text-[9px] font-mono uppercase tracking-[0.2em] text-gold">
                      {currentExp.vibe}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed font-light font-sans">
                    {currentExp.description}
                  </p>
                </div>

                {/* SUITE TECHNICAL METRICS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gold/5 pt-6 text-[11px] font-mono">
                  <div className="space-y-1 bg-luxury-dark/50 p-3 rounded-sm border border-gold/5">
                    <span className="text-gold/50 block text-[9px] uppercase tracking-wider">
                      Atmosphere Light
                    </span>
                    <span className="text-luxury-cream block font-medium">
                      {currentMetric.lighting}
                    </span>
                  </div>
                  <div className="space-y-1 bg-luxury-dark/50 p-3 rounded-sm border border-gold/5">
                    <span className="text-gold/50 block text-[9px] uppercase tracking-wider">
                      Decibel Acoustics
                    </span>
                    <span className="text-luxury-cream block font-medium">
                      {currentMetric.acoustics}
                    </span>
                  </div>
                  <div className="space-y-1 bg-luxury-dark/50 p-3 rounded-sm border border-gold/5">
                    <span className="text-gold/50 block text-[9px] uppercase tracking-wider">
                      Live Soundscape
                    </span>
                    <span className="text-luxury-cream block font-medium">
                      {currentMetric.soundscape}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
