/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

type Steak = {
  name: string;
  cut: string;
  price: string;
  weight: string;
  desc: string;
  img: string;
  badge: string;
};

const steaks: Steak[] = [
  {
    name: "Ribeye Steak",
    cut: "Prime Cut",
    price: "$68",
    weight: "16 oz",
    desc: "Richly marbled with intense flavor. Dry-aged 28 days for peak tenderness and deep, beefy complexity.",
    img: "https://images.unsplash.com/photo-1558030089-02acba3c214e?w=700&h=800&fit=crop&auto=format",
    badge: "BESTSELLER",
  },
  {
    name: "Wagyu Steak",
    cut: "A5 Japanese",
    price: "$145",
    weight: "8 oz",
    desc: "Exceptionally marbled A5 Japanese Wagyu with buttery texture and melt-in-your-mouth richness.",
    img: "https://images.unsplash.com/photo-1633237308525-cd587cf71926?w=700&h=800&fit=crop&auto=format",
    badge: "PREMIUM",
  },
  {
    name: "Tomahawk Steak",
    cut: "Long Bone",
    price: "$120",
    weight: "40 oz",
    desc: "A dramatic 40-ounce showstopper with a long frenched bone, reverse-seared to perfection.",
    img: "https://images.unsplash.com/photo-1690618513975-324617013892?w=700&h=800&fit=crop&auto=format",
    badge: "SIGNATURE",
  },
  {
    name: "T-Bone Steak",
    cut: "Two in One",
    price: "$85",
    weight: "24 oz",
    desc: "The best of both worlds — tender filet and robust strip, separated by the iconic T-bone.",
    img: "https://images.unsplash.com/photo-1613492220155-b10b65c64333?w=700&h=800&fit=crop&auto=format",
    badge: "CLASSIC",
  },
  {
    name: "Filet Mignon",
    cut: "Tenderloin",
    price: "$72",
    weight: "8 oz",
    desc: "The most tender cut, lean and elegant, wrapped in applewood bacon and finished with truffle butter.",
    img: "https://images.unsplash.com/photo-1633862033814-180f66b0bf76?w=700&h=800&fit=crop&auto=format",
    badge: "ELEGANT",
  },
];

export function FeaturedSteaks() {
  const [active, setActive] = useState<number>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const prev = () => setActive((a) => (a === 0 ? steaks.length - 1 : a - 1));

  const next = () => setActive((a) => (a === steaks.length - 1 ? 0 : a + 1));

  const dots = useMemo(() => steaks.map((_, i) => i), []);

  return (
    <section className="py-20 bg-[#0a0805]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 text-center">
          <span
            className="text-[#c9973a] tracking-[0.3em]"
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "10px",
              fontWeight: 600,
            }}
          >
            OUR SPECIALTY
          </span>

          <h2
            className="mt-3 text-[#f5ede0]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Featured <em className="text-[#c9973a] italic">Steaks</em>
          </h2>
        </div>

        {/* Cards */}
        <div
          ref={trackRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
        >
          {steaks.map((steak, i) => {
            const isActive = active === i;
            const isHover = hovered === i;

            return (
              <motion.div
                key={steak.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setActive(i)}
                className={`relative cursor-pointer overflow-hidden border transition-all duration-500 group ${
                  isActive
                    ? "border-[#c9973a] shadow-[0_0_30px_rgba(201,151,58,0.2)]"
                    : "border-[rgba(201,151,58,0.12)] hover:border-[rgba(201,151,58,0.4)]"
                }`}
                style={{ background: "#141008" }}
              >
                {/* Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span
                    className="bg-[#c9973a] px-2 py-1 text-[#0a0805]"
                    style={{
                      fontFamily: "'Raleway', sans-serif",
                      fontSize: "8px",
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                    }}
                  >
                    {steak.badge}
                  </span>
                </div>

                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-[#1a1209]">
                  <Image
                    src={steak.img}
                    alt={steak.name}
                    width={700}
                    height={800}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-700 ${
                      isHover || isActive ? "scale-110" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#141008] via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <p
                    className="mb-1 tracking-widest text-[#9a836a]"
                    style={{
                      fontFamily: "'Raleway', sans-serif",
                      fontSize: "9px",
                      fontWeight: 600,
                    }}
                  >
                    {steak.cut.toUpperCase()} · {steak.weight}
                  </p>

                  <h3
                    className="mb-2 text-[#f5ede0]"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "20px",
                      fontWeight: 700,
                    }}
                  >
                    {steak.name}
                  </h3>

                  <p
                    className="mb-4 text-[#9a836a]"
                    style={{
                      fontFamily: "'Raleway', sans-serif",
                      fontSize: "13px",
                      fontWeight: 400,
                      lineHeight: 1.6,
                    }}
                  >
                    {steak.desc}
                  </p>

                  <div className="flex items-center justify-between">
                    <span
                      className="text-[#c9973a]"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "24px",
                        fontWeight: 700,
                      }}
                    >
                      {steak.price}
                    </span>

                    <button
                      className="border border-[rgba(201,151,58,0.35)] px-3 py-1.5 text-[#c9973a] transition-all duration-300 hover:bg-[#c9973a] hover:text-[#0a0805]"
                      style={{
                        fontFamily: "'Raleway', sans-serif",
                        fontSize: "9px",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                      }}
                    >
                      ORDER NOW
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dots */}
        <div className="mt-10 flex justify-center gap-2">
          {dots.map((i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-0.5 transition-all duration-300 ${
                active === i
                  ? "w-8 bg-[#c9973a]"
                  : "w-4 bg-[rgba(201,151,58,0.3)]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
