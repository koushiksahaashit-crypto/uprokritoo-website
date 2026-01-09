"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Globe, Database, TrendingUp } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Instant Websites",
    description: "Lightning-fast, mobile-first websites that convert visitors into customers.",
    gradient: "from-electric-blue to-blue-600",
  },
  {
    icon: Database,
    title: "Custom Business ERPs",
    description: "Tailored enterprise solutions for inventory, sales, and operations management.",
    gradient: "from-emerald-green to-green-600",
  },
  {
    icon: TrendingUp,
    title: "Growth Marketing",
    description: "Data-driven strategies to scale your business and dominate your market.",
    gradient: "from-purple-500 to-pink-500",
  },
];

function TiltCard({ service, Icon, index, isInView }: { service: typeof services[0], Icon: typeof Globe, index: number, isInView: boolean }) {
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
      className="glass rounded-3xl p-8 h-full group cursor-pointer"
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, rotateX: 0 }
          : { opacity: 0, y: 50, rotateX: -15 }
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
      whileHover={{
        y: -10,
        transition: { duration: 0.3 },
      }}
    >
      <motion.div
        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
      >
        <Icon className="text-white" size={32} />
      </motion.div>

      <h3 className="text-2xl font-bold text-charcoal mb-4">{service.title}</h3>
      <p className="text-charcoal/70 leading-relaxed">{service.description}</p>

      <motion.div
        className="mt-6 h-1 bg-gradient-to-r from-electric-blue to-emerald-green rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
      />
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.h2
          className="text-6xl md:text-7xl font-bold text-charcoal mb-4 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Our Expertise.
        </motion.h2>

        <div ref={ref} className="grid md:grid-cols-3 gap-8 mt-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <TiltCard
                key={index}
                service={service}
                Icon={Icon}
                index={index}
                isInView={isInView}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
