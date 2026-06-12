"use client";

import { JSX, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

type GalleryImage = {
  src: string;
  alt: string;
  label: string;
};

const images: readonly GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200",
    alt: "Luxury restaurant interior",
    label: "Dining Room",
  },
  {
    src: "https://images.unsplash.com/photo-1558030089-02acba3c214e?w=1200",
    alt: "Steak grilling",
    label: "Grill Masters",
  },
  {
    src: "https://images.unsplash.com/photo-1679312061521-d7d619a8cfb7?w=1200",
    alt: "Private dining",
    label: "Private Dining",
  },
  {
    src: "https://images.unsplash.com/photo-1633237308525-cd587cf71926?w=1200",
    alt: "Premium plating",
    label: "Artful Plating",
  },
  {
    src: "https://images.unsplash.com/photo-1574966740637-12c84035a4f2?w=1200",
    alt: "Chef portrait",
    label: "The Chef",
  },
  {
    src: "https://images.unsplash.com/photo-1744776411221-702f2848b0b2?w=1200",
    alt: "Table setting",
    label: "Table Setting",
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200",
    alt: "Premium grilled steak close up",
    label: "Perfection",
  },
  {
    src: "https://images.unsplash.com/photo-1509710398975-6454dcdf049f?w=1200",
    alt: "Wine experience",
    label: "Wine Selection",
  },
];

function GalleryCard({
  item,
  index,
  open,
}: {
  item: GalleryImage;
  index: number;
  open: (v: GalleryImage) => void;
}) {
  return (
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
        amount: 0.1,
      }}
      transition={{
        delay: index * 0.05,
      }}
      onClick={() => open(item)}
      className="
        mb-4
        break-inside-avoid
        overflow-hidden
        bg-[#1a1209]
        cursor-pointer
        group
      "
    >
      <div className="relative">
        <Image
          src={item.src}
          alt={item.alt}
          width={700}
          height={900}
          sizes="
            (max-width:640px) 100vw,
            (max-width:1024px) 50vw,
            25vw
          "
          className="
            w-full
            h-auto
            object-cover
            transition
            duration-700
            group-hover:scale-[1.05]
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-black/0
            group-hover:bg-black/55
            transition
            flex
            items-center
            justify-center
          "
        >
          <div
            className="
              opacity-0
              group-hover:opacity-100
              transition
              flex
              flex-col
              items-center
              gap-3
            "
          >
            <ZoomIn size={28} className="text-[#c9973a]" />

            <span
              className="
                text-white
                text-xs
                tracking-[0.15em]
              "
            >
              {item.label.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Gallery(): JSX.Element {
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <>
      <section
        id="gallery"
        className="
          bg-[#0d0b06]
          py-16
          lg:py-24
        "
      >
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <div className="flex justify-center gap-3 mb-4">
              <div className="w-10 h-px bg-[#c9973a]" />

              <span
                className="
                  text-[#c9973a]
                  text-[10px]
                  tracking-[0.3em]
                "
              >
                EXPERIENCE GALLERY
              </span>

              <div className="w-10 h-px bg-[#c9973a]" />
            </div>

            <h2
              className="
                text-[#f5ede0]
                text-4xl
                font-serif
              "
            >
              Moments of <em className="text-[#c9973a]">Culinary Art</em>
            </h2>
          </div>

          {/* SSR SAFE MASONRY */}
          <div
            className="
              columns-1
              sm:columns-2
              lg:columns-3
              xl:columns-4
              gap-4
            "
          >
            {images.map((img, i) => (
              <GalleryCard
                key={img.src}
                item={img}
                index={i}
                open={setLightbox}
              />
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="
              fixed
              inset-0
              z-50
              bg-black/95
              flex
              items-center
              justify-center
              p-5
            "
          >
            <motion.div
              initial={{
                scale: 0.95,
              }}
              animate={{
                scale: 1,
              }}
              exit={{
                scale: 0.95,
              }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative
                w-full
                max-w-6xl
              "
            >
              <button
                onClick={() => setLightbox(null)}
                className="
                  absolute
                  -top-12
                  right-0
                  text-[#c9973a]
                "
              >
                <X size={30} />
              </button>

              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={1600}
                height={1000}
                className="
                  max-h-[85vh]
                  object-contain
                  w-full
                "
              />

              <p
                className="
                  text-center
                  mt-4
                  text-[#9a836a]
                  tracking-[0.15em]
                "
              >
                {lightbox.label.toUpperCase()}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
