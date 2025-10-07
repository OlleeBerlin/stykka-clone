"use client";

import { motion } from "framer-motion";

const features = [
  {
    label: "Superior build quality",
    title: "Superior build quality",
    description:
      "Beautiful by design. Built to last. Real wood, crisp edges, and hardware that feels premium every time you touch it. Honest materials, precise tolerances, serviceable finishes. Looks timeless day one, and better in year ten.",
  },
  {
    label: "NATURAL Materials",
    title: "NATURAL Materials",
    description:
      "A curated palette from calm neutrals to confident accents. Swap fronts, sides, or handles without replacing the whole kitchen. Low-VOC finishes, high durability, easy to refresh.",
  },
  {
    label: "Fully modular",
    title: "Fully modular",
    description:
      "Make the most of your space. Build anything and adapt as life changes. Add storage, swap fronts, or upgrade functions over time. Design for disassembly means repairs are simple.. and m³ works harder than m².",
  },
  {
    label: "Easy to install",
    title: "Easy to install",
    description:
      "Comes flat-pack, clearly labeled. Zero drama installation. Two tools, clear guides, QR help if you need it. Fewer parts = quicker installs, cleaner sites, happier handovers. Ohh.. and we ship world wide.",
  },
];

export default function FeatureCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
      <div className="grid gap-12 md:grid-cols-2">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="space-y-4"
          >
            <p className="text-xs uppercase tracking-widest text-black/60">
              {feature.label}
            </p>
            <h3 className="text-2xl font-semibold tracking-tight">
              {feature.title}
            </h3>
            <p className="text-black/70 leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

