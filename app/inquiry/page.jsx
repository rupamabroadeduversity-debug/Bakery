"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "@/components/common/PageTransition";
import SEOMetadata from "@/components/common/SEOMetadata";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import { useInquiry } from "@/context/InquiryContext";
import { Trash2, Plus, Minus, ArrowLeft, Send, Sparkles, AlertCircle } from "lucide-react";

export default function InquiryPage() {
  const {
    inquiryItems,
    updateInquiryQuantity,
    removeFromInquiry,
    clearInquiry,
  } = useInquiry();

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQtyChange = (product, newQty, customizations) => {
    updateInquiryQuantity(product.id, newQty, customizations);
  };

  const handleRemove = (product, customizations) => {
    removeFromInquiry(product.id, customizations);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone && formData.date) {
      setSubmitted(true);
      clearInquiry(); // Clear global cart on successful submission
    }
  };

  // Calculate pricing subtotal
  const subtotal = inquiryItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const taxes = subtotal * 0.085; // 8.5% custom taxes
  const total = subtotal + taxes;

  return (
    <PageTransition>
      <SEOMetadata type="Bakery" />

      {/* Hero Header */}
      <section className="relative pt-36 pb-16 bg-espresso text-cream overflow-hidden">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-caramel/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="accent-handwritten text-butter text-2xl sm:text-3xl block mb-2">
            Artisan Catalog Manager
          </span>
          <h1 className="heading-serif text-4xl sm:text-5xl font-light tracking-wide text-cream uppercase mb-4">
            Inquiry Cart
          </h1>
          <p className="font-sans text-xs text-cream/70 max-w-xl mx-auto font-light leading-relaxed mb-6">
            Review your selected baked delicacies, custom fillings specifications, quantities, and submit your formal request.
          </p>
          <div className="w-12 h-[1px] bg-butter/30 mx-auto" />
        </div>
      </section>

      {/* Inquiry Management Section */}
      <section className="py-16 bg-cream min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            // Successful checkout screen
            <div className="text-center py-16 flex flex-col items-center justify-center max-w-xl mx-auto bg-cream border border-caramel/15 p-8 rounded-3xl shadow-sm">
              <div className="p-4 bg-caramel/15 text-caramel rounded-full w-fit mb-6 animate-pulse">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="heading-serif text-2xl font-light text-espresso mb-4">
                Inquiry Cart Submitted
              </h3>
              <p className="font-sans text-xs sm:text-sm text-chocolate/75 font-light leading-relaxed mb-8">
                Your reservation catalog has been sent to our ovens! Our kitchen coordinator will review bake schedules, calculate custom taxes/logistics based on your delivery date (<span className="font-semibold text-espresso">{formData.date}</span>), and get in touch within 24 business hours.
              </p>
              <Button href="/menu" variant="gold">
                Explore More Grains
              </Button>
            </div>
          ) : inquiryItems.length === 0 ? (
            // Empty Cart State
            <div className="text-center py-16 flex flex-col items-center justify-center max-w-md mx-auto">
              <AlertCircle className="w-10 h-10 text-caramel/30 mb-4" />
              <h3 className="heading-serif text-xl font-medium text-espresso mb-2">Your inquiry cart is empty</h3>
              <p className="font-sans text-xs text-chocolate/75 font-light leading-relaxed mb-8">
                You haven't added any croissants, sourdough boules, or custom celebration cakes to your inquiry list yet.
              </p>
              <Button href="/menu" variant="gold">
                Explore Our Menu
              </Button>
            </div>
          ) : (
            // Active Cart & Checkout Grid
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Product Listing - Left side (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between border-b border-caramel/10 pb-4 mb-4">
                  <h3 className="heading-serif text-xl font-light text-espresso">Selected Baked Goods</h3>
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-1 text-[10px] font-sans font-bold tracking-widest uppercase text-caramel hover:text-espresso transition-colors duration-300"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>Explore More</span>
                  </Link>
                </div>

                <div className="space-y-4">
                  {inquiryItems.map((item, idx) => {
                    return (
                      <div
                        key={`${item.product.id}-${idx}`}
                        className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border border-caramel/10 bg-cream/70 items-center justify-between transition-all duration-300 hover:border-caramel/25"
                      >
                        {/* Image & details */}
                        <div className="flex gap-4 items-center w-full sm:w-auto">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 rounded-xl object-cover border border-caramel/10 flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <span className="font-sans text-[8px] tracking-widest text-caramel uppercase font-bold">
                              {item.product.category}
                            </span>
                            <h4 className="heading-serif text-sm font-medium text-espresso truncate">
                              {item.product.name}
                            </h4>
                            <span className="font-sans text-[10px] text-chocolate/65 block mt-0.5">
                              ${item.product.price.toFixed(2)} / unit
                            </span>
                            
                            {/* Display Customizations if any */}
                            {item.customizations && item.customizations.Customizations && (
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {item.customizations.Customizations.map((c) => (
                                  <span key={c} className="text-[7px] font-sans bg-beige/50 text-chocolate px-1.5 py-0.5 rounded-full border border-caramel/5">
                                    {c}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Quantity triggers and delete */}
                        <div className="flex items-center gap-6 justify-between w-full sm:w-auto mt-2 sm:mt-0">
                          {/* Quantity selectors */}
                          <div className="flex items-center justify-between border border-caramel/20 bg-cream rounded-full px-3.5 py-1.5">
                            <button
                              onClick={() => handleQtyChange(item.product, item.quantity - 1, item.customizations)}
                              className="p-0.5 text-chocolate hover:text-caramel transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-sans text-xs font-bold text-espresso px-4">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleQtyChange(item.product, item.quantity + 1, item.customizations)}
                              className="p-0.5 text-chocolate hover:text-caramel transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Delete Item button */}
                          <button
                            onClick={() => handleRemove(item.product, item.customizations)}
                            className="p-2 text-chocolate/55 hover:text-red-500 transition-colors duration-300 rounded-full border border-transparent hover:border-red-100 hover:bg-red-50"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Checkout Form - Right side (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <h3 className="heading-serif text-xl font-light text-espresso border-b border-caramel/10 pb-4 mb-4">
                  Finalize Inquiry Request
                </h3>

                {/* Subtotal calculation drawer */}
                <div className="p-5 border border-caramel/10 bg-beige/10 rounded-2xl space-y-3 font-sans text-xs text-chocolate/85">
                  <div className="flex justify-between">
                    <span className="font-light">Sourdough & Pastry subtotal:</span>
                    <span className="font-semibold text-espresso">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-light">Estimated bakery taxes (8.5%):</span>
                    <span className="font-semibold text-espresso">${taxes.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-caramel/10 pt-3 text-sm">
                    <span className="font-bold text-espresso uppercase tracking-wider text-[10px]">Estimated Total Value:</span>
                    <span className="font-bold text-caramel text-base">${total.toFixed(2)}</span>
                  </div>
                  <span className="text-[8px] text-chocolate/50 italic block text-center mt-2 leading-relaxed">
                    Note: Submitting this form does not charge your card. This is an inquiry cart to verify baking capacities for your targets date.
                  </span>
                </div>

                {/* Credentials Checkout Form */}
                <form onSubmit={handleSubmit} className="space-y-4 bg-cream border border-caramel/15 p-5 rounded-2xl shadow-xs">
                  <div className="flex flex-col gap-1">
                    <label className="font-sans text-[9px] tracking-widest text-chocolate/65 uppercase font-semibold">Your Full Name</label>
                    <input
                      type="text"
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                      placeholder="Marc-Antoine Moreau"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="font-sans text-[9px] tracking-widest text-chocolate/65 uppercase font-semibold">Email Address</label>
                      <input
                        type="email"
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                        placeholder="chef@letoile.com"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-sans text-[9px] tracking-widest text-chocolate/65 uppercase font-semibold">Phone Number</label>
                      <input
                        type="tel"
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                        placeholder="+1 (800) 555-BAKE"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="font-sans text-[9px] tracking-widest text-chocolate/65 uppercase font-semibold">Requested Date</label>
                    <input
                      type="date"
                      required
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="font-sans text-[9px] tracking-widest text-chocolate/65 uppercase font-semibold">Catering and Delivery Instructions (Optional)</label>
                    <textarea
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans resize-none"
                      placeholder="Add custom notes, wedding colors theme alignment, or allergen specifications..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-caramel border border-caramel text-cream hover:bg-espresso hover:border-espresso rounded-full font-sans text-[10px] tracking-widest uppercase font-semibold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-xs"
                  >
                    <span>Submit Inquiry</span>
                    <Send className="w-3.5 h-3.5 text-cream" />
                  </button>
                </form>
              </div>

            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
