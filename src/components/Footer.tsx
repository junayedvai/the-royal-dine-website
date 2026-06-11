import { Crown, Instagram, Facebook, Youtube, Share2, Heart, Award } from "lucide-react";

export default function Footer() {
  const socialIcons = [
    { icon: <Instagram className="w-4 h-4" />, href: "#", name: "Instagram" },
    { icon: <Facebook className="w-4 h-4" />, href: "#", name: "Facebook" },
    { icon: <Youtube className="w-4 h-4" />, href: "#", name: "Youtube" },
    { icon: <Share2 className="w-4 h-4" />, href: "#", name: "Club" }
  ];

  const handleLinkClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer id="the-final-taste" className="relative bg-luxury-black border-t border-gold/15 py-16 overflow-hidden">
      
      {/* SHADOW BASE */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-gold/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* UPPER ROW COLUMN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-gold/10">
          
          {/* BRAND COL */}
          <div className="space-y-5">
            <button
              onClick={() => handleLinkClick("hero")}
              className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
              id="footer-logo-btn"
            >
              <Crown className="w-7 h-7 text-gold" />
              <div>
                <span className="font-display font-bold text-lg tracking-[0.2em] text-gold glow-text-gold uppercase block">
                  The Royal Dine
                </span>
                <span className="text-[9px] font-mono tracking-[0.3em] uppercase block text-luxury-muted -mt-1">
                  L'Art de Gastronomy
                </span>
              </div>
            </button>
            <p className="text-[11px] text-luxury-muted font-sans font-light leading-relaxed">
              An immersive fine dining sanctuary dedicated to Michelin-starred sensory transport, hand-crafted local terroirs, and silent acoustics.
            </p>
            {/* Michelin stars graphic in footer */}
            <div className="flex gap-1 items-center text-gold">
              <Award className="w-4 h-4" />
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] font-semibold">
                3 Michelin Stars laureated
              </span>
            </div>
          </div>

          {/* INDICES LINK COL */}
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] tracking-widest text-gold uppercase font-bold">
              Explore Indices
            </h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { label: "Our Story Room", id: "story" },
                { label: "Signature Plates", id: "signature-plates" },
                { label: "Atelier Custom Specials", id: "chef-selection" },
                { label: "The Seating Table", id: "dining-experience" },
              ].map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(link.id)}
                  className="font-sans text-xs text-luxury-cream/70 hover:text-gold text-left cursor-pointer transition-colors focus:outline-none w-fit block"
                  id={`footer-link-${idx}`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* SECONDARY LINK COL */}
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] tracking-widest text-gold uppercase font-bold">
              Noble Ingress
            </h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { label: "The Palace Gallery", id: "gallery" },
                { label: "Guest Impressions Reviews", id: "testimonials" },
                { label: "Book Your Royal Seat", id: "reservation" },
                { label: "Palace Directions", id: "location" }
              ].map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(link.id)}
                  className="font-sans text-xs text-luxury-cream/70 hover:text-gold text-left cursor-pointer transition-colors focus:outline-none w-fit block"
                  id={`footer-secondary-link-${idx}`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* CONTACT CONCIERGE INFO COL */}
          <div className="space-y-4 text-xs font-sans">
            <h4 className="font-mono text-[10px] tracking-widest text-gold uppercase font-bold">
              The Concierge Desk
            </h4>
            <p className="text-luxury-cream/80 leading-relaxed font-light">
              742 Royal Boulevard, Belgravia, <br />
              London, SW1X 8HY, United Kingdom
            </p>
            <div className="space-y-1.5 font-mono text-[11px] text-gold-light">
              <span className="block">Concierge: +44 20 7946 0885</span>
              <span className="block text-luxury-muted">Inquire: concierge@theroyaldine.com</span>
            </div>
            {/* SOCIAL SHARES */}
            <div className="flex gap-2.5 pt-1.5">
              {socialIcons.map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.href}
                  className="p-2.5 bg-luxury-dark hover:bg-gold hover:text-luxury-black text-gold/80 border border-gold/15 rounded-none transition-all duration-300 shadow-md"
                  id={`footer-social-btn-${idx}`}
                  aria-label={soc.name}
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* BOTTOM METRIC & COPYRIGHT */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] font-mono text-luxury-muted">
          <span>
            © 2026 The Royal Dine Palace Ltd. All rights of culinary execution reserved.
          </span>
          <div className="flex items-center gap-1.5">
            <span>Crafted with meticulous</span>
            <Heart className="w-3.5 h-3.5 text-gold shrink-0 animate-pulse fill-gold/20" />
            <span>for noble dining.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
