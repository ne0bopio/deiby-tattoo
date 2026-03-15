"use client";

import { motion } from "framer-motion";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

const lineReveal = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.8 },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Radial glow background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(200,169,110,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Corner decorations */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 left-8 h-12 w-px bg-linear-to-b from-transparent via-[rgba(255,255,255,0.15)] to-transparent md:left-16"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 right-8 h-12 w-px bg-linear-to-b from-transparent via-[rgba(255,255,255,0.15)] to-transparent md:right-16"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center gap-8"
      >
        {/* Eyebrow label */}
        <motion.p
          variants={item}
          className="text-xs tracking-[0.35em] uppercase text-[#c8a96e]"
        >
          Tattoo Artist
        </motion.p>

        {/* Artist name */}
        <motion.h1
          variants={item}
          className="font-(family-name:--font-cormorant) text-[clamp(5rem,18vw,14rem)] font-light leading-none tracking-[0.12em] uppercase text-[#f0ebe3]"
        >
          {SITE_NAME}
        </motion.h1>

        {/* Horizontal rule */}
        <motion.div
          variants={lineReveal}
          className="h-px w-24 origin-center bg-[#c8a96e]"
        />

        {/* Tagline */}
        <motion.p
          variants={item}
          className="max-w-md font-(family-name:--font-cormorant) text-xl font-light italic tracking-wide text-[#7a7268]"
        >
          {SITE_TAGLINE}
        </motion.p>

        {/* CTA */}
        <motion.div variants={item}>
          <a
            href="#contact"
            className="group relative mt-4 inline-flex items-center gap-3 border border-[rgba(200,169,110,0.35)] px-8 py-4 text-xs tracking-[0.3em] uppercase text-[#c8a96e] transition-all duration-300 hover:border-[#c8a96e] hover:bg-[rgba(200,169,110,0.05)]"
          >
            Book a Session
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#7a7268]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-linear-to-b from-[#7a7268] to-transparent"
        />
      </motion.div>
    </section>
  );
}
