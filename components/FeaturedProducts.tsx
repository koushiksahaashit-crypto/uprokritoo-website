"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";

const products = [
  {
    title: "Uprokritoo Manager (Arat ERP)",
    description: "Next-gen inventory control.",
    link: "https://uprokritoo-arat-erp-demo.vercel.app/",
    gradient: "from-electric-blue to-blue-600",
  },
  {
    title: "Dokan-Bio (Digital Showroom)",
    description: "Mobile-first product showcase.",
    link: "https://dokan-bio-mvp.vercel.app/",
    gradient: "from-emerald-green to-green-600",
  },
];

function TiltProductCard({ product, index, isInView }: { product: typeof products[0], index: number, isInView: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 50, scale: 0.95 }
      }
      transition={{
        delay: index * 0.2,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
    >
              {/* Mockup frame */}
              <div className="glass rounded-3xl p-8 h-full relative overflow-hidden">
                {/* Browser frame mockup */}
                <div className="mb-6 flex items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-1 h-8 bg-charcoal/5 rounded-lg"></div>
                </div>

                {/* Product preview area */}
                <div
                  className={`h-64 rounded-xl bg-gradient-to-br ${product.gradient} opacity-20 mb-6 group-hover:opacity-30 transition-opacity`}
                />

                {/* Content */}
                <h3 className="text-3xl font-bold text-charcoal mb-3">{product.title}</h3>
                <p className="text-charcoal/70 mb-6 text-lg">{product.description}</p>

                <motion.a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal text-white rounded-full font-semibold group-hover:bg-electric-blue transition-all"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0, 102, 255, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Live Preview
                  <ExternalLink size={18} />
                </motion.a>
              </div>

      {/* Hover glow effect */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-10 rounded-3xl blur-2xl -z-10`}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

export default function FeaturedProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work" className="py-32 bg-gradient-to-b from-white to-charcoal/5 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.h2
          className="text-6xl md:text-7xl font-bold text-charcoal mb-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Digital Products We Built.
        </motion.h2>

        <div ref={ref} className="grid md:grid-cols-2 gap-12">
          {products.map((product, index) => (
            <TiltProductCard
              key={index}
              product={product}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
