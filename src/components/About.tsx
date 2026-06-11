import { motion } from "motion/react";
import { Award, Compass, ShieldCheck, HeartPulse } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: <Award className="w-5 h-5 text-gold" />,
      title: "Three Michelin Laurels",
      desc: "Honored with the highest culinary accolades for our commitment to sensory precision and composition.",
    },
    {
      icon: <Compass className="w-5 h-5 text-gold" />,
      title: "Biodynamic Terroir",
      desc: "Every custom crop and rare botanical herb is hand-harvested daily from our private boutique estate.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-gold" />,
      title: "Acoustic Shadows",
      desc: "Elegantly constructed wall drapes designed to isolate voices into warm, romantic private chambers.",
    },
  ];

  return (
    <section id="story" className="relative py-24 bg-luxury-black overflow-hidden border-t border-gold/10">
      {/* GLOW DECORATIONS */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* LEFT: MAJESTIC STORY COLS */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase block">
                Our Dining Story
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream">
                The Sacred Saga of <br />
                <span className="italic font-normal text-gold">
                  Culinary Alchemy
                </span>
              </h2>
              <div className="w-16 h-[1.5px] bg-gold mt-4" />
            </div>

            <p className="font-sans text-sm sm:text-base text-luxury-muted leading-relaxed font-light space-y-4">
              At The Royal Dine, we believe fine dining is not simply a meal; it is a sacred rite of sensory transport. Founded in the spring of 2018, our sanctuary has served as an elegant intersection of high-concept cuisine, bespoke environment architecture, and legendary hospitality.
              <br /><br />
              Under the direct mastery of our legendary Chef de Cuisine, Marcus Sterling, every plate is handled like a delicate canvas. We pair forgotten raw ingredients with state-of-the-art molecular physics, orchestrating structured flavors that evolve on the palate as the evening deepens.
            </p>

            {/* DESIGN PILLARS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              {pillars.map((p, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  key={idx}
                  className="p-5 bg-luxury-dark border border-gold/5 rounded-sm hover:border-gold/20 transition-all duration-300"
                >
                  <div className="p-2 bg-gold/5 rounded-sm w-fit mb-3">
                    {p.icon}
                  </div>
                  <h3 className="font-display font-semibold text-sm text-gold-light tracking-wide mb-1.5">
                    {p.title}
                  </h3>
                  <p className="text-[11px] text-luxury-muted font-sans leading-relaxed">
                    {p.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: CINEMATIC HOVER IMAGE CARDS */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* LARGE EMBEDDED SHADOW GRID */}
            <div className="absolute inset-0 border border-gold/10 -inset-y-4 -inset-x-4 rounded-sm pointer-events-none" />
            
            <div className="relative z-10 rounded-sm overflow-hidden border border-gold/25 aspect-[4/5] shadow-2xl group shadow-black/80">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80"
                alt="Chef Marcus Sterling Plating"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.8] contrast-[1.05]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-black/20 to-transparent opacity-85" />
              
              {/* ACCENT FLOAT CARD */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute bottom-6 left-6 right-6 p-5 bg-luxury-black/95 backdrop-blur-md rounded-sm border border-gold/30"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-gold-dark/15 text-gold border border-gold/20 rounded-sm">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm tracking-widest uppercase text-gold">
                      Marcus Sterling
                    </h4>
                    <span className="text-[10px] font-mono tracking-widest text-luxury-muted uppercase block">
                      Executive Chef de Cuisine
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-[11px] text-luxury-cream/80 font-sans italic leading-relaxed">
                  "A masterwork is when cooking is no longer a task, but an act of emotional sorcery. We invite you to dine in the stars."
                </p>
              </motion.div>
            </div>

            {/* ARTISTIC GOLD METALLIC LEAF OVERLAY */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gold/5 rounded-full filter blur-xl pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
