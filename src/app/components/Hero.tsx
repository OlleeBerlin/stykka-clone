"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative isolate">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <p className="text-xs tracking-widest text-black/60">
          SUPERIOR BUILT QUALITY
        </p>
        <h1 className="mt-4 text-4xl sm:text-6xl font-semibold tracking-tight">
          Setting new standards for sustainable kitchens.
        </h1>
        <div className="mt-8 flex items-center gap-6">
          <a
            href="#start"
            className="rounded-full border border-black/10 px-5 py-2.5 text-sm hover:bg-black hover:text-white transition-colors"
          >
            Start building
          </a>
          <span className="text-2xl">↓</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute inset-x-0 top-0 -z-10 h-[40vh] bg-[radial-gradient(80%_60%_at_50%_-10%,rgba(0,0,0,0.08),transparent)]"
      />
    </section>
  );
}


