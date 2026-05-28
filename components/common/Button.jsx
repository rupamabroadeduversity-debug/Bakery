"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Button({
  children,
  href,
  onClick,
  variant = "primary", // primary, secondary, gold, outline
  className = "",
  magnetic = true,
  ...props
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!magnetic) return;
    const { clientX, clientY } = e;
    const rect = ref.current.getBoundingClientRect();
    const x = clientX - (rect.left + rect.width / 2);
    const y = clientY - (rect.top + rect.height / 2);
    // Attract factor
    const factor = 0.35;
    setPosition({ x: x * factor, y: y * factor });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = 
    "relative inline-flex items-center justify-center whitespace-nowrap font-sans font-semibold tracking-widest uppercase text-[10px] sm:text-xs transition-all duration-500 rounded-full px-6 sm:px-8 py-3.5 sm:py-4 overflow-hidden border cursor-pointer";

  const variants = {
    primary: "bg-espresso border-espresso text-cream hover:text-espresso",
    secondary: "bg-transparent border-espresso text-espresso hover:bg-espresso hover:text-cream",
    gold: "bg-caramel border-caramel text-cream hover:bg-espresso hover:border-espresso",
    outline: "bg-transparent border-caramel/30 text-caramel hover:border-caramel hover:bg-caramel hover:text-cream",
  };

  const content = (
    <motion.span
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 120, damping: 12, mass: 0.1 }}
      className="relative z-10 flex items-center justify-center gap-2"
    >
      {children}
    </motion.span>
  );

  const styleClass = `${baseStyles} ${variants[variant]} ${className} group`;

  if (href) {
    return (
      <Link
        href={href}
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={styleClass}
        {...props}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 w-full h-full bg-cream transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
        )}
        {variant === "gold" && (
          <span className="absolute inset-0 w-full h-full bg-espresso transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
        )}
        {variant === "secondary" && (
          <span className="absolute inset-0 w-full h-full bg-espresso transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
        )}
        {variant === "outline" && (
          <span className="absolute inset-0 w-full h-full bg-caramel transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
        )}
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={styleClass}
      {...props}
    >
      {variant === "primary" && (
        <span className="absolute inset-0 w-full h-full bg-cream transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
      )}
      {variant === "gold" && (
        <span className="absolute inset-0 w-full h-full bg-espresso transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
      )}
      {variant === "secondary" && (
        <span className="absolute inset-0 w-full h-full bg-espresso transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
      )}
      {variant === "outline" && (
        <span className="absolute inset-0 w-full h-full bg-caramel transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
      )}
      {content}
    </button>
  );
}
