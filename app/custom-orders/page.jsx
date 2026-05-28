"use client";

import React, { useState } from "react";
import PageTransition from "@/components/common/PageTransition";
import SEOMetadata from "@/components/common/SEOMetadata";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import { Check, Calendar, Users, Heart, Sparkles, Send } from "lucide-react";

export default function CustomOrdersPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "wedding",
    date: "",
    servings: "25-50",
    flavor: "valrhona-chocolate",
    dietary: "",
    message: "",
    referenceImage: null,
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep = () => {
    const tempErrors = {};
    if (step === 1) {
      if (!formData.name) tempErrors.name = "Please enter your name.";
      if (!formData.email) tempErrors.email = "Please enter your email.";
      if (!formData.phone) tempErrors.phone = "Please enter your phone number.";
    } else if (step === 2) {
      if (!formData.date) tempErrors.date = "Please select your event date.";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      setSubmitted(true);
    }
  };

  const stepsList = [
    { id: 1, name: "Consultation" },
    { id: 2, name: "Event Logistics" },
    { id: 3, name: "Artisan Flavors" },
    { id: 4, name: "Finalize" },
  ];

  return (
    <PageTransition>
      <SEOMetadata type="CustomOrder" />

      {/* Hero Cover */}
      <section className="relative pt-36 pb-16 sm:pb-20 bg-espresso text-cream overflow-hidden">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-caramel/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="accent-handwritten text-butter text-2xl sm:text-3xl block mb-2">
            Tailored Celebration Tiers
          </span>
          <h1 className="heading-serif text-4xl sm:text-5xl font-light tracking-wide text-cream uppercase mb-4">
            Custom Orders & Catering
          </h1>
          <p className="font-sans text-xs text-cream/70 max-w-xl mx-auto font-light leading-relaxed mb-6">
            Begin your custom cake design consultation or reserve custom pastries catering for your wedding, anniversary, or private dinner.
          </p>
          <div className="w-12 h-[1px] bg-butter/30 mx-auto" />
        </div>
      </section>

      {/* Multi-step form container */}
      <section className="py-16 bg-cream min-h-screen flex items-start justify-center">
        <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Progress timeline bar */}
          <div className="flex justify-between items-center mb-12 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-caramel/10 z-0" />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-caramel z-0 transition-all duration-500"
              style={{ width: `${((step - 1) / (stepsList.length - 1)) * 100}%` }}
            />
            {stepsList.map((s) => {
              const isActive = step >= s.id;
              const isCurrent = step === s.id;
              return (
                <div key={s.id} className="relative z-10 flex flex-col items-center">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-sans text-xs font-bold border-2 transition-all duration-500 ${
                      isCurrent
                        ? "bg-caramel border-caramel text-cream shadow-[0_5px_15px_rgba(197,139,84,0.3)] scale-110"
                        : isActive
                        ? "bg-espresso border-espresso text-cream"
                        : "bg-cream border-caramel/20 text-chocolate/50"
                    }`}
                  >
                    {isActive && step > s.id ? <Check className="w-3.5 h-3.5" /> : s.id}
                  </div>
                  <span className="hidden sm:inline font-sans text-[9px] tracking-wider uppercase font-semibold text-chocolate/60 mt-2">
                    {s.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Form Card */}
          <div className="bg-cream border border-caramel/15 p-6 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(197,139,84,0.03)] overflow-hidden">
            {submitted ? (
              // Success State
              <div className="text-center py-10 flex flex-col items-center justify-center">
                <div className="p-4 bg-caramel/15 text-caramel rounded-full w-fit mb-6 animate-pulse">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="heading-serif text-2xl font-medium text-espresso mb-4">
                  Inquiry Received With Love
                </h3>
                <p className="font-sans text-xs sm:text-sm text-chocolate/75 font-light leading-relaxed max-w-md mx-auto mb-8">
                  Thank you, <span className="font-semibold text-espresso">{formData.name}</span>. Our master cake designer Marc-Antoine will review your logs, consult flavors, and call or email you within 48 business hours to organize a tasting schedule.
                </p>
                <Button href="/menu" variant="gold">
                  Explore Menu Catalogue
                </Button>
              </div>
            ) : (
              // Multi-step Form Inputs
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* STEP 1: Personal consultation */}
                {step === 1 && (
                  <div className="space-y-5">
                    <h3 className="heading-serif text-xl text-espresso mb-4 font-light border-b border-caramel/5 pb-2">
                      Personal Consultation Details
                    </h3>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Your Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                        placeholder="Marc-Antoine Moreau"
                      />
                      {errors.name && <span className="text-[10px] text-red-500 font-sans">{errors.name}</span>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                          placeholder="chef@letoile.com"
                        />
                        {errors.email && <span className="text-[10px] text-red-500 font-sans">{errors.email}</span>}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                          placeholder="+1 (800) 555-BAKE"
                        />
                        {errors.phone && <span className="text-[10px] text-red-500 font-sans">{errors.phone}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: Event Logistics */}
                {step === 2 && (
                  <div className="space-y-5">
                    <h3 className="heading-serif text-xl text-espresso mb-4 font-light border-b border-caramel/5 pb-2">
                      Event logistics
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Event Type</label>
                        <select
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans appearance-none"
                        >
                          <option value="wedding">Wedding Celebration</option>
                          <option value="anniversary">Anniversary</option>
                          <option value="birthday">Birthday Party</option>
                          <option value="corporate">Corporate Gala</option>
                          <option value="private">Private Chef Dinner</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-caramel" />
                          <span>Delivery Date</span>
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                        />
                        {errors.date && <span className="text-[10px] text-red-500 font-sans">{errors.date}</span>}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-caramel" />
                        <span>Estimated Serving Capacity</span>
                      </label>
                      <select
                        name="servings"
                        value={formData.servings}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans appearance-none"
                      >
                        <option value="15-25">15 - 25 guests (Single Tier)</option>
                        <option value="25-50">25 - 50 guests (Two Tiers)</option>
                        <option value="50-100">50 - 100 guests (Three Tiers)</option>
                        <option value="100-200">100 - 200 guests (Four Tiers)</option>
                        <option value="200+">200+ guests (Grand Banquet)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* STEP 3: Flavor specifications & dietary details */}
                {step === 3 && (
                  <div className="space-y-5">
                    <h3 className="heading-serif text-xl text-espresso mb-4 font-light border-b border-caramel/5 pb-2">
                      Artisan Flavors & Customizations
                    </h3>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Primary Core Flavor</label>
                      <select
                        name="flavor"
                        value={formData.flavor}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans appearance-none"
                      >
                        <option value="valrhona-chocolate">Signature Valrhona Chocolate & Espresso Sponge</option>
                        <option value="passionfruit-coconut">Passionfruit Nectar, Coconut & Wild Jasmine Chiffon</option>
                        <option value="pistachio-rose">Sicilian Pistachio paste & Damascus Rosewater</option>
                        <option value="amalfi-lemon">Amalfi Lemon curd, torched Honey Basil Italian Meringue</option>
                        <option value="custom">Deciding tasting during consultation session</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Special Dietary Requirements (Optional)</label>
                      <input
                        type="text"
                        name="dietary"
                        value={formData.dietary}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                        placeholder="Eggless, Sugar-Free Splenda base, Gluten-Free oat flour..."
                      />
                    </div>

                    {/* Reference designs upload option */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Reference cake mockup upload (Optional)</label>
                      <div className="border border-dashed border-caramel/25 bg-cream rounded-2xl p-6 text-center">
                        <span className="font-sans text-[10px] text-chocolate/45 block mb-1">Drag and drop your layout sketching or event boards here</span>
                        <span className="font-sans text-[8px] text-caramel font-semibold uppercase tracking-wider cursor-pointer">Browse local folder</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: Finalize & Review details */}
                {step === 4 && (
                  <div className="space-y-5">
                    <h3 className="heading-serif text-xl text-espresso mb-4 font-light border-b border-caramel/5 pb-2">
                      Review Your Artisan Booking
                    </h3>
                    <div className="rounded-2xl border border-caramel/10 bg-beige/10 p-5 space-y-3.5 text-xs font-sans font-light">
                      <div className="flex justify-between border-b border-caramel/5 pb-2">
                        <span className="text-chocolate/55 uppercase tracking-widest text-[9px] font-semibold">Inquirer Name:</span>
                        <span className="text-espresso font-semibold">{formData.name}</span>
                      </div>
                      <div className="flex justify-between border-b border-caramel/5 pb-2">
                        <span className="text-chocolate/55 uppercase tracking-widest text-[9px] font-semibold">Email & Phone:</span>
                        <span className="text-espresso">{formData.email} • {formData.phone}</span>
                      </div>
                      <div className="flex justify-between border-b border-caramel/5 pb-2">
                        <span className="text-chocolate/55 uppercase tracking-widest text-[9px] font-semibold">Event logistics:</span>
                        <span className="text-espresso uppercase tracking-wider font-semibold text-[10px]">{formData.eventType} ({formData.servings} guests)</span>
                      </div>
                      <div className="flex justify-between border-b border-caramel/5 pb-2">
                        <span className="text-chocolate/55 uppercase tracking-widest text-[9px] font-semibold">Target date:</span>
                        <span className="text-espresso font-semibold">{formData.date}</span>
                      </div>
                      <div className="flex justify-between border-b border-caramel/5 pb-2">
                        <span className="text-chocolate/55 uppercase tracking-widest text-[9px] font-semibold">Core flavor selection:</span>
                        <span className="text-espresso font-medium text-caramel">{formData.flavor}</span>
                      </div>
                      {formData.dietary && (
                        <div className="flex justify-between">
                          <span className="text-chocolate/55 uppercase tracking-widest text-[9px] font-semibold">Dietary adjustments:</span>
                          <span className="text-espresso font-semibold italic">{formData.dietary}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Additional decorative descriptions</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans resize-none"
                        placeholder="Tell us about your event theme, custom writing overlays, or packaging boxes..."
                      />
                    </div>
                  </div>
                )}

                {/* Flow Control Action Buttons */}
                <div className="flex items-center justify-between border-t border-caramel/5 pt-6 gap-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-6 py-3 rounded-full border border-caramel/20 text-caramel hover:bg-caramel hover:text-cream hover:border-caramel font-sans text-[10px] tracking-widest uppercase font-semibold transition-all duration-300"
                    >
                      Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-3.5 bg-espresso border border-espresso text-cream hover:bg-caramel hover:border-caramel rounded-full font-sans text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 ml-auto cursor-pointer"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-8 py-3.5 bg-caramel border border-caramel text-cream hover:bg-espresso hover:border-espresso rounded-full font-sans text-[10px] tracking-widest uppercase font-semibold flex items-center gap-2 transition-all duration-300 ml-auto cursor-pointer shadow-[0_5px_15px_rgba(197,139,84,0.2)]"
                    >
                      <span>Submit Request</span>
                      <Send className="w-3.5 h-3.5 text-cream" />
                    </button>
                  )}
                </div>

              </form>
            )}
          </div>

        </div>
      </section>
    </PageTransition>
  );
}
