import { motion } from "motion/react";
import { CHEF_RECOMMENDATIONS } from "../data";
import { Sparkles, Wine, FlameKindling, Eye } from "lucide-react";

export default function SpecialItems() {
  // Extra detailed profiles to add luxury context to each card
  const flavorProfiles = [
    { notes: "Umami, Rich Meltdown, Smoky Oak", preparation: "72-Hour Chilled Dry Aged" },
    { notes: "Ocean Crisp, Chilled Brine, Velvet Citrus", preparation: "Hand-Dived Chilled Slices" },
    { notes: "Floral Dream, Golden Butter, Caramelized Pop", preparation: "Warm Hot Cascade Plated" },
  ];

  return (
    <section id="chef-selection" className="relative py-24 bg-luxury-black overflow-hidden border-t border-gold/10">
      {/* SHADOW & LIGHT SPOTS */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase block">
            Chef's Royal Selection
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream">
            Masterpieces of the <span className="italic font-normal">Atelier</span>
          </h2>
          <p className="text-xs sm:text-sm text-luxury-muted font-light leading-relaxed">
            Reserved exclusively for epicures of the rare and extraordinary. Taste three of Chef Marcus Sterling’s signature physical art creations.
          </p>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-4" />
        </div>

        {/* SPECIALS CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {CHEF_RECOMMENDATIONS.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className="group bg-luxury-dark border border-gold/10 rounded-sm overflow-hidden flex flex-col justify-between shadow-2xl hover:border-gold/30 hover:shadow-gold/5 transition-all duration-500"
              id={`special-card-${dish.id}`}
            >
              <div>
                {/* IMAGE COMPONENT WITH GOLD FRAME */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-gold/10">
                  <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-black/20 transition-colors duration-500" />
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.1] transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* CHEF SIGNATURE BADGE */}
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1 bg-luxury-black/95 border border-gold text-gold shadow-lg font-mono">
                    <Sparkles className="w-3 h-3 text-gold" />
                    <span className="text-[8px] tracking-[0.2em] uppercase font-medium">
                      Chef Special
                    </span>
                  </div>

                  {/* PRICE TAG OVERLAY */}
                  <div className="absolute bottom-4 right-4 z-20 px-4 py-1.5 bg-luxury-black border border-gold/10 text-gold font-mono text-sm font-bold tracking-widest shadow-md">
                    {dish.price}
                  </div>
                </div>

                {/* DETAILS CONTAINER */}
                <div className="p-8 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono tracking-[0.25em] text-gold uppercase block">
                      {flavorProfiles[idx].preparation}
                    </span>
                    <h3 className="font-display font-bold text-xl text-luxury-cream group-hover:text-gold transition-colors duration-300">
                      {dish.name}
                    </h3>
                    <p className="text-xs text-luxury-muted font-sans font-light leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  {/* FLAVOR STRATA */}
                  <div className="flex flex-wrap gap-2 border-t border-b border-gold/5 py-4">
                    {flavorProfiles[idx].notes.split(", ").map((note, noteIdx) => (
                      <span
                        key={noteIdx}
                        className="px-2.5 py-1 bg-luxury-black text-[9px] font-mono tracking-widest text-luxury-muted uppercase border border-gold/5"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* CARD FOOTER FOR PAIRING */}
              {dish.pairing && (
                <div className="mx-8 mb-8 p-4 bg-luxury-black rounded-sm border border-gold/10 flex items-center gap-3">
                  <div className="p-1.5 bg-gold/5 border border-gold/25 rounded-sm">
                    <Wine className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono uppercase tracking-widest text-luxury-muted block">
                      Sommelier Cellar Match
                    </span>
                    <span className="text-[10px] font-sans font-medium text-luxury-cream block truncate">
                      {dish.pairing}
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
