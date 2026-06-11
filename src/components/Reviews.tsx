import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../data";
import { Testimonial } from "../types";
import { Star, MessageSquareQuote, ShieldAlert, BadgeCheck, PlusCircle } from "lucide-react";

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Testimonial[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: "",
    role: "Cherished Patron",
    comment: "",
    rating: 5,
  });

  const [activeStarHover, setActiveStarHover] = useState<number | null>(null);

  // Initialize from defaults plus any local modifications
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("royal_dine_user_reviews") || "[]");
    setReviewsList([...saved, ...TESTIMONIALS]);
  }, []);

  const handleStarClick = (rating: number) => {
    setNewReview((prev) => ({ ...prev, rating }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({ ...prev, [name]: value }));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) {
      alert("Please offer both your name and dining commentary to finalize your impression.");
      return;
    }

    const reviewToInsert: Testimonial = {
      id: `T-USER-${Math.floor(Math.random() * 10000)}`,
      name: newReview.name,
      role: newReview.role || "Noble Patron",
      comment: newReview.comment,
      rating: newReview.rating,
      date: "Today"
    };

    const updatedUserStored = JSON.parse(localStorage.getItem("royal_dine_user_reviews") || "[]");
    updatedUserStored.unshift(reviewToInsert); // add to top of user additions
    localStorage.setItem("royal_dine_user_reviews", JSON.stringify(updatedUserStored));

    setReviewsList([reviewToInsert, ...reviewsList]);
    setShowAddForm(false);
    setNewReview({
      name: "",
      role: "Cherished Patron",
      comment: "",
      rating: 5,
    });
  };

  return (
    <section id="testimonials" className="relative py-24 bg-luxury-black overflow-hidden border-t border-gold/10">
      {/* SHIMMER GLOW */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase block">
            Guest Impressions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream">
            The Golden <span className="italic font-normal">Ledger</span>
          </h2>
          <p className="text-xs sm:text-sm text-luxury-muted font-light leading-relaxed">
            Read critical scrolls from noble houses. We believe correct hospitality is measured not in stars, but in the memory of the taste.
          </p>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-4" />
        </div>

        {/* REVIEWS SWEEP ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-list-grid">
          {reviewsList.slice(0, 6).map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              key={item.id}
              className="p-8 bg-luxury-dark border border-gold/5 rounded-none hover:border-gold/20 transition-all duration-300 relative flex flex-col justify-between shadow-xl shadow-black/30"
              id={`review-box-${item.id}`}
            >
              {/* QUOTE ICON BACKDROP */}
              <div className="absolute top-4 right-4 opacity-[0.03] pointer-events-none">
                <MessageSquareQuote className="w-24 h-24 text-gold" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* STARS HEADER */}
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-4 h-4 ${
                        starIdx < item.rating ? "text-gold fill-gold" : "text-luxury-muted/30"
                      }`}
                    />
                  ))}
                </div>

                {/* ESSENCE */}
                <p className="text-xs sm:text-sm text-luxury-cream/90 font-sans italic font-light leading-relaxed">
                  "{item.comment}"
                </p>
              </div>

              {/* FOOTER AUTHOR */}
              <div className="border-t border-gold/15 pt-5 mt-6 flex items-center justify-between z-10">
                <div>
                  <h4 className="font-display font-semibold text-sm text-gold">
                    {item.name}
                  </h4>
                  <span className="text-[10px] font-mono tracking-wider text-luxury-muted uppercase">
                    {item.role}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-gold/30">
                  <BadgeCheck className="w-4.5 h-4.5" />
                  <span className="text-[8px] font-mono tracking-widest uppercase">Verified Visit</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* CTA TO TRIGGER USER ADD REVEWER IMPRESSION */}
        <div className="mt-16 flex flex-col items-center justify-center space-y-8">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-6 py-3 bg-transparent border border-gold/30 hover:border-gold text-gold font-sans font-bold text-xs tracking-widest uppercase rounded-none transition-all duration-300 flex items-center gap-2 cursor-pointer"
            id="leave-impression-toggle-btn"
          >
            <PlusCircle className="w-4 h-4" />
            {showAddForm ? "Conclude Entry" : "Engrave Your Impression"}
          </button>

          {/* DYNAMIC EXPANSION FORM PANEL */}
          <AnimatePresence>
            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-xl bg-luxury-dark border border-gold/15 p-6 sm:p-8 rounded-none shadow-2xl relative overflow-hidden"
                id="leave-impression-drawer"
              >
                <form onSubmit={handleReviewSubmit} className="space-y-6 text-left">
                  <h3 className="font-display font-bold text-base text-gold uppercase tracking-widest border-b border-gold/10 pb-3">
                    Engrave Impression
                  </h3>

                  {/* INTERACTIVE GOLD STARS RATINGS */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono tracking-widest uppercase text-luxury-muted">
                      Assign Quality Tier (Stars)
                    </span>
                    <div className="flex gap-2">
                      {Array.from({ length: 5 }).map((_, starIdx) => {
                        const starNum = starIdx + 1;
                        const hoverActive = activeStarHover !== null ? starNum <= activeStarHover : false;
                        const clickActive = starNum <= newReview.rating;
                        const isGold = activeStarHover !== null ? hoverActive : clickActive;
                        return (
                          <button
                            type="button"
                            key={starIdx}
                            onMouseEnter={() => setActiveStarHover(starNum)}
                            onMouseLeave={() => setActiveStarHover(null)}
                            onClick={() => handleStarClick(starNum)}
                            className="p-1 text-luxury-muted/20 hover:text-gold transition-colors duration-200 cursor-pointer focus:outline-none"
                            id={`add-review-star-${starNum}`}
                          >
                            <Star
                              className={`w-6 h-6 ${
                                isGold ? "text-gold fill-gold" : "text-luxury-muted/30"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* DETAILS ROWS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-luxury-muted">
                        Noble Guest Name
                      </span>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="E.g., Lady Victoria"
                        value={newReview.name}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold py-2 px-0 text-xs text-luxury-cream outline-none rounded-none transition-colors duration-300"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[10px] tracking-widest uppercase text-gold">
                        Position / Affiliation
                      </span>
                      <input
                        type="text"
                        name="role"
                        placeholder="E.g., Gastronomist"
                        value={newReview.role}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold py-2 px-0 text-xs text-luxury-cream outline-none rounded-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] tracking-widest uppercase text-gold">
                      Your Sincere Dining Ledger Commentary
                    </span>
                    <textarea
                      name="comment"
                      required
                      rows={3}
                      placeholder="Share your absolute sensory highlights of the gourmet culinary journey..."
                      value={newReview.comment}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold py-2 px-0 text-xs text-luxury-cream outline-none rounded-none resize-none font-sans transition-colors duration-300"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-white/5 border border-[#c5a05933] text-gold font-sans font-semibold text-[10px] tracking-[0.25em] uppercase rounded-none hover:border-gold hover:bg-gold hover:text-luxury-black transition-colors duration-300 cursor-pointer"
                  >
                    Engrave Impression Receipt
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
