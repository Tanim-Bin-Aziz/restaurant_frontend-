"use client";

import { motion } from "framer-motion";
import { Crown, Zap, Gift, Clock, type LucideIcon } from "lucide-react";

type Offer = {
  icon: LucideIcon;
  tag: string;
  title: string;
  desc: string;
  price: string;
  original: string | null;
  cta: string;
  accent?: boolean;
  perYear?: string;
};

const offers: readonly Offer[] = [
  {
    icon: Zap,
    tag: "LIMITED TIME",
    title: "Date Night Special",
    desc: "Two 3-course tasting menus, a bottle of house wine, and complimentary dessert for two.",
    price: "$189",
    original: "$240",
    cta: "CLAIM OFFER",
    accent: true,
  },
  {
    icon: Crown,
    tag: "MEMBERSHIP",
    title: "Prime Members Club",
    desc: "Priority reservations, 15% off every visit, access to exclusive events.",
    price: "$299",
    original: null,
    cta: "JOIN NOW",
    perYear: "/year",
  },
  {
    icon: Gift,
    tag: "GIFT EXPERIENCE",
    title: "Experience Voucher",
    desc: "Perfect for dining, private events and cooking experiences.",
    price: "From $100",
    original: null,
    cta: "BUY VOUCHER",
  },
  {
    icon: Clock,
    tag: "HAPPY HOUR",
    title: "Weekday Lunch Deal",
    desc: "Mon–Fri 11:30am–2:30pm with wine or craft cocktail included.",
    price: "$65",
    original: "$95",
    cta: "BOOK LUNCH",
  },
];

const cardAnimation = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.45,
    },
  }),
};

export function SpecialOffers() {
  return (
    <section
      id="offers"
      className="
        bg-[#0d0b06]
        py-16
        sm:py-20
        lg:py-24
      "
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* HEADER */}
        <div className="mb-14 text-center">
          <div className="mb-5 flex justify-center gap-3">
            <div className="h-px w-10 bg-[#c9973a]" />

            <span
              className="
                text-[10px]
                font-semibold
                tracking-[0.3em]
                text-[#c9973a]
              "
            >
              EXCLUSIVE OFFERS
            </span>

            <div className="h-px w-10 bg-[#c9973a]" />
          </div>

          <h2
            className="
              text-4xl
              sm:text-5xl
              font-serif
              text-[#f5ede0]
            "
          >
            Special <em className="italic text-[#c9973a]">Privileges</em>
          </h2>
        </div>

        {/* CARDS */}

        <div
          className="
            grid
            gap-6
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {offers.map((offer, i) => {
            const Icon = offer.icon;

            return (
              <motion.article
                key={offer.title}
                custom={i}
                variants={cardAnimation}
                initial="hidden"
                whileInView="show"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                className={`
                  relative
                  flex
                  flex-col
                  p-8
                  transition-all
                  duration-500
                  border
                  group

                  ${
                    offer.accent
                      ? `
                        border-[#c9973a]
                        bg-[#1b1409]
                        shadow-[0_0_40px_rgba(201,151,58,.12)]
                      `
                      : `
                        border-[#3b2d1a]
                        bg-[#141008]
                        hover:border-[#c9973a]
                      `
                  }
                `}
              >
                {offer.accent && (
                  <span
                    className="
                      absolute
                      -top-3
                      left-6
                      bg-[#c9973a]
                      px-3
                      py-1
                      text-[9px]
                      font-bold
                      tracking-[0.15em]
                      text-black
                    "
                  >
                    MOST POPULAR
                  </span>
                )}

                <span
                  className="
                    mb-6
                    text-[10px]
                    tracking-[0.2em]
                    text-[#c9973a]
                  "
                >
                  {offer.tag}
                </span>

                <Icon
                  size={30}
                  className="
                    mb-5
                    text-[#c9973a]
                  "
                />

                <h3
                  className="
                    mb-4
                    text-2xl
                    font-serif
                    text-[#f5ede0]
                  "
                >
                  {offer.title}
                </h3>

                <p
                  className="
                    flex-1
                    text-sm
                    leading-7
                    text-[#9a836a]
                  "
                >
                  {offer.desc}
                </p>

                <div className="mt-8">
                  <div className="mb-5 flex items-end gap-2">
                    <span
                      className="
                        text-4xl
                        font-serif
                        text-[#c9973a]
                      "
                    >
                      {offer.price}
                    </span>

                    {offer.perYear && (
                      <span className="text-[#9a836a]">{offer.perYear}</span>
                    )}

                    {offer.original && (
                      <span
                        className="
                          line-through
                          text-[#7d6a52]
                        "
                      >
                        {offer.original}
                      </span>
                    )}
                  </div>

                  <button
                    className={`
                      w-full
                      py-3
                      text-[11px]
                      font-bold
                      tracking-[0.18em]
                      transition

                      ${
                        offer.accent
                          ? `
                            bg-[#c9973a]
                            text-black
                            hover:bg-[#e8c06a]
                          `
                          : `
                            border
                            border-[#c9973a]
                            text-[#c9973a]
                            hover:bg-[#c9973a]
                            hover:text-black
                          `
                      }
                    `}
                  >
                    {offer.cta}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* BANNER */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="
            relative
            mt-10
            overflow-hidden
            border
            border-[#4a3920]
            bg-gradient-to-r
            from-[#1b1409]
            to-[#0a0805]
            p-8
            lg:p-10
          "
        >
          <div
            className="
              flex
              flex-col
              gap-6
              md:flex-row
              md:items-center
              md:justify-between
            "
          >
            <div>
              <p
                className="
                  mb-2
                  text-[10px]
                  tracking-[0.2em]
                  text-[#c9973a]
                "
              >
                FIRST VISIT OFFER
              </p>

              <h3
                className="
                  text-2xl
                  font-serif
                  text-[#f5ede0]
                "
              >
                New guest? Enjoy a complimentary appetizer.
              </h3>
            </div>

            <a
              href="#reservation"
              className="
                inline-flex
                items-center
                justify-center
                px-10
                py-4
                bg-[#c9973a]
                text-black
                text-[11px]
                font-bold
                tracking-[0.18em]
                transition
                hover:bg-[#e8c06a]
              "
            >
              RESERVE NOW
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
