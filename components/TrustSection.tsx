"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const partners = [
  "Partner 1",
  "Partner 2",
  "Partner 3",
  "Partner 4",
  "Partner 5",
  "Partner 6",
];

export default function TrustSection() {
  return (
    <section className="py-32 bg-charcoal text-white relative overflow-hidden">
      {/* Scrolling marquee */}
      <div className="mb-20 overflow-hidden">
        <motion.div
          className="flex gap-16"
          animate={{
            x: [0, -1600],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={index}
              className="text-6xl font-bold text-white/10 whitespace-nowrap"
            >
              {partner}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Final CTA */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          className="relative rounded-3xl p-16 overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-electric-blue via-emerald-green to-electric-blue opacity-90" />
          
          {/* Animated gradient overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 3,
                ease: "linear",
              },
            }}
          />

          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-bold mb-8">
              Ready to modernize your business?
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-white/90">
              Let's talk.
            </p>
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-charcoal font-bold rounded-full text-lg"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
              <ArrowRight size={24} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
