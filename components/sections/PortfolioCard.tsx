"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PortfolioCardProps {
  title: string;
  category: string;
  index: number;
  imageUrl?: string;
  gradient?: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export default function PortfolioCard({
  title,
  category,
  index,
  imageUrl,
  gradient,
}: PortfolioCardProps) {
  const aspectRatio =
    index % 3 === 1 ? "3/4.5" : index % 5 === 0 ? "3/3.2" : "3/4";

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: (index % 3) * 0.08 }}
      className="group relative mb-4 break-inside-avoid overflow-hidden lg:mb-6"
      style={{ aspectRatio }}
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <>
          {/* CSS gradient placeholder */}
          <div
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ background: gradient }}
            aria-label={title}
          />
          {/* Ink texture lines */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 3px)",
              backgroundSize: "100% 4px",
            }}
          />
        </>
      )}

      {/* Hover overlay */}
      <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-[rgba(5,5,5,0.9)] via-transparent to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="mb-1 text-[10px] tracking-[0.3em] uppercase text-[#c8a96e]">
          {category}
        </span>
        <p className="font-(family-name:--font-cormorant) text-lg font-medium text-[#f0ebe3]">
          {title}
        </p>
      </div>

      {/* Always-visible category badge */}
      <div className="absolute left-3 top-3 border border-[rgba(255,255,255,0.08)] bg-[rgba(5,5,5,0.6)] px-2 py-1 backdrop-blur-sm">
        <span className="text-[9px] tracking-[0.25em] uppercase text-[#7a7268]">
          {category}
        </span>
      </div>
    </motion.div>
  );
}
