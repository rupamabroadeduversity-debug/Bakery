"use client";

import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://instagram.com",
      iconType: "instagram",
    },
    {
      name: "Facebook",
      href: "https://facebook.com",
      iconType: "facebook",
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/18005552253",
      iconType: "whatsapp",
    },
    {
      name: "Twitter",
      href: "https://twitter.com",
      iconType: "twitter",
    },
    {
      name: "Email",
      href: "mailto:orders@letoile-bakery.com",
      iconType: "mail",
    },
  ];

  const renderSocialIcon = (iconType) => {
    if (iconType === "whatsapp") {
      return <MessageCircle className="w-3.5 h-3.5" />;
    }

    if (iconType === "mail") {
      return <Mail className="w-3.5 h-3.5" />;
    }

    if (iconType === "instagram") {
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      );
    }

    if (iconType === "facebook") {
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    }

    return (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2H21l-6.57 7.51L22 22h-5.956l-4.663-6.104L6.04 22H3.282l7.027-8.03L2 2h6.104l4.215 5.564zM17.277 20.34h1.527L7.274 3.573H5.636z" />
      </svg>
    );
  };

  return (
    <footer className="relative bg-espresso text-cream overflow-hidden border-t border-caramel/10">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-caramel/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-butter/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 border-b border-cream/10 pb-12">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex flex-col max-w-fit">
              <span className="heading-serif text-2xl font-semibold tracking-widest text-butter uppercase">
                L'Etoile
              </span>
              <span className="text-[8px] font-sans tracking-[0.3em] text-cream/50 uppercase leading-none mt-0.5">
                Artisan Premium Bakery
              </span>
            </Link>
            <p className="text-xs text-cream/70 font-sans font-light leading-relaxed max-w-xs mt-2">
              Every morning we bake freshly fermented wild sourdough, French pastries, and celebratory creations, using organic flour and heritage craftsmanship.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-4">
              {socialLinks.map(({ name, href, iconType }) => (
                <a
                  key={name}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="p-2.5 rounded-full border border-cream/10 hover:border-caramel hover:text-caramel transition-all duration-300 bg-cream/5"
                  aria-label={name}
                >
                  {renderSocialIcon(iconType)}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-sans text-xs tracking-widest text-butter font-bold uppercase mb-6">
              The Bakery
            </h4>
            <ul className="flex flex-col gap-3.5 text-xs text-cream/70 font-sans font-light">
              <li>
                <Link href="/about" className="hover:text-caramel transition-colors duration-300">
                  Our Story & Heritage
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-caramel transition-colors duration-300">
                  Artisan Menu
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-caramel transition-colors duration-300">
                  Boutique Gallery
                </Link>
              </li>
              <li>
                <Link href="/custom-orders" className="hover:text-caramel transition-colors duration-300">
                  Catering & Wedding Cakes
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-caramel transition-colors duration-300">
                  Visit & Contacts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs tracking-widest text-butter font-bold uppercase mb-6">
              Bakehouse Hours
            </h4>
            <div className="flex flex-col gap-4 text-xs font-sans font-light">
              <div className="flex flex-col gap-1">
                <span className="text-cream/40 uppercase tracking-widest text-[10px]">Monday - Friday</span>
                <span className="text-cream/90 font-medium">06:00 AM - 06:00 PM</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-cream/40 uppercase tracking-widest text-[10px]">Saturday - Sunday</span>
                <span className="text-cream/90 font-medium">07:00 AM - 05:00 PM</span>
              </div>
              <span className="text-caramel text-[11px] accent-handwritten tracking-wide mt-2">
                Fresh batches coming out of deck ovens hourly.
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-sans text-xs tracking-widest text-butter font-bold uppercase mb-6">
              Get in Touch
            </h4>
            <ul className="flex flex-col gap-4 text-xs text-cream/70 font-sans font-light">
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-caramel flex-shrink-0 mt-0.5" />
                <span>42 Golden Grain Ave, Design District, San Francisco, CA 94107</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-caramel flex-shrink-0" />
                <span>+1 (800) 555-BAKE</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-caramel flex-shrink-0" />
                <span>orders@letoile-bakery.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-5 pt-10 text-[10px] text-cream/40 font-sans tracking-widest uppercase relative z-10">
          <div className="text-center lg:text-left space-y-2">
            <p>© {currentYear} L'Etoile Bakery. All rights reserved. Crafting premium artisan moments.</p>
            <p className="text-cream/55 normal-case tracking-normal">
              This website is a mockup by Pantech Software and is not a production website.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-cream transition-colors duration-300">Privacy Policy</Link>
            <Link href="/" className="hover:text-cream transition-colors duration-300">Terms of Use</Link>
            <button
              onClick={scrollToTop}
              className="group p-2 rounded-full border border-cream/15 hover:border-caramel bg-cream/5 hover:bg-caramel text-cream transition-all duration-300"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
