"use client";
import { JSX, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Quote, Star } from "lucide-react";

type Review = {
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
  date: string;
};

const reviews: readonly Review[] = [
  {
    name: "Alexandra Monroe",
    role: "Food Critic",
    rating: 5,
    text: "Prime Steak House has redefined what a steakhouse experience should be. The 45-day dry-aged ribeye was unforgettable.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    date: "November 2024",
  },
  {
    name: "James Harrington",
    role: "Business Executive",
    rating: 5,
    text: "Every business dinner here leaves clients impressed. Service and wine pairings were exceptional.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    date: "October 2024",
  },
  {
    name: "Sophia Chen",
    role: "Anniversary Celebration",
    rating: 5,
    text: "The ambiance, food, and service made our celebration unforgettable.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
    date: "September 2024",
  },
  {
    name: "David Okafor",
    role: "Regular Guest",
    rating: 5,
    text: "Seven years later and they remain consistently exceptional.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
    date: "August 2024",
  },
  {
    name: "Elena Vasquez",
    role: "Private Event Host",
    rating: 5,
    text: "Private dining service and hospitality exceeded expectations.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
    date: "July 2024",
  },
];

export function Testimonials(): JSX.Element {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 6000);

    return () => clearInterval(id);
  }, []);

  const current = useMemo(() => reviews[active], [active]);

  return (
    <section
      id="testimonials"
      className="
        relative
        overflow-hidden
        bg-[#0a0805]
        py-16
        sm:py-20
        lg:py-24
      "
    >
      {/* Background */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          bg-cover
          bg-center
        "
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1687648431656-da99da578d50?w=2000")',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#c9973a]" />

            <span
              className="
                text-[10px]
                font-semibold
                tracking-[0.3em]
                text-[#c9973a]
              "
            >
              GUEST REVIEWS
            </span>

            <div className="h-px w-10 bg-[#c9973a]" />
          </div>

          <h2
            className="
              font-serif
              text-[2rem]
              leading-[1.1]
              text-[#f5ede0]
              sm:text-[3rem]
            "
          >
            Words from Our <em className="italic text-[#c9973a]">Guests</em>
          </h2>
        </div>

        {/* Card */}
        <div className="relative min-h-[360px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -20,
              }}
              transition={{
                duration: 0.45,
              }}
              className="
                border
                border-[#c9973a]/20
                bg-[#141008]/80
                p-6
                sm:p-10
                lg:p-12
                backdrop-blur-md
              "
            >
              <Quote
                size={42}
                className="
                  mb-6
                  text-[#c9973a]
                  opacity-30
                "
              />

              <p
                className="
                  mb-8
                  font-serif
                  italic
                  leading-[1.8]
                  text-[#e8d5b0]
                  text-[18px]
                  sm:text-[22px]
                "
              >
                {current.text}
              </p>

              <div
                className="
                  flex
                  flex-col
                  gap-5
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="flex items-center gap-4">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    loading="lazy"
                    className="
                      h-14
                      w-14
                      rounded-full
                      object-cover
                      border
                      border-[#c9973a]/40
                    "
                  />

                  <div>
                    <h4
                      className="
                        font-serif
                        text-lg
                        text-[#f5ede0]
                      "
                    >
                      {current.name}
                    </h4>

                    <p
                      className="
                        text-[12px]
                        text-[#9a836a]
                      "
                    >
                      {current.role} · {current.date}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1">
                  {Array.from({
                    length: current.rating,
                  }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="
                        fill-[#c9973a]
                        text-[#c9973a]
                      "
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="mt-8 flex justify-center gap-3">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`
                h-[2px]
                transition-all
                duration-300
                ${active === i ? "w-10 bg-[#c9973a]" : "w-4 bg-[#c9973a]/30"}
              `}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
