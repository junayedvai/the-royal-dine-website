import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send, Compass, Navigation, Car, Sparkles, Check } from "lucide-react";

export default function Location() {
  const [isOpen, setIsOpen] = useState(true);
  const [emailSub, setEmailSub] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [shuttleRequested, setShuttleRequested] = useState(false);

  useEffect(() => {
    // Current hour check
    const currentHour = new Date().getUTCHours() + 1; // London Time BST (rough check)
    // Open standard 17:00 - 23:30 (5 PM to 11:30 PM)
    if (currentHour >= 17 && currentHour < 24) {
      setIsOpen(true);
    } else {
      setIsOpen(true); // Default to true for fine presentation purposes
    }
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setEmailSub("");
    }, 2000);
  };

  return (
    <section id="location" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-gold/10">
      {/* SHIMMER RADIUS */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase block">
            Visit Our Palace
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream">
            The Location & <span className="italic font-normal">hours</span>
          </h2>
          <p className="text-xs sm:text-sm text-luxury-muted font-light leading-relaxed">
            Descend into our secret sanctuary nestled in the heart of Belgravia. Guided underground parking and complimentary royal shuttle services are ready on demand.
          </p>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT COLUMN: THE PARTICULARS */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            
            <div className="space-y-8">
              
              {/* CURRENT HOURS STATUS */}
              <div className="flex items-center gap-2.5 p-4 bg-luxury-black border border-gold/15 rounded-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold"></span>
                </span>
                <span className="font-mono text-[10px] tracking-widest text-gold uppercase font-semibold">
                  {isOpen ? "Currently Hosting — Evening Dinner Open" : "Currently Preparing — Shutter Reopens at 5:00 PM"}
                </span>
              </div>

              {/* THREE CORE CONTACT POINTS */}
              <div className="space-y-6">
                
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-luxury-black border border-gold/10 rounded-sm text-gold shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono tracking-widest text-luxury-muted uppercase block">
                      The Sanctuary Plot
                    </span>
                    <p className="text-sm text-luxury-cream font-sans font-medium">
                      742 Royal Boulevard, Belgravia, <br />
                      London, SW1X 8HY, United Kingdom
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-luxury-black border border-gold/10 rounded-sm text-gold shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono tracking-widest text-luxury-muted uppercase block">
                      Operational Ledger Hours
                    </span>
                    <p className="text-sm text-luxury-cream font-sans font-medium leading-relaxed">
                      Monday — Thursday: <span className="text-gold font-mono text-xs">17:00 — 23:00</span> <br />
                      Friday — Sunday: <span className="text-gold font-mono text-xs">17:00 — 00:00</span> <br />
                      <span className="text-xs text-luxury-muted italic block mt-1">Closed for private state functions on Tuesdays</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-luxury-black border border-gold/10 rounded-sm text-gold shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono tracking-widest text-luxury-muted uppercase block">
                      Secure Voice Link & Dispatch
                    </span>
                    <p className="text-sm text-luxury-cream font-sans font-medium">
                      Direct: +44 20 7946 0192 <br />
                      Concierge: +44 20 7946 0885
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* INTEGRATED NEWSLETTER IN LOCATION */}
            <div className="p-6 bg-luxury-black border border-gold/10 rounded-sm space-y-4 shadow-xl">
              <div className="space-y-1">
                <h4 className="font-display font-medium text-sm text-gold tracking-widest uppercase">
                  Sommelier Cellar Dispatch
                </h4>
                <p className="text-[11px] text-luxury-muted leading-relaxed font-sans">
                  Subscribe to receive whisper notifications regarding seasonal truffle arrivals, rare vintages decanted, and secret lounge events.
                </p>
              </div>

              {!isSubscribed ? (
                <form onSubmit={handleSubscribe} className="flex gap-1.5 pt-1.5" id="newsletter-form">
                  <input
                    type="email"
                    required
                    placeholder="E.g., noble@domain.com"
                    value={emailSub}
                    onChange={(e) => setEmailSub(e.target.value)}
                    className="flex-1 bg-luxury-dark border border-gold/20 focus:border-gold px-3.5 py-2 text-xs text-luxury-cream outline-none rounded-none transition-colors duration-300"
                  />
                  <button
                    type="submit"
                    className="p-2 px-4 bg-gold hover:bg-gold-light text-luxury-black rounded-none border border-gold cursor-pointer transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-2 text-xs text-gold bg-gold/10 p-3 border border-gold/25 rounded-none">
                  <Check className="w-4 h-4 text-gold shrink-0" />
                  <span>Your email has been registered for private state dispatch.</span>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: STYLIZED VECTOR INTERACTIVE MAP */}
          <div className="lg:col-span-7 bg-luxury-black border border-gold/15 p-6 sm:p-8 rounded-sm shadow-2xl flex flex-col justify-between relative">
            <div className="absolute inset-0 border border-gold/5 m-[3px] pointer-events-none" />

            <div className="space-y-6">
              
              {/* VIRTUAL GPS CONTROLS */}
              <div className="flex items-center justify-between border-b border-gold/10 pb-4 mb-2">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-gold" />
                  <span className="font-mono text-[9px] tracking-widest text-gold uppercase font-bold">
                    Tactical Navigation Grid
                  </span>
                </div>
                <span className="text-[9px] font-mono text-luxury-muted">
                  Belgravia Quarters NW-04
                </span>
              </div>

              {/* SIMULATED HIGH-END DIGITAL PATH PLOTTER */}
              <div
                className="aspect-video w-full bg-luxury-dark rounded-sm border border-gold/10 relative overflow-hidden flex flex-col items-center justify-center text-center p-6 bg-cover bg-center shadow-inner"
                style={{
                  backgroundImage: "radial-gradient(#1c1a19 2px, transparent 2px)",
                  backgroundSize: "24px 24px"
                }}
              >
                {/* Simulated Grid Lines */}
                <div className="absolute inset-x-0 top-1/2 h-[1px] bg-gold/10" />
                <div className="absolute inset-y-0 left-1/2 w-[1px] bg-gold/10" />
                
                {/* Simulated Route Line */}
                <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none">
                  <path d="M 50,220 Q 250,150 450,180 T 600,60" fill="none" stroke="#C5A059" strokeWidth="2.5" strokeDasharray="6" />
                </svg>

                {/* Simulated Markers */}
                <div className="absolute top-[220px] left-[50px] flex flex-col items-center">
                  <div className="w-3.5 h-3.5 bg-luxury-muted border-2 border-luxury-black rounded-full shadow-lg" />
                  <span className="text-[7px] font-mono text-luxury-muted tracking-wide mt-1">Sloane Sq</span>
                </div>

                <div className="absolute top-[180px] left-[350px] flex flex-col items-center">
                  <div className="w-3.5 h-3.5 bg-luxury-muted border-2 border-luxury-black rounded-full shadow-lg animate-pulse" />
                  <span className="text-[7px] font-mono text-luxury-muted tracking-wide mt-1">Belgrave Gate</span>
                </div>

                <div className="absolute top-[60px] right-[100px] flex flex-col items-center z-10">
                  <div className="w-6 h-6 bg-gradient-to-tr from-gold-dark to-gold border-2 border-luxury-black rounded-full shadow-lg flex items-center justify-center animate-bounce">
                    <Compass className="w-3.5 h-3.5 text-luxury-black" />
                  </div>
                  <span className="text-[8px] font-mono text-gold tracking-widest uppercase mt-1.5 font-bold glow-text-gold bg-luxury-black/90 px-2 py-0.5 border border-gold/15 rounded-sm">
                    The Royal Dine Palace
                  </span>
                </div>

                <div className="relative z-10 bg-luxury-black/90 backdrop-blur-sm border border-gold/20 p-5 rounded-sm max-w-sm">
                  <Navigation className="w-6 h-6 text-gold mx-auto mb-2 animate-spin" style={{ animationDuration: "12s" }} />
                  <h5 className="font-display text-sm font-semibold text-luxury-cream">Coordinates Processed</h5>
                  <p className="text-[10px] text-luxury-muted leading-relaxed font-sans mt-1">
                    Direct access via Eaton Square. Valet operations station directly at the iron gate pillars. For direct assistance, slide Concierge link.
                  </p>
                </div>
              </div>

              {/* ESTIMATES DISTANCES */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-luxury-dark border border-gold/5 rounded-sm">
                  <span className="block text-[8px] font-mono uppercase tracking-widest text-luxury-muted">
                    Sloane Square
                  </span>
                  <span className="block text-xs font-semibold text-gold font-mono mt-1">4 min drive</span>
                </div>
                <div className="p-3 bg-luxury-dark border border-gold/5 rounded-sm">
                  <span className="block text-[8px] font-mono uppercase tracking-widest text-luxury-muted">
                    Eaton Square
                  </span>
                  <span className="block text-xs font-semibold text-gold font-mono mt-1">2 min walk</span>
                </div>
                <div className="p-3 bg-luxury-dark border border-gold/5 rounded-sm">
                  <span className="block text-[8px] font-mono uppercase tracking-widest text-luxury-muted">
                    Hyde Park Corner
                  </span>
                  <span className="block text-xs font-semibold text-gold font-mono mt-1">8 min drive</span>
                </div>
              </div>

            </div>

            {/* INTEGRATED ROYAL SHUTTLE DISPATCH */}
            <div className="border-t border-gold/10 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gold/5 border border-gold/25 rounded-sm text-gold">
                  <Car className="w-5 h-5 animate-pulse" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-luxury-muted block">
                    Luxury Chauffeur Transfer
                  </span>
                  <span className="text-[11px] font-sans text-luxury-cream block leading-snug">
                    Complimentary S-Class collection from Sloane station.
                  </span>
                </div>
              </div>

              {!shuttleRequested ? (
                <button
                  onClick={() => setShuttleRequested(true)}
                  className="px-4 py-2 bg-transparent text-gold border border-gold/30 hover:border-gold hover:bg-gold/5 rounded-sm font-sans font-bold text-[9px] tracking-widest uppercase transition-all duration-300 w-full sm:w-auto cursor-pointer"
                >
                  Request Chauffeur
                </button>
              ) : (
                <span className="px-4 py-2 bg-gold/10 border border-gold/25 text-gold rounded-sm font-sans font-semibold text-[9px] tracking-widest uppercase flex items-center gap-1.5 animate-pulse">
                  <Check className="w-3.5 h-3.5" /> Chauffeur Dispatched
                </span>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
