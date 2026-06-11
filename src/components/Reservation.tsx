import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ReservationData } from "../types";
import { CalendarDays, Clock, Users, FileText, CheckCircle2, Ticket, Sparkles, X, ChevronRight } from "lucide-react";

export default function Reservation() {
  const [formData, setFormData] = useState<ReservationData>({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "19:00",
    guests: 2,
    specialRequest: ""
  });

  const [seatingPref, setSeatingPref] = useState("Velvet Alcove Booth");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketDetails, setTicketDetails] = useState<any | null>(null);

  // Auto populate a tomorrow date for luxury default aesthetics
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const day = String(tomorrow.getDate()).padStart(2, "0");
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const year = tomorrow.getFullYear();
    setFormData((prev) => ({ ...prev, date: `${year}-${month}-${day}` }));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGuestChange = (num: number) => {
    setFormData((prev) => ({ ...prev, guests: num }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.date) {
      alert("Please ensure your name, contact telephone, email details and date are elegantly provided.");
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury processing delay
    setTimeout(() => {
      // Create a persistent reservation record
      const uniqueSeatCode = `${seatingPref.split(" ")[0].toUpperCase()}-${Math.floor(Math.random() * 8 + 10)}`;
      const reservationReceipt = {
        ...formData,
        seatingPref,
        seatCode: uniqueSeatCode,
        id: `R-${Math.floor(Math.random() * 90000 + 10000)}`,
        bookedAt: new Date().toLocaleString()
      };

      // Store in localStorage
      const existing = JSON.parse(localStorage.getItem("royal_dine_bookings") || "[]");
      existing.push(reservationReceipt);
      localStorage.setItem("royal_dine_bookings", JSON.stringify(existing));

      setTicketDetails(reservationReceipt);
      setIsSubmitting(false);
    }, 1500);
  };

  const clearReceipt = () => {
    setTicketDetails(null);
    setFormData({
      name: "",
      phone: "",
      email: "",
      date: new Date().toISOString().split("T")[0],
      time: "19:00",
      guests: 2,
      specialRequest: ""
    });
  };

  const timeSlots = [
    "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"
  ];

  return (
    <section id="reservation" className="relative py-24 bg-luxury-black overflow-hidden border-t border-gold/10">
      {/* SHIMMERING BACKGROUND */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase block">
            Book Your Royal Seat
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luxury-cream">
            The Reservation <span className="italic font-normal">Registry</span>
          </h2>
          <p className="text-xs sm:text-sm text-luxury-muted font-light leading-relaxed">
            Secure your admission into our starlit halls. Tailor your requirements to coordinate with our private sommelier cellars and grand dining chambers.
          </p>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-4" />
        </div>

        <div className="flex justify-center items-center">
          
          <div className="w-full max-w-4xl bg-luxury-dark border border-gold/15 p-6 sm:p-10 rounded-sm shadow-2xl relative">
            <div className="absolute inset-0 border border-gold/5 m-[3px] pointer-events-none" />
            
            <AnimatePresence mode="out-in">
              {!ticketDetails ? (
                // UNCONFIRMED FORM STATE
                <motion.form
                  key="reservation-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                  id="luxury-reservation-form"
                >
                  
                  {/* SEATING ZONE CHOICE */}
                  <div className="space-y-4">
                    <label className="block text-xs font-mono uppercase tracking-[0.2em] text-gold">
                      01. Select Seating Chamber
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { label: "Velvet Alcove Booth", d: "Intimate private acoustics, candlelit walls" },
                        { label: "The Chef's Atelier", d: "Front-row interactive masterchef slab experience" },
                        { label: "Celestial Glasshouse", d: "Skyward open-roof horticultural conservatory" }
                      ].map((item) => {
                        const active = seatingPref === item.label;
                        return (
                          <button
                            type="button"
                            key={item.label}
                            onClick={() => setSeatingPref(item.label)}
                            className={`p-4 text-left border rounded-sm cursor-pointer transition-all duration-300 relative focus:outline-none flex flex-col gap-1.5 ${
                              active
                                ? "bg-luxury-black border-gold text-gold"
                                : "bg-luxury-black/30 border-gold/10 text-luxury-cream/70 hover:border-gold/35"
                            }`}
                          >
                            <span className="text-xs font-sans font-bold tracking-wider">
                              {item.label}
                            </span>
                            <span className="text-[10px] text-luxury-muted font-light leading-snug">
                              {item.d}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* DETAILS ROWS */}
                  <div className="space-y-6">
                    <label className="block text-xs font-mono uppercase tracking-[0.2em] text-gold">
                      02. Specify Details & Timing
                    </label>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* GUEST SLIDER BUTTONS */}
                      <div className="space-y-2">
                        <span className="text-[11px] font-mono tracking-widest uppercase text-luxury-muted flex items-center gap-1.5 mb-1.5">
                          <Users className="w-3.5 h-3.5 text-gold" />
                          Guest Attendance
                        </span>
                        <div className="flex gap-2.5">
                          {[1, 2, 3, 4, 6, 8].map((num) => (
                            <button
                              type="button"
                              key={num}
                              onClick={() => handleGuestChange(num)}
                              className={`flex-1 py-2 text-xs font-mono rounded-sm border cursor-pointer focus:outline-none transition-colors ${
                                formData.guests === num
                                  ? "bg-gold text-luxury-black font-bold border-gold"
                                  : "bg-luxury-black border-gold/10 text-luxury-cream/70 hover:border-gold/30"
                              }`}
                            >
                              {num} {num === 8 ? "+" : ""}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* DATE SLOT */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-sans tracking-widest uppercase text-gold flex items-center gap-1.5 mb-1">
                          <CalendarDays className="w-3.5 h-3.5" />
                          Date of Visit
                        </span>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold py-2.5 px-0 text-xs font-sans text-luxury-cream outline-none rounded-none transition-colors duration-300"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                      {/* TIME SLOT SLIDER */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-sans tracking-widest uppercase text-gold flex items-center gap-1.5 mb-1">
                          <Clock className="w-3.5 h-3.5" />
                          Preferred Slot
                        </span>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold py-2.5 px-0 text-xs font-sans text-luxury-cream outline-none rounded-none cursor-pointer transition-colors duration-300"
                        >
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot} className="bg-luxury-black text-luxury-cream">
                              {slot} PM (Dinner)
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* GUEST CONTACT INFORMATION */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-sans tracking-widest uppercase text-gold mb-1 block">
                          Guest Name
                        </span>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Your Noble Name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold py-2.5 px-0 text-xs text-luxury-cream placeholder:text-white/20 outline-none rounded-none transition-colors duration-300"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                      <div className="space-y-2">
                        <span className="text-[10px] font-sans tracking-widest uppercase text-gold mb-1 block">
                          Contact Telephone
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold py-2.5 px-0 text-xs text-luxury-cream placeholder:text-white/20 outline-none rounded-none transition-colors duration-300"
                        />
                      </div>

                      <div className="space-y-2">
                        <span className="text-[10px] font-sans tracking-widest uppercase text-gold mb-1 block">
                          Email Address
                        </span>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="noble@royaldomain.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold py-2.5 px-0 text-xs text-luxury-cream placeholder:text-white/20 outline-none rounded-none transition-colors duration-300"
                        />
                      </div>

                    </div>

                    {/* SPECIAL REQUEST */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-sans tracking-widest uppercase text-gold flex items-center gap-1.5 mb-1">
                        <FileText className="w-3.5 h-3.5" />
                        Bespoke Sommelier Requests & Allergies (Optional)
                      </span>
                      <textarea
                        name="specialRequest"
                        rows={3}
                        placeholder="E.g., Celebating wedding anniversary, Saint-Aubin Grand Cru pairing, celery allergy."
                        value={formData.specialRequest}
                        onChange={handleChange}
                        className="w-full bg-transparent border-0 border-b border-white/10 focus:border-gold py-2.5 px-0 text-xs text-luxury-cream placeholder:text-white/20 outline-none rounded-none resize-none font-sans transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* ACTION SUBMIT BUTTON */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-white/5 border border-[#c5a05933] text-gold font-sans font-semibold text-[10px] tracking-[0.25em] uppercase rounded-none hover:border-gold hover:bg-gold hover:text-luxury-black transition-colors duration-300 flex items-center justify-center gap-3 cursor-pointer shadow-md"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                          Processing Royal Admission...
                        </>
                      ) : (
                        <>
                          Confirm Reservation
                          <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <span className="block text-center text-[10px] font-sans tracking-widest text-luxury-muted mt-3">
                      A confirmation email and telephone text will materialize within 15 minutes.
                    </span>
                  </div>

                </motion.form>
              ) : (
                // LUXURIOUS PASSPORT TICKET SCREEN
                <motion.div
                  key="receipt-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 text-center py-6"
                >
                  <div className="space-y-3">
                    <div className="p-3 bg-gold/10 border border-gold/35 rounded-full w-fit mx-auto mb-2 text-gold animate-bounce">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase block">
                      Royal Seat Confirmed
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-luxury-cream">
                      Welcome to the Family Table
                    </h2>
                    <p className="text-xs text-luxury-muted font-light max-w-sm mx-auto">
                      Your admission log has been registered in our historic ledger. Below resides your custom entry ticket.
                    </p>
                  </div>

                  {/* CINEMATIC PASSPORT TICKET BOX */}
                  <div className="max-w-md mx-auto bg-luxury-black border-2 border-dashed border-gold/40 p-6 sm:p-8 rounded-sm text-left relative overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Corner Dots aesthetics */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold/40" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold/40" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold/40" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold/40" />

                    <div className="flex items-center justify-between border-b border-gold/20 pb-4 mb-5">
                      <div className="flex items-center gap-1.5">
                        <Ticket className="w-4.5 h-4.5 text-gold" />
                        <span className="font-mono text-[9px] tracking-[0.25em] text-gold uppercase">
                          The Royal Dine Passport
                        </span>
                      </div>
                      <span className="font-mono text-xs text-gold font-bold">
                        {ticketDetails.id}
                      </span>
                    </div>

                    <div className="space-y-4 font-mono text-[11px] text-luxury-cream">
                      <div>
                        <span className="text-[9px] text-luxury-muted uppercase block">Guest of Honor</span>
                        <span className="text-sm font-sans font-bold text-gold tracking-wide">{ticketDetails.name}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 border-t border-gold/10 pt-4">
                        <div>
                          <span className="text-[9px] text-luxury-muted block">Calendar Date</span>
                          <span className="text-xs font-semibold">{ticketDetails.date}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-luxury-muted block">Estimated Time</span>
                          <span className="text-xs font-semibold">{ticketDetails.time} PM</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 border-t border-gold/10 pt-4">
                        <div>
                          <span className="text-[9px] text-luxury-muted block">Guest Suite Choice</span>
                          <span className="text-xs font-semibold text-gold-light">{ticketDetails.seatingPref}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-luxury-muted block">Accoustics Seat ID</span>
                          <span className="text-xs font-semibold text-gold border border-gold/20 px-1.5 py-0.5 rounded-sm bg-gold/5 w-fit block mt-0.5">
                            {ticketDetails.seatCode}
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-gold/10 pt-4">
                        <span className="text-[9px] text-luxury-muted block">Sommelier Directive</span>
                        <p className="text-[10px] text-luxury-cream/80 font-sans italic leading-relaxed mt-1">
                          {ticketDetails.specialRequest || "No customized cellar directives logged."}
                        </p>
                      </div>
                    </div>

                    {/* FAKE TICKET BARCODE SENSORY METRIC */}
                    <div className="mt-8 border-t border-gold/20 pt-5 flex flex-col items-center gap-2">
                      <div className="w-full h-8 bg-gradient-to-r from-transparent via-luxury-muted/30 to-transparent flex items-center justify-around overflow-hidden select-none">
                        {Array.from({ length: 42 }).map((_, idx) => (
                          <div
                            key={idx}
                            style={{ width: `${(idx % 3 === 0 ? 3 : (idx % 2 === 0 ? 1 : 2))}px` }}
                            className="h-full bg-gold/50"
                          />
                        ))}
                      </div>
                      <span className="text-[9px] font-mono tracking-[0.4em] text-gold-dark">
                        * ROYAL-DINE-{ticketDetails.id} *
                      </span>
                    </div>

                  </div>

                  {/* TICKET RESET BUTTON */}
                  <div className="pt-4 max-w-xs mx-auto">
                    <button
                      onClick={clearReceipt}
                      className="w-full py-3 bg-transparent text-gold border border-gold/30 hover:bg-gold/5 rounded-sm font-sans font-bold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer"
                    >
                      Establish Another Booking
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
