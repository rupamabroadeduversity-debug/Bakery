"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, ArrowRight } from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";

export default function Navbar() {
  const pathname = usePathname();
  const { itemCount } = useInquiry();
  const [isOpen, setIsOpen] = useState(false);
  const [isHero, setIsHero] = useState(pathname === "/");

  useEffect(() => {
    const syncHeroState = () => {
      if (pathname !== "/") {
        setIsHero(false);
        return;
      }

      const hero = document.getElementById("home-hero");
      if (!hero) {
        setIsHero(false);
        return;
      }

      const heroBottom = hero.getBoundingClientRect().bottom;
      setIsHero(heroBottom > 120);
    };

    syncHeroState();
    window.addEventListener("resize", syncHeroState, { passive: true });
    window.addEventListener("scroll", syncHeroState, { passive: true });

    return () => {
      window.removeEventListener("resize", syncHeroState);
      window.removeEventListener("scroll", syncHeroState);
    };
  }, [pathname]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Menu", href: "/menu" },
    { name: "Gallery", href: "/gallery" },
    { name: "Custom Orders", href: "/custom-orders" },
    { name: "Contact", href: "/contact" },
  ];

  const showSolidHeader = pathname === "/" ? true : !isHero;
  const useDarkNav = pathname === "/" ? true : !isHero;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          showSolidHeader
            ? "py-3 bg-cream/80 backdrop-blur-xl border-b border-caramel/15 shadow-[0_4px_30px_rgba(30,16,10,0.06)]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <Link href="/" className="relative z-50 group flex flex-col">
              <span className={`heading-serif text-xl sm:text-2xl font-semibold tracking-widest uppercase transition-colors duration-300 ${
                useDarkNav ? "text-espresso group-hover:text-caramel" : "text-cream group-hover:text-butter"
              }`}>
                L'Étoile
              </span>
              <span className={`text-[7px] sm:text-[8px] font-sans tracking-[0.3em] uppercase leading-none mt-0.5 transition-colors duration-300 ${
                useDarkNav ? "text-caramel" : "text-butter/80"
              }`}>
                Artisan Premium Bakery
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link key={link.name} href={link.href} className="relative group py-2">
                    <span className={`font-sans text-xs tracking-widest uppercase font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-caramel"
                        : useDarkNav
                          ? "text-espresso/70 group-hover:text-espresso"
                          : "text-cream/80 group-hover:text-cream"
                    }`}>
                      {link.name}
                    </span>
                    <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-caramel origin-left transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`} />
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3 sm:gap-4 relative z-50">
              {/* Cart Icon */}
              <Link
                href="/inquiry"
                className={`relative p-2.5 rounded-full border transition-all duration-300 group ${
                  useDarkNav
                    ? "border-caramel/20 bg-transparent hover:bg-caramel hover:border-caramel"
                    : "border-cream/30 bg-cream/10 hover:bg-cream hover:border-cream"
                }`}
                aria-label="Inquiry Basket"
              >
                <ShoppingBag className={`w-4 h-4 transition-colors duration-300 ${
                  useDarkNav ? "text-espresso group-hover:text-cream" : "text-cream group-hover:text-espresso"
                }`} />
                <AnimatePresence>
                  {itemCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[8px] font-sans font-bold bg-caramel text-cream rounded-full"
                    >
                      {itemCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>

              {/* CTA Button */}
              <Link
                href="/custom-orders"
                className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full font-sans font-semibold text-[10px] tracking-widest uppercase border transition-all duration-300 ${
                  useDarkNav
                    ? "border-caramel bg-caramel text-cream hover:bg-espresso hover:border-espresso"
                    : "border-butter/60 text-butter hover:bg-butter hover:text-espresso bg-transparent"
                }`}
              >
                Custom Order
              </Link>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2.5 rounded-full border transition-all duration-300 ${
                  useDarkNav
                    ? "border-caramel/20 text-espresso hover:bg-caramel hover:text-cream hover:border-caramel"
                    : "border-cream/30 bg-cream/10 text-cream hover:bg-cream/20"
                }`}
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.215, 0.61, 0.355, 1] }}
            className="fixed inset-0 w-full h-screen bg-espresso z-40 lg:hidden flex flex-col overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-caramel/5 blur-[120px] rounded-full" />
              <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-butter/5 blur-[100px] rounded-full" />
            </div>

            <div className="flex-grow flex flex-col justify-center items-center px-6 pt-24 relative z-10">
              <nav className="flex flex-col items-center gap-5 w-full">
                {navLinks.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      transition={{ delay: idx * 0.06, duration: 0.4 }}
                      key={link.name}
                      className="w-full text-center"
                    >
                      <Link href={link.href} className="group block py-2 border-b border-cream/5">
                        <span className={`heading-serif text-2xl sm:text-3xl tracking-wider font-light transition-colors duration-300 ${
                          isActive ? "text-butter" : "text-cream/70 group-hover:text-cream"
                        }`}>
                          {link.name}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mt-10 flex flex-col items-center gap-4 w-full max-w-xs"
              >
                <div className="h-[1px] w-12 bg-butter/30" />
                <Link
                  href="/inquiry"
                  className="flex items-center gap-2 text-cream/60 hover:text-cream font-sans text-xs uppercase tracking-widest transition-colors duration-300"
                >
                  <span>Inquiry cart ({itemCount} items)</span>
                  <ArrowRight className="w-3 h-3 text-caramel" />
                </Link>
                <Link
                  href="/custom-orders"
                  className="w-full text-center py-3.5 rounded-full bg-caramel text-cream font-sans font-semibold text-[10px] tracking-widest uppercase hover:bg-butter hover:text-espresso transition-all duration-300 mt-2"
                >
                  Order Custom Cake
                </Link>
              </motion.div>
            </div>

            <div className="py-6 border-t border-cream/10 text-center relative z-10">
              <p className="text-[10px] text-cream/30 font-sans tracking-widest uppercase">
                L'ÉTOILE ARTISAN BAKERY • SAN FRANCISCO
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
