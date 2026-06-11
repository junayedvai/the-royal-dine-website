import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Crown, Menu, X, CalendarDays, Compass } from "lucide-react";

interface NavbarProps {
  onReserveClick: () => void;
}

export default function Navbar({ onReserveClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active link tracker on scroll
      const sections = [
        "hero",
        "story",
        "signature-plates",
        "chef-selection",
        "dining-experience",
        "reservation",
        "gallery",
        "testimonials",
        "location",
      ];

      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Palace", id: "hero" },
    { label: "Story", id: "story" },
    { label: "Menu", id: "signature-plates" },
    { label: "Chef's Choice", id: "chef-selection" },
    { label: "The Table", id: "dining-experience" },
    { label: "Gallery", id: "gallery" },
    { label: "Impressions", id: "testimonials" },
    { label: "Visit", id: "location" },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled
            ? "bg-luxury-black/95 backdrop-blur-md border-gold/10 py-3 shadow-xl shadow-black/40"
            : "bg-gradient-to-b from-black/80 to-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* LOGO */}
          <button
            onClick={() => handleLinkClick("hero")}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
            id="navbar-logo-btn"
          >
            <Crown className="w-5 h-5 text-gold group-hover:scale-110 transition-transform duration-300" />
            <div className="text-left">
              <span className="font-display font-bold text-lg tracking-[0.3em] text-gold glow-text-gold uppercase block">
                The Royal Dine
              </span>
              <span className="text-[9px] font-sans tracking-[0.5em] uppercase block text-luxury-muted -mt-1">
                L'Art de Gastronomy
              </span>
            </div>
          </button>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`font-sans text-[11px] tracking-[0.2em] uppercase cursor-pointer transition-all duration-300 relative py-2 ${
                  activeSection === link.id
                    ? "text-gold font-medium"
                    : "text-luxury-cream/60 hover:text-luxury-cream"
                }`}
                id={`navlink-${link.id}`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* RESERVATION CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onReserveClick}
              className="flex items-center gap-2 px-6 py-2 border border-gold text-gold font-sans font-medium text-[10px] tracking-widest uppercase hover:bg-gold hover:text-luxury-black transition-colors duration-300 shadow-md cursor-pointer"
              id="desktop-navbar-booking-btn"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              Book Table
            </button>
          </div>

          {/* MOBILE HAMBURGER BUTTON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gold hover:text-gold-light focus:outline-none cursor-pointer"
            id="mobile-hamburger-btn"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[70px] bg-luxury-black border-b border-gold/10 z-40 lg:hidden shadow-2xl py-6"
            id="mobile-drawer-menu"
          >
            <div className="flex flex-col items-center gap-5 px-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`font-sans text-xs tracking-widest uppercase py-1.5 w-full text-center transition-colors ${
                    activeSection === link.id
                      ? "text-gold font-semibold bg-luxury-charcoal/50 rounded-sm"
                      : "text-luxury-cream/70 hover:text-gold"
                  }`}
                  id={`mobile-navlink-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
              <div className="w-full h-[1px] bg-gold/10 my-1" />
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onReserveClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gold text-luxury-black font-sans font-bold text-xs tracking-widest uppercase rounded-sm border border-gold hover:bg-transparent hover:text-gold transition-all duration-300"
                id="mobile-drawer-booking-btn"
              >
                <CalendarDays className="w-4 h-4" />
                Reserve Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
