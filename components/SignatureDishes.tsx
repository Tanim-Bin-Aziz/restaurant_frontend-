"use client";
import { JSX, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

type Dish = {
  name: string;
  category: string;
  price: string;
  desc: string;
  img: string;
};

const dishes: readonly Dish[] = [
  {
    name: "Prime Dry-Aged Steak",
    category: "Signature",
    price: "$88",
    desc: "45-day dry-aged prime ribeye with bone marrow butter, roasted garlic, and rosemary jus.",
    img: "https://images.unsplash.com/photo-1598930229873-227df64d4436?w=900",
  },
  {
    name: "Smokehouse Burger",
    category: "Classics",
    price: "$28",
    desc: "Double wagyu patty, aged cheddar, caramelized onion jam, smoked bacon, brioche bun.",
    img: "https://images.unsplash.com/photo-1633862033814-180f66b0bf76?w=900",
  },
  {
    name: "BBQ Prime Ribs",
    category: "Slow-Cooked",
    price: "$54",
    desc: "12-hour slow-smoked prime ribs with house BBQ glaze, jalapeño cornbread, and slaw.",
    img: "https://images.unsplash.com/photo-1558030089-02acba3c214e?w=900",
  },
  {
    name: "Grilled Chicken Supreme",
    category: "Poultry",
    price: "$36",
    desc: "Free-range chicken breast, chimichurri, roasted fingerling potatoes, broccolini.",
    img: "https://images.unsplash.com/photo-1657143375273-75371e23f7f0?w=900",
  },
  {
    name: "Pan-Seared Salmon",
    category: "Seafood",
    price: "$42",
    desc: "Atlantic salmon, lemon caper butter, saffron risotto, micro herbs, crispy capers.",
    img: "https://images.unsplash.com/photo-1633862330404-4a4246b90663?w=900",
  },
];

function DishCard({ dish }: { dish: Dish }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      className="
        group
        shrink-0
        overflow-hidden
        border
        border-[#c9973a]/15
        bg-[#141008]
        transition-all
        duration-500
        hover:border-[#c9973a]/40
        w-full
        sm:w-[calc(50%-12px)]
        lg:w-[calc(33.333%-16px)]
      "
    >
      <div className="relative h-[250px] overflow-hidden">
        <img
          src={dish.img}
          alt={dish.name}
          loading="lazy"
          decoding="async"
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#141008]/85 to-transparent" />

        <span
          className="
            absolute
            right-4
            top-4
            border
            border-[#c9973a]/40
            bg-black/40
            px-3
            py-1
            text-[10px]
            font-bold
            tracking-[0.12em]
            text-[#c9973a]
            backdrop-blur-md
          "
        >
          {dish.category.toUpperCase()}
        </span>
      </div>

      <div className="p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="font-serif text-[22px] text-[#f5ede0]">{dish.name}</h3>

          <span className="shrink-0 font-serif text-[22px] font-bold text-[#c9973a]">
            {dish.price}
          </span>
        </div>

        <p className="text-[14px] leading-7 text-[#9a836a]">{dish.desc}</p>
      </div>
    </motion.article>
  );
}

export function SignatureDishes(): JSX.Element {
  const [offset, setOffset] = useState(0);

  const visibleCount = useMemo(() => {
    if (typeof window === "undefined") return 3;

    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;

    return 3;
  }, []);

  const max = dishes.length - visibleCount;

  const next = () => setOffset((v) => Math.min(v + 1, max));
  const prev = () => setOffset((v) => Math.max(v - 1, 0));

  return (
    <section className="overflow-hidden bg-[#0a0805] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[#c9973a]" />

              <span className="text-[10px] font-semibold tracking-[0.3em] text-[#c9973a]">
                SIGNATURE COLLECTION
              </span>
            </div>

            <h2 className="font-serif text-[2rem] leading-[1.1] text-[#f5ede0] sm:text-[3rem]">
              Chef&apos;s{" "}
              <em className="italic text-[#c9973a]">Recommendations</em>
            </h2>
          </div>

          <div className="flex gap-3">
            {[prev, next].map((action, idx) => (
              <button
                key={idx}
                onClick={action}
                disabled={idx === 0 ? offset === 0 : offset >= max}
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  border
                  border-[#c9973a]/30
                  text-[#c9973a]
                  transition-all
                  duration-300
                  hover:bg-[#c9973a]
                  hover:text-black
                  disabled:opacity-30
                "
              >
                {idx === 0 ? (
                  <ChevronLeft size={20} />
                ) : (
                  <ChevronRight size={20} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden">
          <motion.div
            animate={{
              x: `-${offset * (100 / visibleCount)}%`,
            }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 28,
            }}
            className="flex gap-6"
          >
            {dishes.map((dish) => (
              <DishCard key={dish.name} dish={dish} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
