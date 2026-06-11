import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_ITEMS } from "../data";
import { Eye, X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | "culinary" | "ambience" | "curations">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters: { label: string; value: typeof filter }[] = [
    { label: "All Assets", value: "all" },
    { label: "The Culinary Art", value: "culinary" },
    { label: "The Palace Ambience", value: "ambience" },
    { label: "Sommelier Curations", value: "curations" },
  ];

  const filteredItems = filter === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-gold/10">
      {/* SHADOW ELEMENTS */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase block">
            Taste & Ambience
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream">
            The Palace <span className="italic font-normal">Gallery</span>
          </h2>
          <p className="text-xs sm:text-sm text-luxury-muted font-light leading-relaxed">
            Peruse the visual archives of The Royal Dine. Captured moments of artisan culinary plates, candlelit evenings, and master sommelier decants.
          </p>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-4" />
        </div>

        {/* GALLERIES FILTER */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-5 py-2.5 rounded-none text-xs font-mono tracking-widest uppercase border cursor-pointer focus:outline-none transition-all duration-300 ${
                filter === f.value
                  ? "bg-gold text-luxury-black font-semibold border-gold"
                  : "bg-luxury-black/40 border-gold/10 text-luxury-muted hover:text-gold hover:border-gold/25"
              }`}
              id={`filter-${f.value}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* MOSAIC IMAGE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-image-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative cursor-pointer aspect-video sm:aspect-square lg:aspect-[4/3] rounded-sm overflow-hidden border border-gold/10 hover:border-gold/30 shadow-xl transition-all duration-300"
                id={`gallery-item-${item.id}`}
              >
                {/* IMAGE COVER */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* GLOOM LUXURY HOVER PREVIEW PANEL */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10" />
                
                <div className="absolute inset-0 flex items-center justify-center translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                  <div className="p-3 bg-luxury-black/90 border border-gold rounded-none text-gold transition-transform hover:scale-110 shadow-lg">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-6 z-20 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[9px] font-mono tracking-widest text-gold uppercase block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-display font-bold text-sm text-luxury-cream">
                    {item.title}
                  </h3>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* FULLSCREEN LIGHTBOX PORTAL CONTROL */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-luxury-black/98 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-8"
              id="gallery-lightbox-overlay"
              style={{ margin: 0 }}
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-3 bg-luxury-dark/90 border border-gold/25 rounded-none text-gold hover:text-gold-light focus:outline-none cursor-pointer scale-95"
                id="lightbox-close"
                aria-label="Close portal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* NAV PREVIOUS */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3.5 bg-luxury-dark/90 border border-gold/25 rounded-none text-gold hover:text-gold-light focus:outline-none cursor-pointer hidden sm:block"
                id="lightbox-prev"
                aria-label="Previous frame"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* ACTIVE IMAGE CONTAINER */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl w-full flex flex-col items-center gap-4"
              >
                <div className="border border-gold/40 p-[3px] bg-luxury-dark rounded-sm overflow-hidden shadow-2xl relative max-h-[70vh] flex items-center">
                  <img
                    src={filteredItems[lightboxIndex].image}
                    alt={filteredItems[lightboxIndex].title}
                    className="max-h-[60vh] max-w-full object-contain filter brightness-[0.9] contrast-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="text-center space-y-1 mt-2">
                  <span className="text-[9px] font-mono tracking-[0.25em] text-gold uppercase block">
                    Category: {filteredItems[lightboxIndex].category}
                  </span>
                  <h3 className="font-display text-lg font-bold text-luxury-cream">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                  <span className="text-[10px] font-mono text-luxury-muted block">
                    Frame {lightboxIndex + 1} of {filteredItems.length}
                  </span>
                </div>
              </motion.div>

              {/* NAV NEXT */}
              <button
                onClick={handleNext}
                className="absolute right-4 p-3.5 bg-luxury-dark/90 border border-gold/25 rounded-none text-gold hover:text-gold-light focus:outline-none cursor-pointer hidden sm:block"
                id="lightbox-next"
                aria-label="Next frame"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* SWIPE NAVIGATION AID FOR MOBILE */}
              <div className="absolute bottom-6 flex gap-8 sm:hidden">
                <button
                  onClick={handlePrev}
                  className="px-4 py-2 bg-luxury-dark border border-gold/20 rounded-none text-gold text-xs font-mono"
                >
                  Prev
                </button>
                <button
                  onClick={handleNext}
                  className="px-4 py-2 bg-luxury-dark border border-gold/20 rounded-none text-gold text-xs font-mono"
                >
                  Next
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
