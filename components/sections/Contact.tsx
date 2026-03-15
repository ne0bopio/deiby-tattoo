"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSending(true);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error((json as { error?: string }).error ?? "Something went wrong.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-28 md:px-12"
    >
      {/* Background accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 100%, rgba(200,169,110,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-2xl">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Section header */}
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs tracking-[0.35em] uppercase text-[#c8a96e]">
              Get in Touch
            </p>
            <h2 className="font-(family-name:--font-cormorant) text-5xl font-light tracking-wide text-[#f0ebe3] md:text-6xl">
              Book a Session
            </h2>
            <p className="mt-5 font-(family-name:--font-cormorant) text-lg font-light italic text-[#7a7268]">
              Tell me about your idea. Every piece starts with a conversation.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4 border border-[rgba(200,169,110,0.2)] p-12 text-center"
            >
              <span className="font-(family-name:--font-cormorant) text-4xl text-[#c8a96e]">
                ✦
              </span>
              <p className="font-(family-name:--font-cormorant) text-2xl text-[#f0ebe3]">
                Message received.
              </p>
              <p className="text-sm text-[#7a7268]">
                I&apos;ll get back to you within 48 hours.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-[10px] tracking-[0.3em] uppercase text-[#7a7268]"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    disabled={sending}
                    placeholder="Your name"
                    className="border border-[rgba(255,255,255,0.08)] bg-transparent px-4 py-3 text-sm text-[#f0ebe3] placeholder-[#3a3530] outline-none transition-colors duration-200 focus:border-[rgba(200,169,110,0.5)] disabled:opacity-50"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-[10px] tracking-[0.3em] uppercase text-[#7a7268]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    disabled={sending}
                    placeholder="your@email.com"
                    className="border border-[rgba(255,255,255,0.08)] bg-transparent px-4 py-3 text-sm text-[#f0ebe3] placeholder-[#3a3530] outline-none transition-colors duration-200 focus:border-[rgba(200,169,110,0.5)] disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-[10px] tracking-[0.3em] uppercase text-[#7a7268]"
                >
                  Your Idea
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  disabled={sending}
                  placeholder="Describe your concept, placement, size, reference images…"
                  className="resize-none border border-[rgba(255,255,255,0.08)] bg-transparent px-4 py-3 text-sm text-[#f0ebe3] placeholder-[#3a3530] outline-none transition-colors duration-200 focus:border-[rgba(200,169,110,0.5)] disabled:opacity-50"
                />
              </div>

              {error && (
                <p className="text-xs text-red-400">{error}</p>
              )}

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={sending ? {} : { x: 4 }}
                whileTap={sending ? {} : { scale: 0.98 }}
                className="group mt-2 self-start border border-[rgba(200,169,110,0.35)] px-8 py-4 text-xs tracking-[0.3em] uppercase text-[#c8a96e] transition-all duration-300 hover:border-[#c8a96e] hover:bg-[rgba(200,169,110,0.05)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? "Sending…" : (
                  <>
                    Send Message{" "}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
