"use client";
import { motion } from "framer-motion";
import { Award } from "lucide-react";
import Image from "next/image";
import { JSX } from "react/jsx-runtime";

type Stat = {
  value: string;
  label: string;
};

const stats: readonly Stat[] = [
  { value: "26", label: "Years Experience" },
  { value: "48K+", label: "Happy Guests" },
  { value: "14", label: "Awards Won" },
];

const fadeLeft = {
  initial: { opacity: 0, x: -40 },
  whileInView: { opacity: 1, x: 0 },
};

const fadeRight = {
  initial: { opacity: 0, x: 40 },
  whileInView: { opacity: 1, x: 0 },
};

const transition = {
  duration: 0.75,
  ease: "easeInOut" as const,
};

function StatCard({ value, label }: Stat) {
  return (
    <div className="border-l border-[#c9973a]/30 pl-4 sm:pl-5">
      <h3 className="font-serif text-[28px] sm:text-[34px] font-bold text-[#c9973a]">
        {value}
      </h3>

      <p className="mt-1 text-[11px] tracking-[0.05em] text-[#9a836a]">
        {label}
      </p>
    </div>
  );
}

function GalleryImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      width={800}
      height={600}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`w-full object-cover transition-transform duration-700 hover:scale-[1.02] ${className}`}
    />
  );
}

export function About(): JSX.Element {
  return (
    <section
      id="about"
      className="overflow-hidden bg-[#0d0b06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT */}
          <motion.div
            {...fadeLeft}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="relative col-span-1 row-span-2 overflow-hidden">
                <GalleryImage
                  src="https://images.unsplash.com/photo-1574966740637-12c84035a4f2?w=800"
                  alt="Executive Chef"
                  className="h-[360px] sm:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
              </div>

              <div className="overflow-hidden">
                <GalleryImage
                  src="https://images.unsplash.com/photo-1714692571386-0f26dec1bab5?w=800"
                  alt="Fine Dining"
                  className="h-[175px] sm:h-[240px]"
                />
              </div>

              <div className="overflow-hidden">
                <GalleryImage
                  src="https://images.unsplash.com/photo-1744776411221-702f2848b0b2?w=800"
                  alt="Restaurant Interior"
                  className="h-43.75 sm:h-60"
                />
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-4 right-0 sm:-bottom-6 sm:-right-6">
              <div className="backdrop-blur-md border border-[#c9973a]/30 bg-[#141008]/95 px-5 py-5 shadow-[0_20px_60px_rgba(0,0,0,.55)]">
                <Award
                  size={28}
                  className="mb-3 text-[#c9973a]"
                  strokeWidth={1.8}
                />

                <h4 className="font-serif text-lg font-bold text-[#f5ede0]">
                  Michelin Starred
                </h4>

                <p className="mt-1 text-[11px] text-[#9a836a]">2019 — 2024</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            {...fadeRight}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              ...transition,
              delay: 0.1,
            }}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px w-10 bg-[#c9973a]" />

              <span className="text-[10px] font-semibold tracking-[0.3em] text-[#c9973a]">
                OUR STORY
              </span>
            </div>

            <h2 className="mb-6 font-serif text-[2.1rem] leading-[1.15] text-[#f5ede0] sm:text-[2.7rem] lg:text-[4rem]">
              Crafting Memories,
              <br />
              <em className="text-[#c9973a] not-italic italic">One Cut</em> at a
              Time
            </h2>

            <p className="mb-5 text-[15px] leading-[1.95] text-[#9a836a]">
              Founded in 1998 by Chef Marcus Donahue, Prime Steak House was
              built on a singular obsession: the perfect steak. What began as a
              modest 30-seat dining room in Manhattan has grown into one of
              America&apos;s most celebrated steakhouses.
            </p>

            <p className="mb-10 text-[15px] leading-[1.95] text-[#9a836a]">
              We source exclusively from family-owned farms committed to
              sustainable practices. Every cut is hand-selected, dry-aged
              in-house, and prepared using refined techniques.
            </p>

            {/* STATS */}
            <div className="mb-10 grid grid-cols-3 gap-5">
              {stats.map((item) => (
                <StatCard
                  key={item.label}
                  value={item.value}
                  label={item.label}
                />
              ))}
            </div>

            {/* CTA */}
            <a
              href="#reservation"
              className="
                inline-flex
                min-h-13
                items-center
                justify-center
                border
                border-[#c9973a]
                px-7
                py-3
                text-[11px]
                font-bold
                tracking-[0.18em]
                text-[#c9973a]
                transition-all
                duration-300
                hover:bg-[#c9973a]
                hover:text-[#0d0b06]
                active:scale-[.98]
              "
            >
              BOOK YOUR TABLE
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
