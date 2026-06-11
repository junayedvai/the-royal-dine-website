/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import SpecialItems from "./components/SpecialItems";
import DiningExperience from "./components/DiningExperience";
import Reservation from "./components/Reservation";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  // Navigation helper for smooth off-setting across simple target queries
  const handleScrollToSection = (id: string) => {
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
    <div className="bg-luxury-black text-luxury-cream min-h-screen selection:bg-gold selection:text-luxury-black overflow-x-hidden antialiased">
      {/* 1. Glassmorphic Luxury Navigation */}
      <Navbar onReserveClick={() => handleScrollToSection("reservation")} />

      {/* 2. Full-Screen Cinematic Hero */}
      <Hero
        onReserveClick={() => handleScrollToSection("reservation")}
        onExploreClick={() => handleScrollToSection("signature-plates")}
      />

      {/* 3. "Our Dining Story" Brand Story */}
      <About />

      {/* 4. "Signature Plates" Menu Cards Grid */}
      <Menu />

      {/* 5. "Chef’s Royal Selection" Recommended Masterpieces */}
      <SpecialItems />

      {/* 6. "The Dining Table" Ambience Exploration Suite */}
      <DiningExperience />

      {/* 7. "Book Your Royal Seat" Interactive Passport Booking Form */}
      <Reservation />

      {/* 8. "Taste & Ambience" Mosaic Image Gallery with Lightbox */}
      <Gallery />

      {/* 9. "Guest Impressions" Rated Testimonials Log & Review Submission */}
      <Reviews />

      {/* 10. "Visit Our Palace" Address, Dynamic Status Indicator, & Routing Map */}
      <Location />

      {/* 11. "The Final Taste" Logo & Global Sitemap Footer */}
      <Footer />
    </div>
  );
}
