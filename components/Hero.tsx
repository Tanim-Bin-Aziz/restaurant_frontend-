"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

// const stars = Array.from({ length: 5 });

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1775481391371-fab83ed296e9?w=1920&h=1080&fit=crop&auto=formats"
          alt="Prime Steak House"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-black/55" />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(10,8,5,0.92) 0%, rgba(10,8,5,0.78) 35%, rgba(10,8,5,0.4) 65%, rgba(10,8,5,0.15) 100%)",
        }}
      />

      {/* Bottom Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(10,8,5,1) 0%, rgba(10,8,5,0.25) 50%, rgba(10,8,5,0.1) 100%)",
        }}
      />

      {/* Grain Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            style={{ willChange: "transform, opacity" }}
            className="mb-8 flex items-center gap-3"
          >
            <div className="h-px w-12 bg-[#c9973a]" />

            <span
              className="tracking-[0.3em] text-[#c9973a]"
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
              }}
            >
              EST. 1998 · NEW YORK CITY
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{
              willChange: "transform, opacity",
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(3.25rem, 8vw, 6.5rem)",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
            className="mb-6 text-[#f5ede0]"
          >
            The Finest
            <br />
            <em
              className="text-[#c9973a]"
              style={{
                fontStyle: "italic",
              }}
            >
              Steak
            </em>{" "}
            Experience
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              willChange: "transform, opacity",
              fontFamily: "'Raleway', sans-serif",
              fontSize: "clamp(14px, 2vw, 16px)",
              fontWeight: 400,
              lineHeight: 1.8,
            }}
            className="mb-10 max-w-lg text-[#c9b08a]"
          >
            Hand-selected prime cuts, aged to perfection and cooked by
            award-winning chefs. Every meal is a masterpiece at Prime Steak
            House.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            style={{ willChange: "transform, opacity" }}
            className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row"
          >
            <a
              href="#reservation"
              className="inline-flex w-full items-center justify-center gap-3 bg-[#c9973a] px-10 py-4 text-[#0a0805] shadow-[0_0_40px_rgba(201,151,58,0.3)] transition-all duration-300 hover:bg-[#e8c06a] sm:w-auto"
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.18em",
              }}
            >
              RESERVE TABLE
            </a>

            <a
              href="#menu"
              className="inline-flex w-full items-center justify-center gap-3 border border-[rgba(201,151,58,0.5)] px-10 py-4 text-[#f5ede0] backdrop-blur-sm transition-all duration-300 hover:border-[#c9973a] hover:text-[#c9973a] sm:w-auto"
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.18em",
              }}
            >
              VIEW MENU
            </a>
          </motion.div>
        </div>
      </div>

      {/* Review Badge */}
      {/* <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="absolute bottom-24 right-8 hidden md:block xl:right-20"
      >
        <div
          className="border border-[rgba(201,151,58,0.3)] px-6 py-4 backdrop-blur-md"
          style={{
            background: "rgba(20,16,8,0.75)",
          }}
        >
          <div className="mb-1.5 flex items-center gap-1">
            {stars.map((_, index) => (
              <Star
                key={index}
                size={12}
                className="fill-[#c9973a] text-[#c9973a]"
              />
            ))}
          </div>

          <p
            className="text-[#f5ede0]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            4.9 / 5.0
          </p>

          <p
            className="text-[#9a836a]"
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.15em",
            }}
          >
            2,400+ REVIEWS
          </p>
        </div>
      </motion.div> */}

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span
          className="tracking-widest text-[#9a836a]"
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "9px",
            fontWeight: 600,
          }}
        >
          SCROLL
        </span>

        <motion.div
          animate={{
            y: [0, 5, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <ChevronDown size={16} className="text-[#c9973a]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
