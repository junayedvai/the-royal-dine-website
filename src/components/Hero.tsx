import { motion } from "motion/react";
import { Sparkles, ArrowDown, ChevronRight, Play } from "lucide-react";

interface HeroProps {
  onReserveClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onReserveClick, onExploreClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black text-luxury-cream pt-20"
    >
      {/* BACKGROUND IMAGE WITH MODY CINEMATIC OVERLAY */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80"
          alt="The Royal Dine Grand Hall"
          className="w-full.h-full object-cover scale-105 filter brightness-[0.25] contrast-[1.1] transition-transform duration-10000"
          style={{ width: "100%", height: "100%" }}
          referrerPolicy="no-referrer"
        />
        {/* Soft Gold-Glow spotlight Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-black/70 z-1" />
        <div className="absolute inset-0 luxury-spotlight z-2" />
      </div>

      {/* AMBIENT GOLD SHIMMER SPOTLIGHTS */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none animate-gold-pulse" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 translate-x-1/2 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none animate-gold-pulse" style={{ animationDelay: "3s" }} />

      {/* ROYAL WATERMARK */}
      <div className="absolute top-24 right-12 text-[150px] md:text-[200px] font-display opacity-[0.02] select-none font-bold tracking-[0.2em] hidden lg:block text-gold pointer-events-none">
        ROYAL
      </div>

      {/* COMPONENT CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* SMALL HEADER TAG */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4"
        >
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-sans font-medium block">
            Welcome to The Royal Dine
          </span>
        </motion.div>

        {/* HERO TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.1] mb-8 text-luxury-cream"
          id="hero-title-header"
        >
          A Symphony of <br />
          <span className="italic text-gold">Flavour & Elegance</span>
        </motion.h1>

        {/* TAGLINE */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 font-sans text-sm sm:text-base md:text-lg text-luxury-cream/70 max-w-2xl mx-auto font-light tracking-wide leading-relaxed"
          id="hero-tagline-text"
        >
          Experience the pinnacle of culinary artistry. Our dining story is woven from the finest seasonal ingredients, world-class hospitality, and a commitment to creating moments that transcend the ordinary.
        </motion.p>

        {/* METRICS SHOWCASE INSIDE HERO */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="grid grid-cols-3 gap-4 max-w-md mx-auto my-10 border-t border-b border-gold/15 py-5"
        >
          <div className="text-center">
            <span className="block text-xl md:text-2xl font-display font-medium text-gold">3 ★★★</span>
            <span className="block text-[8px] font-sans tracking-[0.2em] text-luxury-muted uppercase mt-1">Michelin Guide</span>
          </div>
          <div className="text-center border-l border-r border-gold/15 col-span-1">
            <span className="block text-xl md:text-2xl font-display font-medium text-gold">100%</span>
            <span className="block text-[8px] font-sans tracking-[0.2em] text-luxury-muted uppercase mt-1">Organic Sourced</span>
          </div>
          <div className="text-center">
            <span className="block text-xl md:text-2xl font-display font-medium text-gold">Twelve</span>
            <span className="block text-[8px] font-sans tracking-[0.2em] text-luxury-muted uppercase mt-1">Master Sommeliers</span>
          </div>
        </motion.div>

        {/* ACTION BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onReserveClick}
            className="w-full sm:w-auto px-8 py-3.5 bg-gold text-luxury-black font-sans font-bold text-xs tracking-widest uppercase rounded-none border border-gold hover:bg-transparent hover:text-gold transition-colors duration-300 cursor-pointer shadow-lg"
            id="hero-reserve-cta-btn"
          >
            Reserve Now
          </button>
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent text-luxury-cream font-sans font-bold text-xs tracking-widest uppercase rounded-none border border-white/20 hover:border-gold hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            id="hero-explore-menu-btn"
          >
            Explore Menu
            <ChevronRight className="w-4 h-4 text-gold" />
          </button>
        </motion.div>
      </div>

      {/* PARALLAX SCROLL INDICATOR */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-luxury-muted mb-2">
          Vertical Descent
        </span>
        <motion.button
          onClick={onExploreClick}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border border-gold/30 rounded-full flex items-start justify-center p-1.5 focus:outline-none cursor-pointer"
          id="hero-scroll-btn"
          aria-label="Scroll down"
        >
          <div className="w-1.5 h-1.5 bg-gold rounded-full" />
        </motion.button>
      </div>
    </section>
  );
}
