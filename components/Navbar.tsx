"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { LogIn } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-4" : "py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="glass rounded-2xl px-8 py-4 flex items-center justify-between">
          <motion.a
            href="/"
            className="text-2xl font-bold text-charcoal"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Uprokritoo
          </motion.a>

          <div className="hidden md:flex items-center gap-8">
            <motion.a
              href="#services"
              className="text-charcoal font-medium hover:text-electric-blue transition-colors"
              whileHover={{ y: -2 }}
            >
              Services
            </motion.a>
            <motion.a
              href="#work"
              className="text-charcoal font-medium hover:text-electric-blue transition-colors"
              whileHover={{ y: -2 }}
            >
              Work
            </motion.a>
            <motion.a
              href="#contact"
              className="text-charcoal font-medium hover:text-electric-blue transition-colors"
              whileHover={{ y: -2 }}
            >
              Contact
            </motion.a>
          </div>

          <motion.button
            className="hidden md:flex items-center gap-2 px-6 py-2.5 border border-charcoal/20 rounded-full text-charcoal font-medium hover:border-electric-blue hover:text-electric-blue transition-all glass"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 102, 255, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            <LogIn size={18} />
            Partner Login
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}
