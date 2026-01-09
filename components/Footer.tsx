"use client";

import { motion } from "framer-motion";
import { Facebook, MessageCircle, Mail } from "lucide-react";

const socialLinks = [
  {
    icon: Facebook,
    label: "Facebook",
    href: "#",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "#",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:contact@uprokritoo.com",
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="py-20 bg-white border-t border-charcoal/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-4xl font-bold text-charcoal mb-2">Uprokritoo</h3>
            <p className="text-charcoal/60">Building digital empires since 2024</p>
          </motion.div>

          <motion.div
            className="flex gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.href}
                  className="flex flex-col items-center gap-2 text-charcoal hover:text-electric-blue transition-colors"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <span className="text-sm font-medium">{social.label}</span>
                </motion.a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          className="mt-12 pt-8 border-t border-charcoal/10 text-center text-charcoal/60"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p>© 2024 Uprokritoo Digital. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
