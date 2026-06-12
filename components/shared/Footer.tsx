"use client";

import { useState } from "react";
import { ChefHat, MapPin, Phone, Mail } from "lucide-react";
import { FaInstagram, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";

type FooterLink = Record<string, string[]>;

const links: FooterLink = {
  Explore: ["Menu", "About Us", "Gallery", "Testimonials", "Private Dining"],

  Offers: [
    "Date Night Special",
    "Members Club",
    "Gift Vouchers",
    "Corporate Events",
  ],

  Legal: ["Privacy Policy", "Terms", "Careers"],
};

const social = [FaInstagram, FaFacebook, FaTwitter, FaYoutube];

export function Footer() {
  const [email, setEmail] = useState("");

  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="
        border-t
        border-[#2a2115]
        bg-[#080604]
      "
    >
      {/* Newsletter */}

      <div
        className="
          border-b
          border-[#241b10]
          py-12
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            gap-8
            px-6
            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >
          <div>
            <h3
              className="
                mb-2
                text-2xl
                font-serif
                text-[#f5ede0]
              "
            >
              Join Our Newsletter
            </h3>

            <p className="text-[#9a836a]">
              Seasonal menus & exclusive updates.
            </p>
          </div>

          {subscribed ? (
            <p
              className="
                font-medium
                text-[#c9973a]
              "
            >
              ✓ Successfully subscribed
            </p>
          ) : (
            <form
              onSubmit={subscribe}
              className="
                flex
                w-full
                max-w-xl
                overflow-hidden
                border
                border-[#3a2c19]
              "
            >
              <input
                type="email"
                required
                value={email}
                placeholder="your@email.com"
                onChange={(e) => setEmail(e.target.value)}
                className="
                  flex-1
                  bg-[#141008]
                  px-5
                  py-4
                  text-white
                  outline-none
                "
              />

              <button
                className="
                  bg-[#c9973a]
                  px-8
                  text-black
                  transition
                  hover:bg-[#ddb564]
                "
              >
                SUBSCRIBE
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main */}

      <div
        className="
          mx-auto
          grid
          max-w-7xl
          gap-10
          px-6
          py-16
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        {/* Brand */}

        <div>
          <div
            className="
              mb-6
              flex
              items-center
              gap-3
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-[#c9973a]
              "
            >
              <ChefHat
                className="
                  text-[#c9973a]
                "
              />
            </div>

            <div>
              <h3
                className="
                  font-serif
                  text-xl
                  text-white
                "
              >
                Prime
              </h3>

              <p
                className="
                  text-[10px]
                  tracking-[0.3em]
                  text-[#c9973a]
                "
              >
                STEAK HOUSE
              </p>
            </div>
          </div>

          <p
            className="
              mb-6
              max-w-sm
              text-[#9a836a]
            "
          >
            Premium steak & refined dining experience.
          </p>

          <div
            className="
              space-y-3
              text-[#9a836a]
            "
          >
            <div className="flex gap-3">
              <MapPin size={16} />
              Manhattan, New York
            </div>

            <div className="flex gap-3">
              <Phone size={16} />
              +1 (212) 555-0192
            </div>

            <div className="flex gap-3">
              <Mail size={16} />
              hello@prime.com
            </div>
          </div>

          <div
            className="
              mt-7
              flex
              gap-3
            "
          >
            {social.map((Icon, i) => (
              <button
                key={i}
                className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    border
                    border-[#3a2c19]
                    text-[#9a836a]
                    transition
                    hover:border-[#c9973a]
                    hover:text-[#c9973a]
                  "
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        {Object.entries(links).map(([title, items]) => (
          <div key={title}>
            <h4
              className="
                  mb-6
                  text-xs
                  tracking-[0.25em]
                  text-[#c9973a]
                "
            >
              {title.toUpperCase()}
            </h4>

            <div className="space-y-3">
              {items.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="
                        block
                        text-[#9a836a]
                        transition
                        hover:text-white
                      "
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className="
          border-t
          border-[#241b10]
          py-6
        "
      >
        <div
          className="
            mx-auto
            max-w-7xl
            px-6
            text-center
            text-sm
            text-[#5a4a32]
          "
        >
          © 2026 Prime Steak House
        </div>
      </div>
    </footer>
  );
}
