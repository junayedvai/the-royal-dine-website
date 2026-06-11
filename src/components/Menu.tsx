import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MENU_ITEMS } from "../data";
import { FoodCategory } from "../types";
import { Sparkles, Wine, FlameKindling, Info } from "lucide-react";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<FoodCategory>("starters");

  const categories: { label: string; value: FoodCategory }[] = [
    { label: "Starters", value: "starters" },
    { label: "Main Course", value: "mains" },
    { label: "Desserts", value: "desserts" },
    { label: "Drinks", value: "drinks" },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="signature-plates" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-gold/10">
      {/* SHIMMER LIGHTS */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase block">
            Signature Plates
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream">
            The Culinary <span className="italic font-normal">Symphony</span>
          </h2>
          <p className="text-xs sm:text-sm text-luxury-muted font-light leading-relaxed">
            Savor the exquisite legacy of our seasonal menu. Each creation is designed around estate ingredients and paired perfectly with legendary reserve crus.
          </p>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-4" />
        </div>

        {/* LUXURY SLIDING CATEGORY TABS */}
        <div className="flex justify-center mb-16 px-4">
          <div className="flex border-b border-gold/15 pb-px gap-4 sm:gap-8 max-w-full overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const active = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`relative px-4 py-3 text-[10px] sm:text-xs font-sans tracking-[0.25em] uppercase cursor-pointer transition-colors duration-300 focus:outline-none whitespace-nowrap ${
                    active ? "text-gold font-medium" : "text-luxury-cream/40 hover:text-gold"
                  }`}
                  id={`tab-${cat.value}`}
                >
                  {active && (
                    <motion.div
                      layoutId="activeCategoryBg"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold z-0"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MENU CARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12" id="menu-items-grid">
          <AnimatePresence mode="out-in">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col sm:flex-row gap-6 p-6 bg-luxury-black/40 border border-gold/5 rounded-sm hover:border-gold/25 hover:bg-luxury-black/80 transition-all duration-300 flex-1 relative overflow-hidden shadow-lg shadow-black/20"
                id={`menu-card-${item.id}`}
              >
                {/* AMBIENT BACKGROUND GLOW */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* FOOD CARD THUMBNAIL */}
                <div className="w-full sm:w-28 h-28 shrink-0 relative overflow-hidden rounded-sm border border-gold/15">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 filter brightness-[0.85] contrast-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                  {item.isChefRecommendation && (
                    <div className="absolute top-1 left-1 bg-gold px-1.5 py-0.5 rounded-[2px] shadow-md">
                      <Sparkles className="w-2.5 h-2.5 text-luxury-black" />
                    </div>
                  )}
                </div>

                {/* DETAILS COMPONENT */}
                <div className="flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display font-bold text-base sm:text-lg text-luxury-cream group-hover:text-gold transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="font-mono text-base font-bold text-gold shrink-0">
                        {item.price}
                      </span>
                    </div>

                    <p className="text-xs text-luxury-muted font-sans font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* PREMIUM EXTRA DETAIL: PAIRING */}
                  {item.pairing && (
                    <div className="flex items-center gap-2 border-t border-gold/5 pt-2.5 text-[10px] text-gold/80 font-sans italic tracking-wide">
                      <Wine className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span className="truncate">{item.pairing}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* SOMMELIER FOOTNOTE */}
        <div className="mt-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-luxury-black/30 px-5 py-3 border border-gold/15 rounded-full text-[11px] text-luxury-muted max-w-xl mx-auto"
          >
            <Info className="w-4 h-4 text-gold shrink-0 animate-pulse" />
            <span>
              All ingredients are organic, biodynamic, and sourced locally on demand. Please advise your server of any dietary tolerances.
            </span>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
