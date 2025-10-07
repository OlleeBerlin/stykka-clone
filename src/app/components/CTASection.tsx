"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-6">
          Get in touch today
        </h2>
        <p className="text-xl text-black/70 mb-8">Contact stykka</p>
        <a
          href="#"
          className="inline-block rounded-full border border-black/10 px-6 py-3 text-sm hover:bg-black hover:text-white transition-colors"
        >
          Contact
        </a>
      </motion.div>
    </section>
  );
}

