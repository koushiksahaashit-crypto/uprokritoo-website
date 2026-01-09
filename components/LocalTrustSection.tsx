"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const trustPoints = [
  "100% বাংলা সাপোর্ট (Bangla Support)",
  "লোকাল ব্যবসার বুঝ (Understand Local Biz)",
  "সুপার ফাস্ট ডেলিভারি (Super Fast Delivery)",
];

export default function LocalTrustSection() {
  return (
    <section className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-charcoal mb-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Why Local Businesses Trust Us
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch max-w-5xl mx-auto">
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-3 glass rounded-2xl px-6 py-4 flex-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-electric-blue to-emerald-green flex items-center justify-center flex-shrink-0">
                <Check className="text-white" size={16} />
              </div>
              <p className="text-charcoal font-semibold text-base md:text-lg text-center md:text-left">{point}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
